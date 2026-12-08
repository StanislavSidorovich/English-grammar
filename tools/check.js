#!/usr/bin/env node
/*
 * Проверки курса без браузера. Запуск из корня репозитория:
 *
 *     node tools/check.js
 *
 *  1. встроенные <script> и sw.js разбираются без синтаксических ошибок;
 *  2. в каждом диалоге тем число реплик равно числу строк перевода (<br>);
 *  3. контраст пар токенов в светлой и тёмной теме ≥ 4.5:1;
 *  4. версия: version.json, APP_VERSION, VERSION и хэш сходятся;
 *  5. токены имени {{...}} — только известные (design/world/plan.md, §6).
 *
 * Заготовка: сюда же лягут проверки следующих шагов ROADMAP.md.
 * Контраст на живых экранах скрипт не видит — только значения токенов.
 */
'use strict';

const fs = require('fs');
const path = require('path');
const ver = require('./stamp-version.js');

const ROOT = path.resolve(__dirname, '..');
const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8').replace(/\r\n/g, '\n');
const sw = fs.readFileSync(path.join(ROOT, 'sw.js'), 'utf8');
let fails = 0;
const fail = (m) => { fails++; console.log('  ФЕЙЛ ' + m); };

/* 1. синтаксис */
const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map((m) => m[1]);
scripts.concat(sw).forEach((code, i) => {
  try { new Function(code); } catch (e) { fail(`скрипт №${i + 1}: ${e.message}`); }
});
console.log(`1. синтаксис: ${scripts.length} <script> и sw.js`);

/* 2. диалоги: реплика ↔ строка перевода */
const lineOf = (i) => html.slice(0, i).split('\n').length;
const reDlg = /<div class="dialogue">((?:(?!<\/div>)[\s\S])*)<\/div>\s*(?:<button[^>]*btn-translate[^>]*>[^<]*<\/button>\s*)?<p class="ru-translation">([\s\S]*?)<\/p>/g;
let dialogs = 0, m;
while ((m = reDlg.exec(html))) {
  dialogs++;
  const lines = (m[1].match(/class="dline(?! stage)[^"]*"/g) || []).length;
  const stage = (m[1].match(/class="dline stage"/g) || []).length;
  const tr = m[2].split(/<br\s*\/?>/).filter((x) => x.trim()).length;
  if (tr !== lines && tr !== lines + stage) fail(`диалог в строке ${lineOf(m.index)}: реплик ${lines}, строк перевода ${tr}`);
}
const all = (html.match(/<div class="dialogue">/g) || []).length;
// диалог «сценарием» в книге идёт без перевода по замыслу
console.log(`2. диалоги: ${dialogs} с переводом из ${all}`);

/* 3. контраст токенов */
function block(sel) {
  const i = html.indexOf(`\n  ${sel}{`);
  const body = html.slice(i, html.indexOf('\n  }', i)).replace(/\/\*[\s\S]*?\*\//g, '');
  return Object.fromEntries([...body.matchAll(/(--[\w-]+):\s*([^;]+);/g)].map((x) => [x[1], x[2].trim()]));
}
const light = block(':root');
const themes = { 'светлая': light, 'тёмная': { ...light, ...block('body.dark') } };
const resolve = (t, v) => {
  while (v && v.startsWith('var(')) v = t[v.slice(4, -1)];
  return v === '#fff' ? '#FFFFFF' : v;
};
const lum = (hex) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.substr(i, 2), 16) / 255)
    .map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const ratio = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
const PAIRS = [];
['--ink', '--muted', '--accent-ink', '--a1-ink', '--a2-ink', '--b1-ink', '--b2-ink', '--ok', '--bad']
  .forEach((fg) => PAIRS.push([fg, '--bg'], [fg, '--card']));
['past', 'present', 'future', 'a1', 'a2', 'b1', 'b2', 'adv']
  .forEach((k) => PAIRS.push([`--${k}-deep`, `--${k}-tint`], ['--ink', `--${k}-tint`], ['#fff', `--${k}`]));
['--tip-bg', '--trap-bg', '--ok-tint', '--bad-tint'].forEach((bg) => PAIRS.push(['--ink', bg]));
PAIRS.push(['--trap-strong', '--trap-bg'], ['--ok', '--ok-tint'], ['--bad', '--bad-tint'],
  ['#fff', '--accent'], ['--accent-ink', '--accent-tint']);
for (const [name, t] of Object.entries(themes)) {
  for (const [fg, bg] of PAIRS) {
    const a = resolve(t, fg.startsWith('--') ? `var(${fg})` : fg), b = resolve(t, `var(${bg})`);
    if (!/^#[0-9A-Fa-f]{6}$/.test(a || '') || !/^#[0-9A-Fa-f]{6}$/.test(b || '')) { fail(`${name}: нет цвета для ${fg} на ${bg}`); continue; }
    const r = ratio(a, b);
    if (r < 4.5) fail(`${name}: ${fg} на ${bg} — ${r.toFixed(2)}:1`);
  }
}
console.log(`3. контраст: ${PAIRS.length} пар × 2 темы`);

/* картинки: оба размера на диске, у <img> есть alt, width, height; -640 в precache */
const imgs = [...html.matchAll(/<img [^>]*assets\/img\/[^>]*>/g)].map((x) => x[0]);
const ids = new Set();
imgs.forEach((tag) => {
  const id = tag.match(/src="assets\/img\/([\w-]+?)(?:-640)?\.webp"/);
  if (!id) return fail('картинка без src в assets/img: ' + tag.slice(0, 80));
  ids.add(id[1]);
  if (!/ alt="/.test(tag) || !/ width="\d+"/.test(tag) || !/ height="\d+"/.test(tag)) fail(`${id[1]}: нет alt, width или height`);
});
const swIds = (sw.match(/IMG_PRECACHE = \[([\s\S]*?)\]/) || ['', ''])[1];
ids.forEach((id) => {
  [`${id}.webp`, `${id}-640.webp`].forEach((f) => { if (!fs.existsSync(path.join(ROOT, 'assets', 'img', f))) fail('нет файла assets/img/' + f); });
  if (!swIds.includes(`'${id}'`)) fail(`${id}: нет в IMG_PRECACHE (sw.js)`);
});
console.log(`картинки: ${imgs.length} <img>, ${ids.size} разных`);

/* 4. версия */
const vp = ver.problems(ver.read());
vp.forEach(fail);
console.log('4. версия');

/* 5. токены имени: опечатка в токене показала бы ученице фигурные скобки */
const tokens = [...html.matchAll(/\{\{[^{}\n]*\}\}/g)];
tokens.forEach((t) => {
  // семья мира Karolina (daughter, son) и мира travel (design/world-mom/plan.md §7)
  if (!/^\{\{(spell|surname(\.и)?|(hero|daughter|son|son1|son2|dil|dau|gdau|gson|nb|cous1|cous2)(\.[ирдвтп])?)\}\}$/.test(t[0])) fail(`токен ${t[0]} в строке ${lineOf(t.index)} неизвестен`);
});
console.log(`5. токены имени: ${tokens.length}`);

console.log(fails ? `\nпроблем: ${fails}` : '\nвсё сходится');
process.exit(fails ? 1 : 0);
