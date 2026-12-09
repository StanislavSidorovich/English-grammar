# Сюжетные названия частей «Читать историю» · глава A1

Черновик от 08.12.2026. Источники: `design/world-mom/a1-texts.md` и
`design/world-mom/plan.md` (travel), `design/world/plan.md` и блоки
`reading-block[data-world="karolina"]` тем A1 в `index.html` (karolina).
Каждое название отражает Текст 1 и диалог части и не раскрывает следующую.
Имена — только токены: в ru-столбце с падежом (`{{hero.и}}`), в en без него.

**Встраивание.** Сейчас название части задаёт `storyPart(id)` в `index.html`
(блок «Читать историю», ~L9787): из `.text-label` диалога берётся всё после
«Диалог —», иначе `rowInfo(id).title`; главы собирает `buildStory()`
(~L9814), имя главы — `W.story.titles[lvl.id]` из `WORLDS` (~L8127, ~L8138).
Названия с токенами пропустить через `heroText()` (~L8281), как тексты.

## Части главы A1

| мир | тема | часть | ru | en |
|---|---|---|---|---|
| travel | `a1-tobe` · to be | 1 | Секрет седьмого этажа | The seventh-floor secret |
| travel | `a1-havegot` · have got | 2 | План и Мистер Грин | A plan and Mister Green |
| travel | `a1-articles` · articles | 3 | Конверт от Айгуль | An envelope from Aigul |
| travel | `a1-plurals` · plural nouns | 4 | Комната для гостьи | A room for a guest |
| travel | `a1-pronouns` · pronouns | 5 | Ей ни слова! | Not a word to her! |
| travel | `a1-demonstratives` · this / that | 6 | Первое утро внучки | Granddaughter's first morning |
| travel | `a1-thereis` · there is / are | 7 | Вена, седьмой ряд | Vienna, row seven |
| travel | `a1-prepositions` · prepositions | 8 | Где же билеты? | Where are the tickets? |
| travel | `a1-questionwords` · question words | 9 | Сто вопросов в такси | A hundred questions in a taxi |
| travel | `a1-imperatives` · imperatives | 10 | Ищите вторую скрипку | Look for the second violin |
| travel | `a1-can` · can | 11 | Тот самый вопрос | The big question |
| travel | `a1-someany` · some / any | 12 | Ответ среди ночи | An answer at midnight |
| travel | `a1-pastbe` · was / were | 13 | Новая книга на столе | A new book on the table |
| karolina | `a1-tobe` · to be | 1 | Знакомьтесь: {{hero.и}} | Meet {{hero}} |
| karolina | `a1-havegot` · have got | 2 | Таблетка перед встречей | A pill before the meeting |
| karolina | `a1-articles` · articles | 3 | Доктор и новое лекарство | A doctor and a new medicine |
| karolina | `a1-plurals` · plural nouns | 4 | Обувь у порога | Shoes by the door |
| karolina | `a1-pronouns` · pronouns | 5 | Чей это ноутбук? | Whose laptop is it? |
| karolina | `a1-demonstratives` · this / that | 6 | Порядок на столе | A tidy desk |
| karolina | `a1-thereis` · there is / are | 7 | Через месяц — конференция | A conference next month |
| karolina | `a1-prepositions` · prepositions | 8 | Где мои ключи? | Where are my keys? |
| karolina | `a1-questionwords` · question words | 9 | Куда собралась? | Where are you going? |
| karolina | `a1-imperatives` · imperatives | 10 | Инструкции перед выходом | Instructions before leaving |
| karolina | `a1-can` · can | 11 | Кто что умеет | Who can do what |
| karolina | `a1-someany` · some / any | 12 | Ни минуты свободной | Not a minute to spare |
| karolina | `a1-pastbe` · was / were | 13 | Снова все вместе | Together again |

## Части главы A2

Черновик от 09.12.2026 по `design/world-mom/a2-texts.md`. Пока только мир
travel. id тем A2 — значения `data-tense` в `index.html`.

| мир | тема | часть | ru | en |
|---|---|---|---|---|
| travel | `past-simple` · Past Simple | 1 | Гость под Новый год | A New Year's guest |
| travel | `past-continuous` · Past Continuous | 2 | Кто знал про сюрприз? | Who knew about the surprise? |
| travel | `present-simple` · Present Simple | 3 | Неделя в тапочках | A week in slippers |
| travel | `present-continuous` · Present Continuous | 4 | Только не улыбайся! | Please don't smile! |
| travel | `future-simple` · Future Simple | 5 | Карта на холодильнике | The map on the fridge |
| travel | `future-continuous` · Future Continuous | 6 | В это время в июле | This time in July |

## Главы A1–B2

Русские названия глав уже задают каноны (`design/world/plan.md` §2,
`design/world-mom/plan.md` «Арки»), и на экране они те же
(`WORLDS.*.story.titles`). Новых не нужно; ниже только английские варианты.

| мир | глава | ru (канон = экран) | en |
|---|---|---|---|
| karolina | A1 | Кто я | Who I am |
| karolina | A2 | Конференция и дом | The conference and home |
| karolina | B1 | Чего я хочу | What I want |
| karolina | B2 | Решение | The decision |
| travel | A1 | Два билета | Two tickets |
| travel | A2 | Звонок в дверь | The doorbell rings |
| travel | B1 | Письмо из Лиссабона | A letter from Lisbon |
| travel | B2 | Четыре страны, два чемодана | Four countries, two suitcases |
