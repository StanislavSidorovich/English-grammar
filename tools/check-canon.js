#!/usr/bin/env node
/*
 * Сверка текстов курса с каноном (English-grammar/design/world/plan.md, § 0 и § 5).
 * Запуск из каталога English-grammar:
 *
 *     node tools/check-canon.js [--level A1]
 *
 * Поддерживаемые значения --level (без учёта регистра):
 *     A1, A2, B1, B2, SP (или Speaking), TK (или Talk), TEST, WORLD
 *
 * Проверки (нарушения дают код выхода 1):
 *   1. Запрещённые слова из списка FORBIDDEN_WORDS в английских строках.
 *   2. Кириллица внутри английских строк (тексты, реплики диалогов,
 *      примеры, задания, SP_SCENES, TK_DATA), без ложных срабатываний на
 *      русские переводы, подсказки (.hint) и пояснения.
 *   3. Возраст детей в каноне: Alina = 16, Rafael = 8 (исключая времена суток
 *      и счётные существительные вроде «fifty cars», «at 8»).
 *   4. Диалоги: число английских реплик равно числу строк русского перевода
 *      (HTML <div class="dialogue"> + <p class="ru-translation">, а также
 *      пары en/ru в SP_SCENES и TK_DATA).
 *   5. Токены имени (таблица NAME_TOKENS, design/world/plan.md, §6) по всему
 *      файлу: неизвестный токен, сломанный синтаксис и живое имя там, где
 *      должен стоять токен (тексты, переводы, атрибуты, данные скриптов).
 *      Комментарии и блоки объявления имён (NAME_DEFINITIONS) не в счёт.
 *
 * Проверки 1–4 видят текст с подставленными именами по умолчанию, как ученица:
 * `{{daughter}} is 15` — нарушение возраста, `{{hero.и}}` в английской строке —
 * кириллица.
 *
 * Отдельная сводка «Проверить (незнакомые имена)» (предупреждения, не
 * блокирующие код выхода 0): имена собственные из историй и диалогов
 * (кроме «Текст 2 · Did you know?», «Текст 4 · Бонус» и книги), которых нет
 * в каноне § 0.
 *
 * Только встроенные модули Node.js (fs, path). index.html не изменяется.
 */
'use strict';

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const HTML_PATH = path.join(ROOT, 'index.html');

/* ---------- Настраиваемые списки канона ---------- */

// Токены имени: единственное место, где скрипт их знает. Новый герой (или
// семья второго мира, design/world-mom/) — новая строка:
//   en    — значение токена без падежа ({{hero}}); оно же «живое имя»;
//   ru    — русские формы по порядку «и р д в т п»; сколько форм дано, столько
//           падежных токенов разрешено ({{surname.и}} — только именительный);
//   also  — формы, которые токеном не пишутся, но живым именем считаются;
//   not   — формы, совпадающие с обычным словом («Любой»): живым именем не считаются.
// Тот же список должен быть в HERO_TOKEN (index.html) и в tools/check.js.
const NAME_TOKENS = {
  hero: { en: 'Karolina', ru: 'Каролина Каролины Каролине Каролину Каролиной Каролине' },
  surname: { en: 'Sokolova', ru: 'Соколова', also: 'Соколовой Соколову' },
  spell: { en: 'S-O-K-O-L-O-V-A' },
  daughter: { en: 'Alina', ru: 'Алина Алины Алине Алину Алиной Алине' },
  son: { en: 'Rafael', ru: 'Рафаэль Рафаэля Рафаэлю Рафаэля Рафаэлем Рафаэле' },
  // мир travel: публичные условные имена (design/world-mom/plan.md §7)
  son1: { en: 'Mark', ru: 'Марк Марка Марку Марка Марком Марке' },
  son2: { en: 'Anton', ru: 'Антон Антона Антону Антона Антоном Антоне' },
  dil: { en: 'Polina', ru: 'Полина Полины Полине Полину Полиной Полине' },
  dau: { en: 'Sonya', ru: 'Соня Сони Соне Соню Соней Соне' },
  gdau: { en: 'Amira', ru: 'Амира Амиры Амире Амиру Амирой Амире' },
  gson: { en: 'Leo', ru: 'Лео Лео Лео Лео Лео Лео' },
  // соседка: токен пока только на экране мира, в текстах «Vera» написана живьём — это не нарушение
  nb: { en: 'Vera', ru: 'Вера Веры Вере Веру Верой Вере', literal: true },
  cous1: { en: 'Lyuba', ru: 'Люба Любы Любе Любу Любой Любе', not: 'Любой' },
  cous2: { en: 'Nadya', ru: 'Надя Нади Наде Надю Надей Наде' },
};
const CASES = 'ирдвтп';

// Где имена объявлены, а не написаны в тексте: от начала до конца (включительно)
const NAME_DEFINITIONS = [
  ['var WORLDS = {', '\n  };'],   // канон обоих миров: героини и семьи (index.html, «МИРЫ»)
];

// 1. Запрещённые слова в английских строках (легко расширять)
const FORBIDDEN_WORDS = [
  'Mia',
  'Alex',
  'husband',
  'apartment',
  'Kim',
  'Warsaw',
  'Istanbul',
];

// 3. Канонический возраст детей
const CANON_AGES = {
  Alina: 16,
  daughter: 16,
  Rafael: 8,
  son: 8,
};

// Имена и названия из канона (§ 0 plan.md)
const CANON_NAMES = new Set([
  // Героиня и семья
  'Karolina', 'Sokolova', 'Alina', 'Rafael',
  'Natasha', 'Dima', 'Andrey', 'Dina', 'Olga', 'Igor',
  'Lena', 'Ilya', 'Irina', 'Sergey',
  // Питомцы
  'Busya', 'Bars',
  // Люди вокруг
  'Marat', 'Aigerim', 'Daniyar', 'Dana', 'Arman',
  'Akhmetov', 'Laura', 'Serik', 'Zarina', 'Amina',
]);

// Канонические места, компании, языки, бренды и термины (не имена людей)
const CANON_PLACES_AND_ORGS = new Set([
  'Avena', 'Pharma', 'Medora', 'Pharmacy',
  'Almaty', 'Astana', 'Munich', 'Germany', 'Kazakhstan',
  'Alatau', 'Alps', 'Europe', 'Asia', 'Bali', 'Japan',
  'English', 'Russian', 'Kazakh', 'Spanish', 'Italian', 'French', 'German',
  'Excel', 'STAR',
]);

