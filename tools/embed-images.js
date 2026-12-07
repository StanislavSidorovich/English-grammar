#!/usr/bin/env node
/*
 * Встраивание картинок в тексты тем по манифесту (перенесено из «Жалғау»).
 * Из корня репозитория:
 *
 *     node tools/embed-images.js design/illustrations/embed-1.json [--dry-run]
 *
 * Манифест: { "images": [ { id, screen, anchor, alt, world?, position?, caption? } ] }
 *   id       — имя файла в assets/img/ (нужны <id>.webp и <id>-640.webp,
 *              их делает tools/compress-img.py);
 *   screen   — id темы без «screen-»; якорь ищется только внутри неё;
 *   anchor   — фрагмент ОДНОЙ строки index.html (берётся первое вхождение
 *              в теме); position — "after" (по умолчанию) или "before";
 *   alt      — по-английски; можно с токенами имён ({{hero}}, {{gdau}}…);
 *   world    — "karolina" или "travel": якорь ищется только в блоках
 *              reading-block этого мира (метки «Текст 1 · Из жизни» есть у
 *              обоих), figure получает data-world. Без поля — первое
 *              вхождение в теме, как раньше.
 * Не найден якорь — ошибка, файл не меняется. Повторный запуск дублей не даёт.
 * После вставки: добавь -640 в IMG_PRECACHE (sw.js), потом
 * node tools/stamp-version.js && node tools/check.js
 */
'use strict';

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const INDEX = path.join(ROOT, 'index.html');
const IMG_DIR = path.join(ROOT, 'assets', 'img');
const DRY = process.argv.includes('--dry-run');
const manifest = process.argv.slice(2).find((a) => !a.startsWith('--'));
const die = (m) => { console.error('ОШИБКА ' + m); process.exit(1); };
if (!manifest) die('укажи манифест');

function webpSize(file) {
  const b = fs.readFileSync(file);
  const type = b.toString('ascii', 12, 16);
  if (type === 'VP8 ') return [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff];
  if (type === 'VP8L') { const v = b.readUInt32LE(21); return [(v & 0x3fff) + 1, ((v >> 14) & 0x3fff) + 1]; }
  if (type === 'VP8X') return [b.readUIntLE(24, 3) + 1, b.readUIntLE(27, 3) + 1];
  return die(file + ': не webp');
}
const WORLDS = ['karolina', 'travel'];
// мир reading-block, внутри которого лежит каждая строка темы (null — общий блок или вне блоков)
function blockWorlds(list, from, to) {
  const out = [];
  let cur = null;
  for (let i = from; i < to; i++) {
    const open = list[i].match(/<div class="reading-block"[^>]*>/);
    if (open) cur = (open[0].match(/data-world="(\w+)"/) || [])[1] || null;
    else if (list[i].includes('class="pane ')) cur = null;
    out[i] = cur;
  }
  return out;
}
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const raw = fs.readFileSync(INDEX, 'utf8');
const EOL = raw.includes('\r\n') ? '\r\n' : '\n';
const lines = raw.split(/\r?\n/);
let changed = 0;

for (const e of JSON.parse(fs.readFileSync(manifest, 'utf8')).images) {
  for (const f of [e.id + '.webp', e.id + '-640.webp']) {
    if (!fs.existsSync(path.join(IMG_DIR, f))) die(e.id + ': нет файла assets/img/' + f);
  }
  if (!e.alt) die(e.id + ': пустой alt');
  if (e.world && !WORLDS.includes(e.world)) die(e.id + ': неизвестный world «' + e.world + '»');
  const [w, h] = webpSize(path.join(IMG_DIR, e.id + '.webp'));
  const base = 'assets/img/' + e.id;
  const figure = '<figure class="scene-img"' + (e.world ? ' data-world="' + e.world + '"' : '') + '><img src="' + base + '.webp" srcset="' + base + '-640.webp 640w, ' + base + '.webp ' + w +
    'w" sizes="(min-width:700px) 640px, calc(100vw - 32px)" loading="lazy" decoding="async" width="' + w + '" height="' + h +
    '" alt="' + esc(e.alt) + '">' + (e.caption ? '<figcaption>' + esc(e.caption) + '</figcaption>' : '') + '</figure>';

  const from = lines.findIndex((l) => l.includes('id="screen-' + e.screen + '"'));
  if (from < 0) die(e.id + ': нет экрана screen-' + e.screen);
  let to = lines.findIndex((l, i) => i > from && l.includes('class="screen topic-screen'));
  if (to < 0) to = lines.length;

  if (lines.slice(from, to).some((l) => l.includes('src="' + base + '.webp"'))) {
    console.log('= ' + e.id + ': уже есть в screen-' + e.screen);
    continue;
  }
  const inWorld = e.world ? blockWorlds(lines, from, to) : null;
  const at = lines.findIndex((l, i) => i > from && i < to && l.includes(e.anchor) && (!inWorld || inWorld[i] === e.world));
  if (at < 0) die(e.id + ': якорь «' + e.anchor + '» не найден в screen-' + e.screen + (e.world ? ' (мир ' + e.world + ')' : ''));
  lines.splice(e.position === 'before' ? at : at + 1, 0, figure);
  changed++;
  console.log('+ ' + e.id + ': screen-' + e.screen + (e.world ? ', мир ' + e.world : '') + ', строка ' + (at + 2) + ', ' + w + '×' + h);
}

if (changed && !DRY) fs.writeFileSync(INDEX, lines.join(EOL));
console.log((DRY ? '[dry-run] ' : '') + 'вставлено: ' + changed);
