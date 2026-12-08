#!/usr/bin/env node
/*
 * Семейная ссылка для мира travel: настоящие имена не лежат в репозитории,
 * они едут в ссылке, во фрагменте #cast= (фрагмент браузер на сервер не
 * отправляет). При открытии курс сохраняет имена в localStorage этого
 * браузера и стирает фрагмент из адресной строки.
 *
 *     node tools/make-family-link.js images/family-cast.json
 *     node tools/make-family-link.js images/family-cast.json http://localhost:8781/
 *
 * Второй аргумент — адрес курса (по умолчанию GitHub Pages). Файл с именами
 * держать в images/ — папка в .gitignore.
 *
 * Формат файла (условные имена — подставь свои). Ключ — токен из
 * design/world-mom/plan.md §7; en — латиница, и р д в т п — русские падежи
 * (именительный, родительный, дательный, винительный, творительный,
 * предложный). Любой ключ можно не указывать: останется публичное условное
 * имя. hero — героиня (тогда курс не спросит имя), surname — фамилия
 * (en и «и»), тоже по желанию.
 *
 * {
 *   "hero":    {"en": "Nina",  "и": "Нина",  "р": "Нины",  "д": "Нине",  "в": "Нину",  "т": "Ниной",  "п": "Нине"},
 *   "surname": {"en": "Petrova", "и": "Петрова"},
 *   "son1":    {"en": "Mark",  "и": "Марк",  "р": "Марка", "д": "Марку", "в": "Марка", "т": "Марком", "п": "Марке"},
 *   "son2":    {"en": "Anton", "и": "Антон", "р": "Антона","д": "Антону","в": "Антона","т": "Антоном","п": "Антоне"},
 *   "dil":     {"en": "Polina","и": "Полина","р": "Полины","д": "Полине","в": "Полину","т": "Полиной","п": "Полине"},
 *   "dau":     {"en": "Sonya", "и": "Соня",  "р": "Сони",  "д": "Соне",  "в": "Соню",  "т": "Соней",  "п": "Соне"},
 *   "gdau":    {"en": "Amira", "и": "Амира", "р": "Амиры", "д": "Амире", "в": "Амиру", "т": "Амирой", "п": "Амире"},
 *   "gson":    {"en": "Leo",   "и": "Лео",   "р": "Лео",   "д": "Лео",   "в": "Лео",   "т": "Лео",    "п": "Лео"},
 *   "nb":      {"en": "Vera",  "и": "Вера",  "р": "Веры",  "д": "Вере",  "в": "Веру",  "т": "Верой",  "п": "Вере"},
 *   "cous1":   {"en": "Lyuba", "и": "Люба",  "р": "Любы",  "д": "Любе",  "в": "Любу",  "т": "Любой",  "п": "Любе"},
 *   "cous2":   {"en": "Nadya", "и": "Надя",  "р": "Нади",  "д": "Наде",  "в": "Надю",  "т": "Надей",  "п": "Наде"}
 * }
 *
 * Имена — только буквы, пробел, дефис и апостроф, до 30 знаков (так же
 * проверяет курс; строку с другим знаком он молча пропустит).
 * nb — соседка; можно «Имя Отчество», тоже не длиннее 30 знаков.
 */
'use strict';

const fs = require('fs');

const BASE = 'https://stanislavsidorovich.github.io/English-grammar/';
const KEYS = ['hero', 'surname', 'son1', 'son2', 'dil', 'dau', 'gdau', 'gson', 'nb', 'cous1', 'cous2'];
const CASES = ['и', 'р', 'д', 'в', 'т', 'п'];
const EN = /^[A-Za-zÀ-ɏ][A-Za-zÀ-ɏ' \-]{0,29}$/;
const RU = /^[Ѐ-ӿ][Ѐ-ӿ' \-]{0,29}$/;

const [file, base = BASE] = process.argv.slice(2);
if (!file) {
  console.error('Путь к JSON с именами: node tools/make-family-link.js images/family-cast.json');
  process.exit(1);
}
const data = JSON.parse(fs.readFileSync(file, 'utf8').replace(/^﻿/, ''));

const out = {};
const errors = [];
for (const key of Object.keys(data)) {
  if (!KEYS.includes(key)) { errors.push(`неизвестный ключ «${key}» (есть: ${KEYS.join(', ')})`); continue; }
  const p = data[key] || {};
  const need = key === 'surname' ? ['и'] : CASES;
  if (!EN.test(String(p.en || '').trim())) errors.push(`${key}.en: нужна латиница`);
  for (const c of need) if (!RU.test(String(p[c] || '').trim())) errors.push(`${key}.${c}: нужна кириллица`);
  out[key] = { en: String(p.en || '').trim() };
  for (const c of need) out[key][c] = String(p[c] || '').trim();
}
if (errors.length) {
  console.error('Ссылка не собрана:\n  ' + errors.join('\n  '));
  process.exit(1);
}

const cast = Buffer.from(JSON.stringify(out), 'utf8').toString('base64url');
console.log(base.replace(/[?#].*$/, '') + '?world=travel#cast=' + cast);