const DAYS_AND_MONTHS = new Set([
  'Monday', 'Mondays', 'Tuesday', 'Tuesdays', 'Wednesday', 'Wednesdays',
  'Thursday', 'Thursdays', 'Friday', 'Fridays', 'Saturday', 'Saturdays',
  'Sunday', 'Sundays',
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
]);

const ROLE_LABELS = new Set([
  'Manager', 'Client', 'Customer', 'Pharmacist', 'Barista', 'Seller',
  'Receptionist', 'Assistant', 'Interviewer', 'Recruiter', 'Guest', 'Boss',
  'Colleague', 'Employee', 'Doctor', 'Coach', 'Mom', 'Mum', 'Dad',
  'Sales', 'Mr', 'Ms', 'Mrs', 'Dr', 'A', 'B', 'New',
]);

// Частые английские слова с заглавной буквы в начале предложения / заголовках
const SENTENCE_START_WORDS = new Set([
  'I', 'My', 'Me', 'We', 'Our', 'You', 'Your', 'He', 'His', 'She', 'Her', 'It', 'Its', 'They', 'Their',
  'The', 'A', 'An', 'This', 'That', 'These', 'Those', 'There', 'Here',
  'Yes', 'No', 'Not', 'Okay', 'Ok', 'Sure', 'Fine', 'Right', 'True', 'Well', 'Oh', 'Wow', 'Hey', 'Ha', 'Hmm',
  'Hi', 'Hello', 'Bye', 'Goodbye', 'Sorry', 'Excuse', 'Please', 'Thank', 'Thanks', 'Welcome', 'Glad',
  'Good', 'Great', 'Nice', 'Perfect', 'Deal', 'Sounds', 'Same', 'Lucky', 'Interesting', 'Funny', 'Amazing', 'Fair',
  'What', 'Which', 'Who', 'Whose', 'Whom', 'Where', 'When', 'Why', 'How',
  'Is', 'Are', 'Am', 'Was', 'Were', 'Be', 'Been', 'Being',
  'Do', 'Does', 'Did', 'Don', 'Doesn', 'Didn',
  'Have', 'Has', 'Had', 'Haven', 'Hasn', 'Hadn',
  'Can', 'Could', 'Will', 'Would', 'Should', 'Shall', 'Must', 'May', 'Might', 'Won', 'Wouldn', 'Shouldn',
  'If', 'And', 'But', 'Or', 'So', 'Because', 'Although', 'Though', 'However', 'Despite', 'Meanwhile',
  'Since', 'While', 'Before', 'After', 'Until', 'Unless', 'As', 'For', 'In', 'On', 'At', 'To', 'From', 'By', 'Of', 'With',
  'Today', 'Yesterday', 'Tomorrow', 'Now', 'Then', 'Later', 'Soon', 'Once', 'Always', 'Usually', 'Often',
  'Sometimes', 'Rarely', 'Never', 'Already', 'Just', 'Still', 'Yet', 'Even', 'Only', 'Actually', 'Honestly',
  'Exactly', 'Definitely', 'Possibly', 'Maybe', 'Perhaps', 'Luckily', 'Unfortunately', 'Finally', 'Basically', 'Quite', 'Really',
  'Some', 'Any', 'Every', 'Everyone', 'Everybody', 'Everything', 'Someone', 'Somebody', 'Something',
  'Anyone', 'Anybody', 'Anything', 'Nobody', 'Nothing', 'Neither', 'Either', 'Both', 'All', 'Many', 'More', 'Most',
  'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'First', 'Second', 'Third', 'Last', 'Next', 'Another', 'Other',
  'Let', 'See', 'Look', 'Try', 'Go', 'Come', 'Make', 'Take', 'Give', 'Get', 'Got', 'Put', 'Call', 'Stay',
  'Feed', 'Clear', 'Fasten', 'Ask', 'Asked', 'Tell', 'Speak', 'Talk', 'Walk', 'Send', 'Work', 'Describe', 'Explain', 'Find', 'Found',
  'Having', 'Feeling', 'Looking', 'Seeing', 'Knowing', 'Swimming', 'Walking', 'Reading', 'Working', 'Explaining', 'Finding', 'Meeting', 'Calling',
  'Life', 'Time', 'Year', 'Years', 'Day', 'Days', 'Week', 'Weeks', 'Weekends', 'Month', 'Months',
  'Morning', 'Evening', 'Night', 'Summer', 'Winter', 'Autumn', 'Spring',
  'Breakfast', 'Lunch', 'Dinner', 'Animals', 'Baby', 'Children', 'Kids', 'Smart', 'Mine', 'Little', 'Big', 'Long', 'Faster', 'Around', 'Outside', 'Back',
  'Exhausted', 'Almost', 'Mostly', 'About', 'Plans', 'Quarterly', 'Mock', 'Travel', 'Numbers', 'Problems', 'Compared', 'Questions', 'Mainly',
  'Present', 'Past', 'Future', 'Simple', 'Continuous', 'Modal', 'Passive',
]);

const NUMBER_WORDS = {
  zero: 0, one: 1, two: 2, three: 3, four: 4, five: 5,
  six: 6, seven: 7, eight: 8, nine: 9, ten: 10,
  eleven: 11, twelve: 12, thirteen: 13, fourteen: 14, fifteen: 15,
  sixteen: 16, seventeen: 17, eighteen: 18, nineteen: 19, twenty: 20,
  thirty: 30, forty: 40, fifty: 50,
};

const NON_AGE_NEXT_WORDS = /^(?:am|pm|o['’]?clock|hours?|minutes?|mins?|seconds?|days?|weeks?|months?|times?|cars?|books?|pages?|emails?|clients?|reports?|meetings?|percent|%|dollars?|euro|tenge|km|kilometres?|meters?|kg)\b/i;

/* ---------- CLI ---------- */

function parseArgs(argv) {
  let level = null;
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '-h' || a === '--help') {
      console.log('Использование: node tools/check-canon.js [--level A1|A2|B1|B2|SP|TK|TEST|WORLD]');
      process.exit(0);
    } else if (a === '--level') {
      if (i + 1 >= argv.length) {
        console.error('Ошибка: после --level нужно указать уровень.');
        process.exit(1);
      }
      level = normalizeLevel(argv[++i]);
    } else if (a.startsWith('--level=')) {
      level = normalizeLevel(a.slice('--level='.length));
    } else {
      console.error(`Неизвестный аргумент: ${a}`);
      process.exit(1);
    }
  }
  return { level };
}

function normalizeLevel(raw) {
  const v = String(raw || '').trim().toUpperCase();
  if (v === 'SPEAKING') return 'SP';
  if (v === 'TALK') return 'TK';
  if (['A1', 'A2', 'B1', 'B2', 'SP', 'TK', 'TEST', 'WORLD'].includes(v)) return v;
  console.error(`Неизвестный уровень "${raw}". Допустимые: A1, A2, B1, B2, SP, TK, TEST, WORLD.`);
  process.exit(1);
}

/* ---------- Утилиты текста и позиций ---------- */

function buildLineIndex(text) {
  const starts = [0];
  for (let i = 0; i < text.length; i++) {
    if (text[i] === '\n') starts.push(i + 1);
  }
  return function lineOf(offset) {
    let lo = 0;
    let hi = starts.length - 1;
    while (lo <= hi) {
      const mid = (lo + hi) >> 1;
      if (starts[mid] <= offset) lo = mid + 1;
      else hi = mid - 1;
    }
    return hi + 1;
  };
}

function decodeHtml(str) {
  return str
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&mdash;/g, '—')
    .replace(/&ndash;/g, '–');
}

function stripTags(str) {
  return decodeHtml(str.replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();
}

function snippet(str, max = 95) {
  const s = String(str || '').replace(/\s+/g, ' ').trim();
  return s.length > max ? s.slice(0, max - 1) + '…' : s;
}

function parseNumberToken(tok) {
  const low = tok.toLowerCase();
  if (/^\d+$/.test(low)) return parseInt(low, 10);
  return Object.prototype.hasOwnProperty.call(NUMBER_WORDS, low) ? NUMBER_WORDS[low] : null;
}

/* ---------- Сбор результатов ---------- */

const violations = []; // { level, topic, line, kind, message, text }
const unknownNames = []; // { level, topic, line, name, context }

function addViolation(level, topic, line, kind, message, text) {
  violations.push({ level, topic, line, kind, message, text: snippet(text) });
}

function addUnknownName(level, topic, line, name, context) {
  unknownNames.push({ level, topic, line, name, context: snippet(context) });
}

/* ---------- Проверки отдельных английских фрагментов ---------- */

const RE_FORBIDDEN = new RegExp(`\\b(${FORBIDDEN_WORDS.join('|')})\\b`, 'gi');
const RE_CYRILLIC = /[А-Яа-яЁё]/;

/* ---------- Токены имени ---------- */

const words = (str) => (str ? str.split(' ') : []);
const TOKEN_BASES = Object.keys(NAME_TOKENS).join('|');

// Значение токена по умолчанию или null, если такого токена нет
function tokenValue(body) {
  const m = body.match(/^(\w+)(?:\.(.))?$/);
  if (!m || !Object.prototype.hasOwnProperty.call(NAME_TOKENS, m[1])) return null;
  const t = NAME_TOKENS[m[1]];
  if (m[2] === undefined) return t.en;
  const i = CASES.indexOf(m[2]);
  return (i >= 0 && words(t.ru)[i]) || null;
}

function renderTokens(text) {
  return String(text).replace(/\{\{([^{}\n]*)\}\}/g, (all, body) => tokenValue(body) ?? all);
}

// Заменяет фрагмент пробелами, сохраняя позиции и номера строк
const blank = (str) => str.replace(/[^\n]/g, ' ');

// Исходник без комментариев и объявлений имён: всё остальное — то, что увидит ученица
function visibleSource(html) {
  let s = html.replace(/<!--[\s\S]*?-->/g, blank);
  s = s.replace(/<(style|script)>[\s\S]*?<\/\1>/g, (code) => code
    .replace(/(^|\s)\/\*[\s\S]*?\*\//g, blank)
    .replace(/(^|[ \t])\/\/(?=[ \t]).*$/gm, blank));
  for (const [from, to] of NAME_DEFINITIONS) {
    const a = s.indexOf(from);
    if (a === -1) continue;
    const b = s.indexOf(to, a);
    if (b === -1) continue;
    s = s.slice(0, a) + blank(s.slice(a, b + to.length)) + s.slice(b + to.length);
  }
  return s;
}

// Проверка 5. locate(offset) -> { level, topic } или null, если уровень отфильтрован
function checkNameTokens(html, lineOf, locate) {
  const src = visibleSource(html);
  const report = (offset, kind, message) => {
    const where = locate(offset);
    if (!where) return;
    const context = src.slice(Math.max(0, offset - 40), offset + 60).split('\n');
    const text = src.slice(Math.max(0, offset - 40), offset).includes('\n') ? context[1] : context[0];
    addViolation(where.level, where.topic, lineOf(offset), kind, message, text);
  };

  // Всё, что начинается с двух фигурных скобок, обязано быть известным токеном
  let rest = src.replace(/(["'])\{\{\1/g, blank); // indexOf("{{") в коде подстановки
  rest = rest.replace(/\{{2,}([^{}\n]*)(\}*)/g, (all, body, close, offset) => {
    if (!all.startsWith('{{{') && close === '}}') {
      if (tokenValue(body) === null) report(offset, 'token', `неизвестный токен «${all}»`);
    } else {
      report(offset, 'token', `сломанный синтаксис токена «${snippet(all, 30)}»`);
    }
    return blank(all);
  });
  // Потерянная скобка: {hero}, {hero}}, hero}}
  const reLost = new RegExp(`\\{(?:${TOKEN_BASES})(?:\\.[${CASES}])?\\}+|(?<![\\w.])(?:${TOKEN_BASES})(?:\\.[${CASES}])?\\}\\}`, 'g');
  for (const m of rest.matchAll(reLost)) {
    report(m.index, 'token', `сломанный синтаксис токена «${m[0]}»`);
  }

  // Живое имя вместо токена
  for (const [base, t] of Object.entries(NAME_TOKENS)) {
    if (t.literal) continue;
    const latin = new RegExp(`(?<![A-Za-z])${t.en}(?![A-Za-z])`, 'g');
    for (const m of rest.matchAll(latin)) {
      report(m.index, 'name', `живое имя «${m[0]}» вместо {{${base}}}`);
    }
    const ruForms = [...new Set([...words(t.ru), ...words(t.also)])].filter((w) => !words(t.not).includes(w));
    if (!ruForms.length) continue;
    const cyr = new RegExp(`(?<![А-Яа-яЁё])(?:${ruForms.join('|')})(?![А-Яа-яЁё])`, 'g');
    for (const m of rest.matchAll(cyr)) {
      report(m.index, 'name', `живое имя «${m[0]}» вместо {{${base}.…}}`);
    }
  }
}

function checkForbidden(text, level, topic, line) {
  if (!text) return;
  text = renderTokens(text);
  RE_FORBIDDEN.lastIndex = 0;
  let m;
  const seen = new Set();
  while ((m = RE_FORBIDDEN.exec(text))) {
    const key = m[0].toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    addViolation(level, topic, line, 'forbidden', `запрещённое слово «${m[0]}»`, text);
  }
}

function checkCyrillic(text, level, topic, line, label = 'кириллица в английской строке') {
  if (!text) return;
  text = renderTokens(text);
  if (RE_CYRILLIC.test(text)) {
    const sample = text.match(/[А-Яа-яЁё][А-Яа-яЁё\s-]*/);
    addViolation(level, topic, line, 'cyrillic', `${label} («${(sample ? sample[0] : '').trim()}»)`, text);
  }
}

function isWhitelistedCap(word, atSentenceStart) {
  if (CANON_NAMES.has(word)) return true;
  if (CANON_PLACES_AND_ORGS.has(word)) return true;
  if (DAYS_AND_MONTHS.has(word)) return true;
  if (ROLE_LABELS.has(word)) return true;
  if (atSentenceStart && SENTENCE_START_WORDS.has(word)) return true;
  // Некоторые устойчивые сочетания и сокращения
  if (word === 'Ok' || word === 'Tv' || word === 'Id') return true;
  return false;
}

function checkProperNamesInText(text, level, topic, line, opts = {}) {
  if (!text) return;
  text = renderTokens(text);
  const isSpeaker = Boolean(opts.isSpeaker);
  if (isSpeaker) {
    const cleaned = text.replace(/[:：]/g, '').trim();
    if (!cleaned || RE_CYRILLIC.test(cleaned)) return;
    for (const w of cleaned.match(/\b[A-Z][a-z]+\b/g) || []) {
      if (!CANON_NAMES.has(w) && !ROLE_LABELS.has(w) && !CANON_PLACES_AND_ORGS.has(w)) {
        addUnknownName(level, topic, line, w, text);
      }
    }
    return;
  }

  // Разбиваем на предложения, слэш-варианты и реплики в кавычках (включая `, "Is` и `, «Shall`)
  const sentences = text.split(/(?<=[.!?…:]["'»)]?)\s+|,\s+(?=["'«(])|\s*\/\s*|\n+|[—–]\s+/);
  for (const sent of sentences) {
    const reCap = /\b([A-Z][a-z]+)\b/g;
    let m;
    while ((m = reCap.exec(sent))) {
      const word = m[1];
      const before = sent.slice(0, m.index);
      const trimmedBefore = before.trim();
      const atStart = trimmedBefore === '' || /^["'«(—–…:,\s-]+$/.test(trimmedBefore);
      // После обращений (Hi, Tom / Hello, Kate / Mr Novak / I'm Alex) считаем именем даже если слово есть в списке общих
      const afterNameCue = /(?:^|[\s,"'(])(?:Hi|Hello|Hey|Dear|Mr|Ms|Mrs|Dr|coach|I'm|name is|called|named),?\s+$/i.test(before);
      if (afterNameCue) {
        if (!CANON_NAMES.has(word) && !CANON_PLACES_AND_ORGS.has(word) && !ROLE_LABELS.has(word) && !DAYS_AND_MONTHS.has(word)) {
          addUnknownName(level, topic, line, word, sent);
        }
        continue;
      }
      if (!isWhitelistedCap(word, atStart)) {
        // Если это слово в начале предложения и его нет в списке — всё равно проверим, но исключим явные глаголы/существительные в начале
        addUnknownName(level, topic, line, word, sent);
      }
    }
  }
}

const numWordPat = Object.keys(NUMBER_WORDS).join('|');
const RE_EXPLICIT_NAME_AGE = new RegExp(`\\b(Alina|Rafael)\\b(?:\\s*,\\s*[^,.!?]{1,30},)?\\s+(?:is|was|turns|turned|'s)\\s+(\\d+|${numWordPat})\\b`, 'gi');
const RE_NAME_COMMA_AGE = new RegExp(`\\b(Alina|Rafael)\\s*,\\s*(\\d+|${numWordPat})\\b`, 'gi');
const RE_CHILD_IS_AGE = new RegExp(`\\b(?:my\\s+(daughter|son)|a\\s+(daughter|son))\\b(?:(?!\\b(?:Alina|Rafael|daughter|son)\\b)[^.!?,;]){0,30}\\b(?:is|was|'s)\\s+(\\d+|${numWordPat})\\b`, 'gi');
const RE_YEARS_OLD_AGE = new RegExp(`\\b(\\d+|${numWordPat})(?:-year-old|\\s+years?\\s+old)\\b`, 'gi');
const RE_PRONOUN_IS_AGE = new RegExp(`\\b(?:he|she)(?:'s|\\s+is|\\s+was)\\s+(\\d+|${numWordPat})\\b`, 'gi');

function checkChildAgesInText(text, level, topic, line) {
  if (!text) return;
  text = renderTokens(text);
  const sentences = text.split(/(?<=[.!?])\s+|\n+|,\s+(?=and\b)|;\s+/);
  let lastChildRole = null; // 'Alina' | 'Rafael' | 'daughter' | 'son'

  for (const sent of sentences) {
    const checkMatch = (who, numRaw, tail) => {
      if (NON_AGE_NEXT_WORDS.test(tail)) return;
      const val = parseNumberToken(numRaw);
      if (val === null) return;
      const expected = CANON_AGES[who];
      if (val !== expected) {
        addViolation(level, topic, line, 'age', `возраст для ${who}: указано ${val} (по канону ${expected})`, sent);
      }
    };

    let m;
    RE_EXPLICIT_NAME_AGE.lastIndex = 0;
    while ((m = RE_EXPLICIT_NAME_AGE.exec(sent))) {
      const tail = sent.slice(m.index + m[0].length).trimStart();
      checkMatch(m[1][0].toUpperCase() + m[1].slice(1).toLowerCase(), m[2], tail);
    }

    RE_NAME_COMMA_AGE.lastIndex = 0;
    while ((m = RE_NAME_COMMA_AGE.exec(sent))) {
      const tail = sent.slice(m.index + m[0].length).trimStart();
      checkMatch(m[1][0].toUpperCase() + m[1].slice(1).toLowerCase(), m[2], tail);
    }

    RE_CHILD_IS_AGE.lastIndex = 0;
    while ((m = RE_CHILD_IS_AGE.exec(sent))) {
      const role = (m[1] || m[2]).toLowerCase();
      const tail = sent.slice(m.index + m[0].length).trimStart();
      checkMatch(role, m[3], tail);
    }

    const whoInSent = sent.match(/\b(Alina|Rafael|daughter|son)\b/i);
    const activeRole = whoInSent
      ? (whoInSent[1].toLowerCase() === 'alina' ? 'Alina'
        : whoInSent[1].toLowerCase() === 'rafael' ? 'Rafael'
          : whoInSent[1].toLowerCase())
      : null;

    if (activeRole) {
      RE_YEARS_OLD_AGE.lastIndex = 0;
      while ((m = RE_YEARS_OLD_AGE.exec(sent))) {
        // Пропускаем, если рядом явно про героиню ("I am 39 years old")
        const before = sent.slice(Math.max(0, m.index - 20), m.index);
        if (/\b(?:I am|I'm|Karolina is)\s*$/i.test(before)) continue;
        checkMatch(activeRole, m[1], '');
      }
    }

    // Если в предыдущем или этом предложении назван ребёнок ("I have a son. He's nine.")
    const roleForPronoun = activeRole || lastChildRole;
    if (roleForPronoun) {
      RE_PRONOUN_IS_AGE.lastIndex = 0;
      while ((m = RE_PRONOUN_IS_AGE.exec(sent))) {
        const tail = sent.slice(m.index + m[0].length).trimStart();
        const pronoun = m[0].toLowerCase().startsWith('he') ? 'he' : 'she';
        const expectsMale = roleForPronoun === 'Rafael' || roleForPronoun === 'son';
        if ((expectsMale && pronoun === 'he') || (!expectsMale && pronoun === 'she')) {
          checkMatch(roleForPronoun, m[1], tail);
        }
      }
    }

    lastChildRole = activeRole;
  }
}

/* ---------- Разбор HTML-экранов ---------- */

function parseHtmlScreens(html, lineOf) {
  const screenStart = html.indexOf('<div class="screen');
  const firstScript = html.indexOf('<script>', screenStart !== -1 ? screenStart : 0);
  const bodyEnd = firstScript !== -1 ? firstScript : html.length;

  const reScreen = /<div class="screen([^"]*)" id="([^"]+)"(?: data-tense="([^"]+)")?/g;
  const screens = [];
  let m;
  while ((m = reScreen.exec(html))) {
    if (m.index >= bodyEnd) break;
    const cls = m[1];
    const id = m[2];
    const tense = m[3] || '';
    const lvlM = cls.match(/\b(a1|a2|b1|b2)\b/);
    let level = lvlM ? lvlM[1].toUpperCase() : 'OTHER';
    if (id === 'screen-world') level = 'WORLD';
    else if (cls.includes('test-screen')) level = 'TEST';
    const topic = tense || id.replace(/^screen-/, '');
    screens.push({ id, topic, level, pos: m.index });
  }

  for (let i = 0; i < screens.length; i++) {
    screens[i].end = i + 1 < screens.length ? screens[i + 1].pos : bodyEnd;
    screens[i].html = html.slice(screens[i].pos, screens[i].end);
  }
  return screens;
}

function checkHtmlScreen(scr, lineOf) {
  const { level, topic, id, pos, html } = scr;
  if (id === 'home' || id === 'screen-speaking' || id === 'screen-talk') return;

  const isBookOrCheat = id.startsWith('screen-book1') || id.startsWith('screen-cheat') || id === 'screen-about';

  // 0. Заголовок темы h2.en (проверяем только на запрещённые слова: в UI заголовках допустим русский)
  const h2M = html.match(/<h2 class="en">([\s\S]*?)<\/h2>/);
  if (h2M) {
    const h2Text = stripTags(h2M[1]);
    const h2Line = lineOf(pos + h2M.index);
    checkForbidden(h2Text, level, topic, h2Line);
  }

  // 1. Cast list в screen-world
  const reCast = /<li><span class="en">([\s\S]*?)<\/span>/g;
  let m;
  while ((m = reCast.exec(html))) {
    const txt = stripTags(m[1]);
    const ln = lineOf(pos + m.index);
    checkForbidden(txt, level, topic, ln);
    checkCyrillic(txt, level, topic, ln, 'кириллица в карточке мира');
    checkProperNamesInText(txt, level, topic, ln);
    checkChildAgesInText(txt, level, topic, ln);
  }

  // 2. Читаем reading-block, чтобы знать метку («Текст 2 · Did you know?», «Текст 4 · Бонус» и т.д.)
  // Обрабатываем последовательно storytext и dialogue с привязкой к ближайшему text-label выше
  const getBlockLabel = (offset) => {
    const before = html.slice(Math.max(0, offset - 1500), offset);
    const matches = [...before.matchAll(/<div class="text-label">([\s\S]*?)<\/div>/g)];
    return matches.length ? stripTags(matches[matches.length - 1][1]) : '';
  };

  // storytext
  const reStory = /<p class="storytext">([\s\S]*?)<\/p>/g;
  while ((m = reStory.exec(html))) {
    const txt = stripTags(m[1]);
    const ln = lineOf(pos + m.index);
    const lbl = getBlockLabel(m.index);
    const isExemptStory = isBookOrCheat || /Текст 2|Did you know|Текст 4|Бонус/i.test(lbl);

    checkForbidden(txt, level, topic, ln);
    checkCyrillic(txt, level, topic, ln, 'кириллица в storytext');
    if (!isExemptStory) {
      checkProperNamesInText(txt, level, topic, ln);
      checkChildAgesInText(txt, level, topic, ln);
    }
  }

  // Диалоги: реплики + проверка числа строк перевода
  const reDlg = /<div class="dialogue">((?:(?!<\/div>)[\s\S])*)<\/div>(\s*(?:<button[^>]*btn-translate[^>]*>[^<]*<\/button>\s*)?<p class="ru-translation">([\s\S]*?)<\/p>)?/g;
  while ((m = reDlg.exec(html))) {
    const dlgStart = pos + m.index;
    const dlgLine = lineOf(dlgStart);
    const lbl = getBlockLabel(m.index);
    const isExemptDlg = isBookOrCheat || /Текст 2|Did you know|Текст 4|Бонус/i.test(lbl);

    const inner = m[1];
    const dlineCount = (inner.match(/class="dline(?! stage)[^"]*"/g) || []).length;
    const stageCount = (inner.match(/class="dline stage"/g) || []).length;

    if (m[3] !== undefined) {
      const trCount = m[3].split(/<br\s*\/?>/).filter((x) => x.trim()).length;
      if (trCount !== dlineCount && trCount !== dlineCount + stageCount) {
        addViolation(
          level, topic, dlgLine, 'dialogue',
          `несовпадение строк диалога: реплик ${dlineCount}${stageCount ? ` (+${stageCount} ремарок)` : ''}, строк перевода ${trCount}`,
          lbl || 'dialogue'
        );
      }
    } else if (!id.startsWith('screen-book1')) {
      addViolation(level, topic, dlgLine, 'dialogue', `у диалога отсутствует <p class="ru-translation"> (реплик: ${dlineCount})`, lbl || 'dialogue');
    }

    // Проверяем каждую реплику
    const reLine = /<p class="dline([^"]*)">([\s\S]*?)<\/p>/g;
    let lm;
    while ((lm = reLine.exec(inner))) {
      const isStage = lm[1].includes('stage');
      const ln = lineOf(dlgStart + lm.index);
      const rawLine = lm[2];

      // Выделяем спикера и тело реплики
      const spM = rawLine.match(/^<span class="speaker">([\s\S]*?)<\/span>([\s\S]*)$/);
      if (spM) {
        const speaker = stripTags(spM[1]);
        const body = stripTags(spM[2]);
        checkForbidden(speaker, level, topic, ln);
        checkCyrillic(speaker, level, topic, ln, 'кириллица в имени спикера диалога');
        if (!isExemptDlg) checkProperNamesInText(speaker, level, topic, ln, { isSpeaker: true });

        checkForbidden(body, level, topic, ln);
        checkCyrillic(body, level, topic, ln, 'кириллица в реплике диалога');
        if (!isExemptDlg && !isStage) {
          checkProperNamesInText(body, level, topic, ln);
          checkChildAgesInText(body, level, topic, ln);
        }
      } else {
        const body = stripTags(rawLine);
        checkForbidden(body, level, topic, ln);
        checkCyrillic(body, level, topic, ln, 'кириллица в реплике диалога');
        if (!isExemptDlg && !isStage) {
          checkProperNamesInText(body, level, topic, ln);
          checkChildAgesInText(body, level, topic, ln);
        }
      }
    }
  }

  // 3. Примеры в правилах: <ul class="examples"><li>...<span class="ru">...</span></li></ul>
  const reEx = /<ul class="examples">([\s\S]*?)<\/ul>/g;
  while ((m = reEx.exec(html))) {
    const exStart = pos + m.index;
    const reLi = /<li>([\s\S]*?)<\/li>/g;
    let lm;
    while ((lm = reLi.exec(m[1]))) {
      const enHtml = lm[1].replace(/<span class="ru">[\s\S]*?<\/span>/g, '');
      const enText = stripTags(enHtml);
      const ln = lineOf(exStart + lm.index);
      checkForbidden(enText, level, topic, ln);
      checkCyrillic(enText, level, topic, ln, 'кириллица в примере правила');
      checkChildAgesInText(enText, level, topic, ln);
    }
  }

  // 4. Задания (.qitem)
  const reQ = /<div class="qitem"[^>]*>([\s\S]*?)<\/div>/g;
  while ((m = reQ.exec(html))) {
    const ln = lineOf(pos + m.index);
    const rawQ = m[1];
    // Для проверки возраста подставим data-answer вместо <input>/<select>
    const resolvedQ = rawQ
      .replace(/<input[^>]*data-answer="([^"|]*)[^"]*"[^>]*>/g, ' $1 ')
      .replace(/<select[^>]*data-answer="([^"|]*)[^"]*"[^>]*>[\s\S]*?<\/select>/g, ' $1 ')
      .replace(/<span class="hint">[\s\S]*?<\/span>/g, '')
      .replace(/<span class="qnum">[\s\S]*?<\/span>/g, '')
      .replace(/Выбери правильный вариант:/g, '')
      .replace(/Выбери правильную форму:/g, '')
      .replace(/Переведи[^:]*:/g, '');
    const qText = stripTags(resolvedQ);

    // И отдельно чистый текст без подстановки (для проверки кириллицы/запрещённых слов в условии и ответах)
    const cleanForCyr = stripTags(
      rawQ
        .replace(/<span class="hint">[\s\S]*?<\/span>/g, '')
        .replace(/<span class="qnum">[\s\S]*?<\/span>/g, '')
        .replace(/<select[\s\S]*?<\/select>/g, ' ')
        .replace(/Выбери правильный вариант:/g, '')
        .replace(/Выбери правильную форму:/g, '')
        .replace(/Переведи[^:]*:/g, '')
    );

    checkForbidden(qText, level, topic, ln);
    checkCyrillic(cleanForCyr, level, topic, ln, 'кириллица в задании');
    checkChildAgesInText(qText, level, topic, ln);
  }
}

/* ---------- Разбор SP_SCENES ---------- */

function checkSpScenes(html, lineOf) {
  const start = html.indexOf('var SP_SCENES = [');
  if (start === -1) return;
  const endMarker = html.indexOf('\n  ];', start);
  if (endMarker === -1) return;
  const block = html.slice(start, endMarker + 5);

  let scenes;
  try {
    scenes = (new Function(`${block}; return SP_SCENES;`))();
  } catch (e) {
    addViolation('SP', 'sp:parse', lineOf(start), 'parse', `не удалось разобрать SP_SCENES: ${e.message}`, '');
    return;
  }

  for (const sc of scenes) {
    const idRe = new RegExp(`id:\\s*"${sc.id}"`);
    const scMatch = idRe.exec(block);
    const scBaseOffset = start + (scMatch ? scMatch.index : 0);
    const topic = `sp:${sc.id}`;
    const scLine = lineOf(scBaseOffset);

    checkForbidden(sc.title, 'SP', topic, scLine);
    checkCyrillic(sc.title, 'SP', topic, scLine, 'кириллица в заголовке SP_SCENES');
    checkProperNamesInText(sc.title, 'SP', topic, scLine);

    (sc.steps || []).forEach((st, idx) => {
      let stepLine = scLine;
      if (st.answer) {
        const posInBlock = block.indexOf(st.answer, scBaseOffset - start);
        if (posInBlock !== -1) stepLine = lineOf(start + posInBlock);
      }

      // Проверка соответствия en/ru в шаге
      if (st.npc) {
        if (!st.npc.en || !st.npc.ru) {
          addViolation('SP', topic, stepLine, 'dialogue', `шаг ${idx + 1}: у npc отсутствует en или ru`, st.npc.en || st.npc.ru || '');
        } else {
          const enLines = st.npc.en.split('\n').filter((x) => x.trim()).length;
          const ruLines = st.npc.ru.split('\n').filter((x) => x.trim()).length;
          if (enLines !== ruLines) {
            addViolation('SP', topic, stepLine, 'dialogue', `шаг ${idx + 1}: npc.en (${enLines} стр.) != npc.ru (${ruLines} стр.)`, st.npc.en);
          }
        }
        checkForbidden(st.npc.en, 'SP', topic, stepLine);
        checkCyrillic(st.npc.en, 'SP', topic, stepLine, 'кириллица в npc.en');
        checkProperNamesInText(st.npc.en, 'SP', topic, stepLine);
        checkChildAgesInText(st.npc.en, 'SP', topic, stepLine);
      }

      if (!st.answer || !st.answerRu) {
        addViolation('SP', topic, stepLine, 'dialogue', `шаг ${idx + 1}: отсутствует answer или answerRu`, st.answer || st.answerRu || '');
      } else {
        const enLines = st.answer.split('\n').filter((x) => x.trim()).length;
        const ruLines = st.answerRu.split('\n').filter((x) => x.trim()).length;
        if (enLines !== ruLines) {
          addViolation('SP', topic, stepLine, 'dialogue', `шаг ${idx + 1}: answer (${enLines} стр.) != answerRu (${ruLines} стр.)`, st.answer);
        }
      }

      if (st.answer) {
        checkForbidden(st.answer, 'SP', topic, stepLine);
        checkCyrillic(st.answer, 'SP', topic, stepLine, 'кириллица в answer');
        checkProperNamesInText(st.answer, 'SP', topic, stepLine);
        checkChildAgesInText(st.answer, 'SP', topic, stepLine);
      }

      (st.wrong || []).forEach((w) => {
        if (!w || !w.t) return;
        checkForbidden(w.t, 'SP', topic, stepLine);
        checkCyrillic(w.t, 'SP', topic, stepLine, 'кириллица в wrong.t');
        checkProperNamesInText(w.t, 'SP', topic, stepLine);
        checkChildAgesInText(w.t, 'SP', topic, stepLine);
      });
    });
  }
}

/* ---------- Разбор TK_DATA ---------- */

function checkTkData(html, lineOf) {
  const marker = 'var TK_DATA = [';
  const start = html.indexOf(marker);
  if (start === -1) return;
  const arrStart = start + marker.length - 1;
  const lineEnd = html.indexOf('\n', arrStart);
  const rawArr = html.slice(arrStart, lineEnd === -1 ? html.length : lineEnd).replace(/;\s*$/, '');
  const tkLine = lineOf(start);

  let units;
  try {
    units = JSON.parse(rawArr);
  } catch (e) {
    addViolation('TK', 'tk:parse', tkLine, 'parse', `не удалось разобрать TK_DATA: ${e.message}`, '');
    return;
  }

  for (const u of units) {
    const topic = `tk:${u.id}`;
    const checkEn = (txt, label) => {
      if (!txt) return;
      checkForbidden(txt, 'TK', topic, tkLine);
      checkCyrillic(txt, 'TK', topic, tkLine, label);
      checkProperNamesInText(txt, 'TK', topic, tkLine);
      checkChildAgesInText(txt, 'TK', topic, tkLine);
    };

    checkEn(u.t, 'кириллица в заголовке TK_DATA');
    (u.warm || []).forEach((w) => checkEn(w, 'кириллица в warm'));
    (u.fu || []).forEach((f) => checkEn(f, 'кириллица в fu'));

    (u.ph || []).forEach((pair, pi) => {
      if (!Array.isArray(pair) || !pair[0] || !pair[1]) {
        addViolation('TK', topic, tkLine, 'dialogue', `ph[${pi}]: отсутствует en или ru`, JSON.stringify(pair));
        return;
      }
      checkEn(pair[0], 'кириллица в ph[en]');
    });

    if (u.model && Array.isArray(u.model.lines)) {
      u.model.lines.forEach((pair, mi) => {
        if (!Array.isArray(pair) || !pair[0] || !pair[1]) {
          addViolation('TK', topic, tkLine, 'dialogue', `model.lines[${mi}]: отсутствует en или ru`, JSON.stringify(pair));
          return;
        }
        checkEn(pair[0], 'кириллица в model');
      });
    }

    (u.dlgs || []).forEach((d) => {
      if (d.a) {
        checkForbidden(d.a, 'TK', topic, tkLine);
        checkCyrillic(d.a, 'TK', topic, tkLine, 'кириллица в имени спикера TK dlgs.a');
        checkProperNamesInText(d.a, 'TK', topic, tkLine, { isSpeaker: true });
      }
      if (d.b) {
        checkForbidden(d.b, 'TK', topic, tkLine);
        checkCyrillic(d.b, 'TK', topic, tkLine, 'кириллица в имени спикера TK dlgs.b');
        checkProperNamesInText(d.b, 'TK', topic, tkLine, { isSpeaker: true });
      }
      (d.lines || []).forEach((row, li) => {
        if (!Array.isArray(row) || row.length < 3 || !String(row[1] || '').trim() || !String(row[2] || '').trim()) {
          addViolation('TK', topic, tkLine, 'dialogue', `dlgs "${d.t}" строка ${li + 1}: отсутствует en или ru`, JSON.stringify(row));
          return;
        }
        checkEn(row[1], `кириллица в диалоге "${d.t}"`);
      });
    });
  }
}

/* ---------- Печать отчёта ---------- */

function printReport(filterLevel) {
  // OTHER — главная, книга, «О приложении», код вне SP_SCENES и TK_DATA
  const levelOrder = ['A1', 'A2', 'B1', 'B2', 'TEST', 'WORLD', 'SP', 'TK', 'OTHER'];
  const byLevel = new Map();
  for (const v of violations) {
    if (!byLevel.has(v.level)) byLevel.set(v.level, []);
    byLevel.get(v.level).push(v);
  }

  console.log(`Сверка с каноном (${filterLevel ? `уровень: ${filterLevel}` : 'весь курс'})`);
  console.log('='.repeat(64));

  if (violations.length === 0) {
    console.log('\nНарушений не найдено.');
  } else {
    for (const lvl of levelOrder) {
      const items = byLevel.get(lvl);
      if (!items || !items.length) continue;
      console.log(`\n[${lvl}] Нарушений: ${items.length}`);
      // Группировка по topic
      const byTopic = new Map();
      for (const it of items) {
        if (!byTopic.has(it.topic)) byTopic.set(it.topic, []);
        byTopic.get(it.topic).push(it);
      }
      for (const [topic, list] of byTopic) {
        console.log(`  • ${topic} (${list.length}):`);
        for (const it of list) {
          console.log(`      L${it.line} [${it.kind}] ${it.message} — "${it.text}"`);
        }
      }
    }
  }

  // Отдельный блок: Проверить (незнакомые имена)
  console.log('\n' + '-'.repeat(64));
  console.log(`Проверить (незнакомые имена): ${unknownNames.length} вхождений`);
  if (unknownNames.length > 0) {
    const grouped = new Map();
    for (const u of unknownNames) {
      if (!grouped.has(u.name)) grouped.set(u.name, []);
      grouped.get(u.name).push(u);
    }
    const sorted = [...grouped.entries()].sort((a, b) => b[1].length - a[1].length || a[0].localeCompare(b[0]));
    for (const [name, refs] of sorted) {
      const locs = refs.slice(0, 5).map((r) => `${r.level}/${r.topic}:L${r.line}`).join(', ');
      const more = refs.length > 5 ? ` (+${refs.length - 5})` : '';
      console.log(`  ? ${name} (${refs.length}): ${locs}${more}`);
    }
  }

  // Сводка по уровням и типам
  console.log('\n' + '='.repeat(64));
  console.log('Сводка нарушений по уровням:');
  const countsByKind = { forbidden: 0, name: 0, token: 0, cyrillic: 0, age: 0, dialogue: 0, parse: 0 };
  for (const lvl of levelOrder) {
    const items = byLevel.get(lvl) || [];
    if (!filterLevel || filterLevel === lvl) {
      const perKind = {};
      for (const it of items) {
        perKind[it.kind] = (perKind[it.kind] || 0) + 1;
        countsByKind[it.kind] = (countsByKind[it.kind] || 0) + 1;
      }
      const detail = Object.entries(perKind).map(([k, v]) => `${k}=${v}`).join(', ');
      console.log(`  ${lvl.padEnd(6)}: ${String(items.length).padStart(3)}${detail ? ` (${detail})` : ''}`);
    }
  }
  console.log(`Всего нарушений: ${violations.length} (forbidden=${countsByKind.forbidden}, cyrillic=${countsByKind.cyrillic}, age=${countsByKind.age}, dialogue=${countsByKind.dialogue}, name=${countsByKind.name}, token=${countsByKind.token}, parse=${countsByKind.parse})`);
  console.log(`На проверку (незнакомые имена, warning-only): ${unknownNames.length}`);
}

/* ---------- Точка входа ---------- */

function main() {
  const { level } = parseArgs(process.argv.slice(2));
  const html = fs.readFileSync(HTML_PATH, 'utf8').replace(/\r\n/g, '\n');
  const lineOf = buildLineIndex(html);

  const screens = parseHtmlScreens(html, lineOf);
  for (const scr of screens) {
    if (!level || scr.level === level) {
      checkHtmlScreen(scr, lineOf);
    }
  }

  if (!level || level === 'SP') {
    checkSpScenes(html, lineOf);
  }
  if (!level || level === 'TK') {
    checkTkData(html, lineOf);
  }

  // Диапазоны данных в скриптах, чтобы --level относил находки к SP и TK
  const range = (marker, endMarker, lvl) => {
    const a = html.indexOf(marker);
    const b = a === -1 ? -1 : html.indexOf(endMarker, a);
    return b === -1 ? [] : [{ pos: a, end: b, level: lvl, topic: lvl.toLowerCase() }];
  };
  const ranges = [
    ...screens,
    ...range('var SP_SCENES = [', '\n  ];', 'SP'),
    ...range('var TK_DATA = [', '\n', 'TK'),
  ];
  checkNameTokens(html, lineOf, (offset) => {
    const r = ranges.find((x) => offset >= x.pos && offset < x.end) || { level: 'OTHER', topic: 'вне тем' };
    return !level || r.level === level ? r : null;
  });

  printReport(level);
  process.exit(violations.length > 0 ? 1 : 0);
}

main();
