# Карточки Gemini · мир мамы · A1: новые листы, места, 13 сцен

Черновик от 07.12.2026. Источники: канон `design/world-mom/plan.md` (§1, §3 A1,
§4 A1), тексты `design/world-mom/a1-texts.md`, листы семьи
`gemini-cards-mom.md` (приняты). Формат сцен — как у мира Karolina
(`gemini-cards.md`, S1–S18): 4:3, сезон в шапке, вложения по порядку,
образец стиля последним. Настоящих имён нет: семья — ролями, в `alt` —
токены (`{{hero}}`, `{{gdau}}`, `{{son1}}`, `{{dau}}`, `{{gson}}`).

## Как пользоваться

1. **Новый чат Gemini на каждую карточку.**
2. **Приложи файлы строго по порядку из строки «Приложить».** Образец стиля
   `design/illustrations/out/old/cast-karolina-v1.jpg` — всегда **последним**
   (в промпте уже сказано «take only the drawing style»).
3. **Скопируй блок целиком** и отправь.
4. **Результат** сохрани под именем из строки «Файл»: новые листы и места —
   в папку листов семьи (вне git, `images/…/out/`, путь — в `photo-map.md`),
   сцены — в `design/illustrations/out/`; старую версию — в `archive/` рядом.
   Все листы, и семьи, и новые, ниже названы просто именами файлов из этой
   папки.
5. Что-то не так — фразы-поправки в конце файла, в том же чате.

**Листы семьи (приняты, вне git, папка листов семьи `images/…/out/`, путь — в `photo-map.md`):**
`mom.jpeg` (героиня: лицо и фигура; волосы на листе **средне-каштановые** —
это канон рисунков, не «почти чёрные» из старой карточки), `wardrobe.jfif`
(5 образов: 1 дизайн-работа, 2 зима, 3 поездка, 4 концерт, 5 летнее платье),
`elder son.jpeg`, `younger son.jpeg`, `daughter.jpeg`, `granddaughter.jpeg`,
`grandson.jpeg`, `whole family.jfif`.

**Одежда в сценах A1 (осень):**

| Кто     | Образ                                                                                                                                                                                                              | Где                                  |
| ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------ |
| героиня | **образ 1** «дизайн-работа»: джинсы, белая футболка, длинный шалфейный кардиган, белые кеды                                                                                                                        | сентябрь–октябрь, дом, Айгуль, рынок |
| героиня | **образ 3** «поездка» без чемодана: тёмные джинсы, небесно-голубая футболка, лавандовый тренч, очки на голове                                                                                                      | Зелёный базар                        |
| героиня | **образ 4** «концерт»: малиновое платье миди с длинным рукавом, лёгкая шаль, низкий каблук; на улице сверху **лавандовый тренч** из образа 3                                                                       | день концерта (сцены 8–13)           |
| внучка  | с её листа: светлая футболка, джинсы, бирюзовая куртка, кроссовки                                                                                                                                                  | до концерта                          |
| внучка  | **платье от внучки Веры** [предл.]: сливово-фиолетовое бархатное платье с длинным рукавом и маленьким круглым белым воротничком, белые колготки, чёрные лакированные туфли без каблука; сверху её бирюзовая куртка | день концерта                        |

---

## Порядок генерации и зависимости

Сначала новые листы и места (их результат прикладывается к сценам), потом
сцены. Внутри групп порядок свободный.

| # | Карточка | Файл | Приложить (зависит от) | Нужна для сцен |
|---|---|---|---|---|
| C1 | Вера, соседка | `cast-mom-vera.png` | образец стиля | 4 |
| C2 | Айгуль, клиентка | `cast-mom-aigul.png` | образец стиля | 3 |
| C3 | Hannah, соседка по площадке | `cast-mom-hannah.png` | образец стиля | 1 |
| C4 | Stefan, скрипач из Вены | `cast-mom-stefan.png` | образец стиля | 10, 13 |
| C5 | Машина героини | `car-mom.png` | образец стиля | 4 |
| P1 | Квартира героини, 7-й этаж | `place-mom-flat.png` | образец стиля | 1, 2, 5, 7, 8, 12 |
| P2 | Дворец Республики: снаружи, фойе, зал | `place-mom-palace.png` | образец стиля | 9, 10, 11, 13 |
| P3 | Кухня-объект Айгуль | `place-mom-aigul-kitchen.png` | образец стиля | 3 (дальше A2 past continuous, Speaking client) |
| P4 | Ярмарка выходного дня | `place-mom-fair.png` | образец стиля | **в A1 сцен нет** (в текстах A1 только упомянута; сцена темы 4 — строительный рынок). Делать к A2 / Speaking weekend |
| — | Аэропорт | — | — | в A1 в кадре нет, не делаем |
| 1–13 | Сцены A1 | `mom-a1-<тема>.png` | `mom.jpeg`, `wardrobe.jfif`, листы людей, лист места, образец стиля | — |

| Сцена | Тема | Файл | Приложить, кроме `mom.jpeg` + `wardrobe.jfif` и образца стиля |
|---|---|---|---|
| 1 | to be | `mom-a1-tobe.png` | C3, P1 |
| 2 | have got | `mom-a1-havegot.png` | `granddaughter.jpeg`, P1 |
| 3 | articles | `mom-a1-articles.png` | C2, P3 |
| 4 | plurals | `mom-a1-plurals.png` | C1, C5 |
| 5 | pronouns | `mom-a1-pronouns.png` | `whole family.jfif`, P1 |
| 6 | demonstratives | `mom-a1-demonstratives.png` | `granddaughter.jpeg` |
| 7 | there is / are | `mom-a1-thereis.png` | `granddaughter.jpeg`, P1 |
| 8 | prepositions | `mom-a1-prepositions.png` | `granddaughter.jpeg`, P1 |
| 9 | question words | `mom-a1-questionwords.png` | `granddaughter.jpeg`, `elder son.jpeg`, P2 |
| 10 | imperatives | `mom-a1-imperatives.png` | `granddaughter.jpeg`, C4, P2 |
| 11 | can | `mom-a1-can.png` | `granddaughter.jpeg`, P2 |
| 12 | some / any | `mom-a1-someany.png` | `granddaughter.jpeg`, P1 |
| 13 | past of be | `mom-a1-pastbe.png` | `granddaughter.jpeg`, C4, P2 |

### Кто что делает (07.12)

**Antigravity, пачка 1** (`antigravity/mom-a1-batch-1/prompt.md`): C1–C5,
P1, P2 — **готовы и приняты** (07.12), лежат в папке листов семьи.

**Gemini, по одной** — очередь:

| Очередь | Карточка | Когда можно |
|---|---|---|
| 1 | P3 кухня Айгуль | сразу |
| 2 | сцена 6 · demonstratives, Зелёный базар | сразу |
| 3 | сцены 2, 5, 7, 8, 12 — дом | сразу |
| 4 | сцена 1 · to be, лифт с Hannah | сразу |
| 5 | сцена 4 · plurals, рынок с Верой | сразу |
| 6 | сцены 9, 11 — такси, антракт | сразу |
| 7 | сцены 10, 13 — скрипач, концерт | сразу |
| 8 | сцена 3 · articles, конверт у Айгуль | после P3 |
| потом | P4 ярмарка | к A2, не к A1 |

Сцены можно отдать и второй пачкой в Antigravity (скажи — соберу задание).

**Решено хозяином (07.12):**

- **Машина героини** — новый среднеразмерный кроссовер цвета «мокрый
  асфальт» (тёмно-серый металлик), силуэт — как у кроссовера, на который она,
  скорее всего, пересядет. Марку и значки не рисуем. Запас, если пересадка
  не случится: старый чёрный внедорожник середины 2000-х — тогда переделать
  только C5.
- **Платье внучки** на концерт (от внучки Веры) — сливовое бархатное с белым
  воротничком: принято.
- **Ярмарка** — фрукты и овощи с прилавков; лист P4 так и описан.
- Где Вера в A1 за рулём, а где героиня: в тексте темы 4 на строительный
  рынок едут **на машине героини**, на ярмарку — на машине Веры. Машина
  Веры в A1 в кадр не попадает, листа для неё нет.

---

# Новые листы героев

Стиль листов — тот же, что в `gemini-cards-mom.md`.

## C1. CAST-VERA — соседка Вера

- **Файл:** `cast-mom-vera.png`, 3:2.
- **Приложить:** только образец стиля `out/old/cast-karolina-v1.jpg`.

```
STYLE: warm flat illustration with subtle grain texture, soft shapes, clean dark-navy outlines (#1C2430), gentle shading, mid-century storybook feel; calm and friendly, not cartoonish, not anime, not photorealistic, not 3D. Palette: warm off-white background (#F7F4EE), lavender violet (#7C6FE0), sage green (#2E9E6B), raspberry (#C2447E), warm amber (#DC9A2E), teal (#2F9C93), soft sky blue; no neon colours, no pure black backgrounds. Natural adult proportions, realistic body types, expressive but simple faces. NO text of any kind: no letters, words, numbers, logos, brand marks or signs; clothes have no printed pictures, slogans or logos.

Character reference sheet, aspect ratio 3:2 landscape. The attached image is a style reference only: take only the drawing style from it, not the face, not the age, not the clothes; the woman on it is NOT this character.

VERA — a neighbour and old friend of the heroine, about 66: an energetic, sporty older woman from Almaty, quick and cheerful, always on the move, with a dry sense of humour. She must look active and modern, not frail and not a fairy-tale granny.
- Face: round with a firm chin, rosy cheeks, light blue-grey eyes with smile lines, light eyebrows, a small straight nose, a wide confident grin; fair skin with fine wrinkles.
- Hair: short silver-white hair in a neat modern crop, a little volume on top.
- Glasses: thin gold-rimmed reading glasses, often pushed up on her head.
- Body: slim and wiry, a little shorter than an average woman, very straight posture, brisk movements.

On a plain warm off-white background with a soft floor shadow, no scenery, no names, no labels. The same woman, from left to right:
1. FULL BODY, front view, ERRANDS: a quilted olive-green vest over a striped long-sleeve top, straight blue jeans, white sneakers, a canvas shopping bag on her shoulder, car keys in her hand.
2. FULL BODY, three-quarter view, AUTUMN OUT: a mustard-yellow wool coat, a teal knit beret, dark trousers, low ankle boots, a small leather handbag.
3. FULL BODY, side view, AT HOME: a soft grey cardigan, a sage-green long skirt, slippers, holding a small watering can.
In the top-right corner: a large head-and-shoulders portrait, three-quarter view, laughing.
```

---

## C2. CAST-AIGUL — подруга со школы и клиентка Айгуль

- **Файл:** `cast-mom-aigul.png`, 3:2.
- **Приложить:** только образец стиля.

```
STYLE: warm flat illustration with subtle grain texture, soft shapes, clean dark-navy outlines (#1C2430), gentle shading, mid-century storybook feel; calm and friendly, not cartoonish, not anime, not photorealistic, not 3D. Palette: warm off-white background (#F7F4EE), lavender violet (#7C6FE0), sage green (#2E9E6B), raspberry (#C2447E), warm amber (#DC9A2E), teal (#2F9C93), soft sky blue; no neon colours, no pure black backgrounds. Natural adult proportions, realistic body types, expressive but simple faces. NO text of any kind: no letters, words, numbers, logos, brand marks or signs; clothes have no printed pictures, slogans or logos.

Character reference sheet, aspect ratio 3:2 landscape. The attached image is a style reference only: take only the drawing style from it, not the face, not the age, not the clothes; the woman on it is NOT this character.

AIGUL — a Kazakh woman in her late fifties from Almaty, the heroine's friend from school and her client: elegant, warm, emotional, quick to laugh and to clap her hands.
- Face: soft oval face with full cheeks, dark almond-shaped eyes, neat dark eyebrows, a warm wide smile, light-tan skin, fine lines around the eyes.
- Hair: black hair with a few silver streaks, pulled back into a smooth low bun.
- Small gold earrings, a thin gold bracelet.
- Body: medium, slightly rounded build, a little shorter than an average woman.

On a plain warm off-white background with a soft floor shadow, no scenery, no names, no labels. The same woman, from left to right:
1. FULL BODY, front view, AT HOME: a cream silk blouse, wide dark-green trousers, soft flat shoes, hands clasped in delight.
2. FULL BODY, three-quarter view, OUT IN AUTUMN: a camel wool coat, a silk scarf with an abstract amber-and-teal pattern, dark trousers, ankle boots, a structured handbag.
3. FULL BODY, side view: a soft burgundy knit dress, flat shoes, holding a plain white envelope.
In the top-right corner: a large head-and-shoulders portrait, three-quarter view, a happy smile.
```

---

## C3. CAST-HANNAH — новая соседка по площадке

- **Файл:** `cast-mom-hannah.png`, 3:2.
- **Приложить:** только образец стиля.

```
STYLE: warm flat illustration with subtle grain texture, soft shapes, clean dark-navy outlines (#1C2430), gentle shading, mid-century storybook feel; calm and friendly, not cartoonish, not anime, not photorealistic, not 3D. Palette: warm off-white background (#F7F4EE), lavender violet (#7C6FE0), sage green (#2E9E6B), raspberry (#C2447E), warm amber (#DC9A2E), teal (#2F9C93), soft sky blue; no neon colours, no pure black backgrounds. Natural adult proportions, realistic body types, expressive but simple faces. NO text of any kind: no letters, words, numbers, logos, brand marks or signs; clothes have no printed pictures, slogans or logos.

Character reference sheet, aspect ratio 3:2 landscape. The attached image is a style reference only: take only the drawing style from it, not the face, not the hair, not the clothes; the woman on it is NOT this character.

HANNAH — a young woman of about 33 from Ireland who teaches English to children in Almaty: friendly, open, talkative, a little clumsy.
- Face: long oval face, light freckles across the nose and cheeks, green-grey eyes, straight light-brown eyebrows, a big open smile; fair skin.
- Hair: shoulder-length wavy dark-auburn hair, often in a loose messy bun with strands falling out.
- Round tortoiseshell glasses.
- Body: tall and slim.

On a plain warm off-white background with a soft floor shadow, no scenery, no names, no labels. The same woman, from left to right:
1. FULL BODY, front view, MOVING DAY: a navy-and-white striped top, denim dungarees, sneakers, hair in a messy bun, carrying two stacked cardboard boxes (plain, no writing).
2. FULL BODY, three-quarter view: a mustard raincoat, jeans, ankle boots, a canvas tote bag full of books.
3. FULL BODY, side view: a dark-green sweater, a long brown corduroy skirt, boots.
In the top-right corner: a large head-and-shoulders portrait, three-quarter view, a big smile.
```

---

## C4. CAST-STEFAN — скрипач из Вены

- **Файл:** `cast-mom-stefan.png`, 3:2.
- **Приложить:** только образец стиля.

```
STYLE: warm flat illustration with subtle grain texture, soft shapes, clean dark-navy outlines (#1C2430), gentle shading, mid-century storybook feel; calm and friendly, not cartoonish, not anime, not photorealistic, not 3D. Palette: warm off-white background (#F7F4EE), lavender violet (#7C6FE0), sage green (#2E9E6B), raspberry (#C2447E), warm amber (#DC9A2E), teal (#2F9C93), soft sky blue; no neon colours, no pure black backgrounds. Natural adult proportions, realistic body types, expressive but simple faces. NO text of any kind: no letters, words, numbers, logos, brand marks or signs; clothes have no printed pictures, slogans or logos.

Character reference sheet, aspect ratio 3:2 landscape. The attached image is a style reference only: take only the drawing style from it, not the face, not the gender, not the clothes.

STEFAN — a violinist from an orchestra in Vienna, about 40: kind, polite, a little absent-minded, with a shy warm smile.
- Face: narrow face, light-blue eyes, straight light-brown eyebrows, a neat short beard, a long straight nose; fair skin.
- Hair: light-brown wavy hair, a bit long, swept back behind the ears.
- Body: tall and slim, slightly stooped like a musician.

On a plain warm off-white background with a soft floor shadow, no scenery, no names, no labels. The same man, from left to right:
1. FULL BODY, front view, BEFORE THE CONCERT: a black concert suit, white shirt, black bow tie, black shoes; a dark navy coat open over the suit; a black violin case in one hand, a phone in the other, a lost, searching look.
2. FULL BODY, three-quarter view, ON STAGE: the same black suit without the coat, sitting on a plain chair and playing the violin.
3. FULL BODY, side view: standing, waving with his violin bow and smiling.
In the top-right corner: a large head-and-shoulders portrait, three-quarter view, a shy smile.
```

---

## C5. CAR-MOM — машина героини: кроссовер «мокрый асфальт»

- **Файл:** `car-mom.png`, 3:2.
- **Приложить:** только образец стиля.

```
STYLE: warm flat illustration with subtle grain texture, soft shapes, clean dark-navy outlines (#1C2430), gentle shading, mid-century storybook feel; calm and friendly, not cartoonish, not anime, not photorealistic, not 3D. Palette: warm off-white background (#F7F4EE), lavender violet (#7C6FE0), sage green (#2E9E6B), raspberry (#C2447E), warm amber (#DC9A2E), teal (#2F9C93), soft sky blue; no neon colours, no pure black backgrounds. NO text of any kind: no letters, words, numbers, logos, brand marks, emblems or badges; no licence plates.

Vehicle reference sheet, aspect ratio 3:2 landscape. The attached image is a style reference only: take only the drawing style from it; there are no people on this sheet.

THE HEROINE'S CAR — a new mid-size five-door crossover SUV with a sporty, sharp-edged modern shape: a large dark grille, slim LED headlights, a sloping roofline, a slightly raised body, black roof rails, large two-tone alloy wheels, tinted rear windows. Paint: dark grey metallic, the colour of wet asphalt, with a soft sheen. No brand, no emblems, no badges, no licence plates (the plate places are simply empty and smooth).

On a plain warm off-white background with soft floor shadows, no scenery, no names, no labels. The same car, four views:
1. Front three-quarter view.
2. Side view.
3. Rear three-quarter view with the boot open and empty.
4. Small inset: the interior seen from the back seat — two front seats, a dashboard with a blank dark screen, a small potted succulent clipped near the air vent.
```

---

# Места

## P1. PLACE-FLAT — квартира героини на 7-м этаже

- **Файл:** `place-mom-flat.png`, 3:2.
- **Приложить:** только образец стиля.
- Планировка ниже — **канон рисунков**: тот же блок «FLAT LAYOUT» вставлен в
  каждую сцену дома (1, 2, 5, 7, 8, 12).

```
STYLE: warm flat illustration with subtle grain texture, soft shapes, clean dark-navy outlines (#1C2430), gentle shading, mid-century storybook feel; calm and friendly, not cartoonish, not anime, not photorealistic, not 3D. Palette: warm off-white (#F7F4EE), lavender violet (#7C6FE0), sage green (#2E9E6B), raspberry (#C2447E), warm amber (#DC9A2E), teal (#2F9C93), soft sky blue; no neon colours, no pure black backgrounds. NO text of any kind: no letters, words, numbers, logos, signs, book titles, clock digits or pictures with writing. Opaque background.

Location reference sheet, aspect ratio 3:2 landscape, four panels in a 2×2 grid with thin white gaps, no people, no labels. The attached image is a style reference only: take only the drawing style and palette from it, not the content.

FLAT LAYOUT (fixed): a flat on the 7th floor of a mid-rise building in central Almaty, renovated by its owner, an interior designer: warm white walls, light oak floor, sage-green and lavender textiles, many green plants, a small potted cactus on the windowsill. The front door opens into a short hallway (a round mirror, coat hooks, a low bench, a shoe rack). From the hallway: on the RIGHT a door to a small study with one window; straight AHEAD the open-plan living room with kitchen. In the living room the FAR wall is one big window with a balcony door facing the mountains: the snowy peaks of the Trans-Ili Alatau rise above the city roofs and yellow autumn poplars. Along the LEFT wall a compact kitchen (light wood fronts, white worktop, a lavender kettle); by the window a round wooden table with four chairs; on the RIGHT a warm amber-orange sofa with cushions, a low bookcase and a floor lamp. Outside the front door: a light landing with the lift doors next to the stairs, a window to the mountains, and one more flat door opposite.

Panels:
1. TOP LEFT — the living room seen from the hallway: the big window with the mountains, the round table, the kitchen on the left, the amber sofa on the right. Autumn afternoon light.
2. TOP RIGHT — the kitchen corner and the round table by the window, seen from the sofa.
3. BOTTOM LEFT — the small study: a desk with fabric samples and a rolled floor plan, a narrow daybed with a sage blanket, empty wall shelves, one window with the mountains.
4. BOTTOM RIGHT — the landing outside the front door: the lift doors next to the stairs, the heroine's door and the neighbour's door opposite, a window with the mountains.
```

---

## P2. PLACE-PALACE — Дворец Республики: снаружи, фойе, зал

- **Файл:** `place-mom-palace.png`, 3:2.
- **Приложить:** только образец стиля.
- Узнаваемость — только общим обликом (низкое широкое здание 70-х, тяжёлая
  нависающая крыша с орнаментом по краю, стеклянные стены за тонкими
  колоннами, площадь перед ним, горы позади). Никаких надписей и названий.

```
STYLE: warm flat illustration with subtle grain texture, soft shapes, clean dark-navy outlines (#1C2430), gentle shading, mid-century storybook feel; calm and friendly, not cartoonish, not anime, not photorealistic, not 3D. Palette: warm off-white (#F7F4EE), lavender violet (#7C6FE0), sage green (#2E9E6B), raspberry (#C2447E), warm amber (#DC9A2E), teal (#2F9C93), soft sky blue; no neon colours, no pure black backgrounds. NO text of any kind: no letters, words, numbers, logos, signs, posters with writing, seat numbers or clock digits; posters may exist only as blank coloured shapes. Opaque background.

Location reference sheet, aspect ratio 3:2 landscape, three panels side by side with thin white gaps, no people, no labels. The attached image is a style reference only: take only the drawing style and palette from it, not the content.

THE PALACE OF THE REPUBLIC in Almaty, recognisable by its overall shape only, with no lettering anywhere: a long, low, wide modernist concert hall from the 1970s; a heavy flat roof slab that overhangs on all sides, its thick edge decorated with a band of geometric Kazakh ornament; tall glass walls behind a row of slender square pillars; a broad open square with wide shallow steps and a few lamp posts in front; the snowy Trans-Ili Alatau rise directly behind it.

Panels:
1. LEFT — the building from the square on a November evening: deep blue sky, the glass walls glowing warm amber from inside, bare autumn trees, the mountains dark with white peaks; on one side of the building a plain small side door with a lamp above it (the artists' door).
2. CENTRE — the foyer: tall glass walls with the evening city and mountains outside, a polished stone floor, warm pendant lights, a small café counter with plain cups, wide doors into the hall.
3. RIGHT — the main hall seen from about the seventh row: rows of dark-red seats rising gently, warm wooden wall panels, a large wide stage with the orchestra's empty chairs and music stands, soft warm light.
```

---

## P3. PLACE-AIGUL-KITCHEN — кухня-объект Айгуль

- **Файл:** `place-mom-aigul-kitchen.png`, 3:2.
- **Приложить:** только образец стиля.

```
STYLE: warm flat illustration with subtle grain texture, soft shapes, clean dark-navy outlines (#1C2430), gentle shading, mid-century storybook feel; calm and friendly, not cartoonish, not anime, not photorealistic, not 3D. Palette: warm off-white (#F7F4EE), lavender violet (#7C6FE0), sage green (#2E9E6B), raspberry (#C2447E), warm amber (#DC9A2E), teal (#2F9C93), soft sky blue; no neon colours, no pure black backgrounds. NO text of any kind: no letters, words, numbers, logos, signs, magazine titles or clock digits. Opaque background.

Location reference sheet, aspect ratio 3:2 landscape, two panels (a large one on the left, a smaller one on the right) with a thin white gap, no people, no labels. The attached image is a style reference only: take only the drawing style and palette from it, not the content.

AIGUL'S FLAT: a small old flat in the centre of Almaty, in a three-storey building from the 1950s: high ceilings with a simple plaster cornice, herringbone parquet, two very tall windows with deep white sills; outside — yellow plane trees, old low buildings and the snowy mountains. Just renovated by an interior designer: a NEW WHITE KITCHEN along one wall (smooth white fronts, a light stone worktop, two brass pendant lamps, open oak shelves with a few white plates and a plant); by the windows an OLD SOFA WITH A NEW LIFE — a curved vintage sofa with wooden legs, reupholstered in green velvet, with two cream cushions; a small round table with two chairs.

Panels:
1. LEFT, large — the whole room from the door: the white kitchen on the left, the tall windows ahead, the green sofa under them, soft September daylight.
2. RIGHT, small — close-up of the green velvet sofa by the window with the mountains outside.
```

---

## P4. PLACE-FAIR — ярмарка выходного дня (не для A1)

- **Файл:** `place-mom-fair.png`, 3:2.
- **Приложить:** только образец стиля.
- **Когда:** к A2 / Speaking weekend (Вера + героиня по субботам). В A1
  ярмарка только упомянута, сцены нет.

```
STYLE: warm flat illustration with subtle grain texture, soft shapes, clean dark-navy outlines (#1C2430), gentle shading, mid-century storybook feel; calm and friendly, not cartoonish, not anime, not photorealistic, not 3D. Palette: warm off-white (#F7F4EE), lavender violet (#7C6FE0), sage green (#2E9E6B), raspberry (#C2447E), warm amber (#DC9A2E), teal (#2F9C93), soft sky blue; no neon colours, no pure black backgrounds. NO text of any kind: no letters, words, numbers, logos, signs, price tags, labels on jars or licence plates. Opaque background.

Location reference sheet, aspect ratio 3:2 landscape, one wide view, no main characters, only a few small distant strangers. The attached image is a style reference only: take only the drawing style and palette from it, not the content.

A WEEKEND FOOD FAIR in Almaty on a sunny Saturday morning in autumn: an open-air market on a big paved square; two long rows of simple stalls under striped awnings in sage, amber and raspberry (blank, no writing); crates of red and yellow apples, sacks of potatoes, onions, pumpkins, carrots, cabbages and beetroot in boxes, piles of tomatoes, cucumbers and peppers, bunches of greens, pears, grapes and persimmons, jars of honey without labels; farmers' small trucks parked behind the stalls with their backs open; yellow poplars around the square and the snowy mountains behind.
```

---

# Сцены A1 (13 тем)

Общее для всех сцен: формат **4:3**, сезон — **осень** (сентябрь → ноябрь),
вложения — `mom.jpeg`, `wardrobe.jfif`, потом остальные листы, потом лист
места, **последним** — образец стиля. Люди не с листов (продавец, таксист,
оркестр, публика) описаны в промпте словами и остаются чужими.

## 1. SCENE-TOBE — в лифте: новая соседка Hannah

- **Тема:** A1 · to be (`a1-tobe`), Текст 3 «в лифте, новая соседка»: «Are you new here?» — «Yes, I am. I'm Hannah.»
- **Момент:** двери лифта открываются на 7-м этаже — героиня с яблоками сталкивается с новой соседкой, у которой в руках коробки переезда.
- **Сезон:** начало осени (сентябрь).
- **Файл:** `mom-a1-tobe.png`, 4:3.
- **Приложить (по порядку):** `mom.jpeg`, `wardrobe.jfif`, `cast-mom-hannah.png`, `place-mom-flat.png`, `out/old/cast-karolina-v1.jpg` (последний — только стиль).

```
STYLE: warm flat illustration with subtle grain texture, soft shapes, clean dark-navy outlines (#1C2430), gentle shading, mid-century storybook feel; calm and friendly, not cartoonish, not anime, not photorealistic, not 3D. Palette: warm off-white (#F7F4EE), lavender violet (#7C6FE0), sage green (#2E9E6B), raspberry (#C2447E), warm amber (#DC9A2E), teal (#2F9C93), soft sky blue; no neon colours, no pure black backgrounds. People have natural proportions, realistic body types, expressive but simple faces. Setting: central Almaty, Kazakhstan, in autumn — the snowy peaks of the Trans-Ili Alatau visible behind the city, mid-rise apartment blocks, wide avenues with poplars and plane trees. NO text of any kind: no letters, words, numbers, logos, brand marks, signs, shop names, price tags, screens with writing, licence plates, floor numbers or clock digits; signs may exist only as blank coloured shapes; clothes have no prints or logos. Opaque background.

Scene in the STYLE above, aspect ratio 4:3 landscape. Characters from the attached sheets: THE HEROINE (a woman in her late fifties with straight medium chestnut-brown hair just below the shoulders; images 1 and 2 — her face sheet and her wardrobe sheet); HANNAH (about 33, Irish, wavy dark-auburn hair, freckles, round tortoiseshell glasses; image 3). Image 4 is the place sheet of the heroine's flat and landing: keep its layout and colours. Keep every face, hair colour, age and body exactly as on the sheets. The LAST attached image is only a style reference: take only the drawing style and palette from it, not the face, not the layout, not the content; the woman on it is NOT in this scene. Only these characters appear.

FLAT LAYOUT (fixed): a flat on the 7th floor of a mid-rise building in central Almaty, renovated by its owner, an interior designer. Outside the front door: a light landing with the lift doors next to the stairs, a window to the mountains, and one more flat door opposite.

A bright September afternoon on the 7th-floor landing. CAMERA: inside the landing at eye level, facing the lift, which has just opened.

- THE HEROINE, in WARDROBE LOOK 1 (blue jeans, white T-shirt, long sage-green cardigan, white sneakers, roomy shoulder bag), steps out of the open lift with a paper bag of red apples, surprised and smiling, one eyebrow up.
- HANNAH, in her MOVING DAY outfit (striped top, denim dungarees, messy bun), stands right in front of the lift doors with two stacked plain cardboard boxes up to her chin, peeking over them with a big friendly smile; one apple has rolled out of the heroine's bag and lies between their feet.
- The neighbour's door behind Hannah is wide open, more plain boxes and a rolled rug inside. The landing window shows the city roofs, yellowing poplars and the snowy mountains.

Light, funny first-meeting mood. Aspect ratio 4:3 landscape. No text, no numbers on doors or in the lift, no logos.
```

- **alt:** `The lift opens on the seventh floor: {{hero}} with a bag of apples meets Hannah, a new neighbour hidden behind moving boxes; snowy mountains in the landing window`

---

## 2. SCENE-HAVEGOT — интервью с бабушкой: кактус по имени

- **Тема:** A1 · have got (`a1-havegot`), Текст 3 «интервью с бабушкой по видео»: «Have you got a pet?» — «No, I haven't. But I've got a cactus.»
- **Момент:** внучка берёт у бабушки «интервью» по видео, а героиня с серьёзным видом подносит к экрану свой кактус.
- **Сезон:** сентябрь.
- **Файл:** `mom-a1-havegot.png`, 4:3.
- **Приложить (по порядку):** `mom.jpeg`, `wardrobe.jfif`, `granddaughter.jpeg`, `place-mom-flat.png`, `out/old/cast-karolina-v1.jpg` (последний — только стиль).

```
STYLE: warm flat illustration with subtle grain texture, soft shapes, clean dark-navy outlines (#1C2430), gentle shading, mid-century storybook feel; calm and friendly, not cartoonish, not anime, not photorealistic, not 3D. Palette: warm off-white (#F7F4EE), lavender violet (#7C6FE0), sage green (#2E9E6B), raspberry (#C2447E), warm amber (#DC9A2E), teal (#2F9C93), soft sky blue; no neon colours, no pure black backgrounds. People have natural proportions, realistic body types, expressive but simple faces. Setting: central Almaty, Kazakhstan, in autumn — the snowy peaks of the Trans-Ili Alatau visible behind the city, mid-rise apartment blocks, wide avenues with poplars and plane trees. NO text of any kind: no letters, words, numbers, logos, brand marks, signs, shop names, price tags, screens with writing, licence plates or clock digits; signs may exist only as blank coloured shapes; clothes have no prints or logos. Opaque background.

Scene in the STYLE above, aspect ratio 4:3 landscape. Characters from the attached sheets: THE HEROINE (a woman in her late fifties with straight medium chestnut-brown hair just below the shoulders; images 1 and 2 — her face sheet and her wardrobe sheet); THE GRANDDAUGHTER (10, long dark-brown hair; image 3), who is far away and appears ONLY on the tablet screen. Image 4 is the place sheet of the heroine's flat: keep its layout, furniture and colours. Keep every face, hair colour, age and body exactly as on the sheets. The LAST attached image is only a style reference: take only the drawing style and palette from it, not the face, not the layout, not the content; the woman on it is NOT in this scene. Only these characters appear.

FLAT LAYOUT (fixed): a flat on the 7th floor in central Almaty, renovated by its owner, an interior designer: warm white walls, light oak floor, sage and lavender textiles, many plants. In the living room the FAR wall is one big window with a balcony door facing the snowy Trans-Ili Alatau above the city roofs; along the LEFT wall a compact kitchen with light wood fronts and a lavender kettle; by the window a round wooden table with four chairs; on the RIGHT a warm amber-orange sofa, a low bookcase and a floor lamp.

A September evening video call. CAMERA: at the round table by the window, from the side at eye level, so we see both the heroine and the tablet screen.

- THE HEROINE, in WARDROBE LOOK 1 without the bag (jeans, white T-shirt, long sage-green cardigan), sits at the round table and very seriously holds up a small round cactus in a terracotta pot right in front of the tablet camera, like presenting a guest; her reading glasses are pushed up on her head.
- The TABLET stands on the table on a simple stand. On its screen: THE GRANDDAUGHTER at her desk at home with an open notebook and a pencil, laughing so hard she covers her mouth, her other hand pointing at the cactus. The screen shows only the picture, no buttons, no writing.
- On the table: a cup of tea and a plate with an apple. Through the big window behind: the city in golden evening light and the mountains with snowy tops.

Funny, warm, cosy mood. Aspect ratio 4:3 landscape. No text, no writing in the notebook, no logos.
```

- **alt:** `{{hero}} solemnly holds up a small cactus to a tablet, and {{gdau}} laughs on the screen with her notebook; a big window with mountains behind`

---

## 3. SCENE-ARTICLES — кухня Айгуль готова: конверт

- **Тема:** A1 · articles (`a1-articles`), Текст 1: «Aigul is happy: "It is a kitchen from a magazine!" And she has a present for me — an envelope.»
- **Момент:** Айгуль в новой белой кухне в восторге вручает героине конверт (внутри — открытка про два билета).
- **Сезон:** сентябрь.
- **Файл:** `mom-a1-articles.png`, 4:3.
- **Приложить (по порядку):** `mom.jpeg`, `wardrobe.jfif`, `cast-mom-aigul.png`, `place-mom-aigul-kitchen.png`, `out/old/cast-karolina-v1.jpg` (последний — только стиль).

```
STYLE: warm flat illustration with subtle grain texture, soft shapes, clean dark-navy outlines (#1C2430), gentle shading, mid-century storybook feel; calm and friendly, not cartoonish, not anime, not photorealistic, not 3D. Palette: warm off-white (#F7F4EE), lavender violet (#7C6FE0), sage green (#2E9E6B), raspberry (#C2447E), warm amber (#DC9A2E), teal (#2F9C93), soft sky blue; no neon colours, no pure black backgrounds. People have natural proportions, realistic body types, expressive but simple faces. Setting: central Almaty, Kazakhstan, in autumn — the snowy peaks of the Trans-Ili Alatau visible behind the city, old low buildings, plane trees. NO text of any kind: no letters, words, numbers, logos, brand marks, signs, magazine titles, writing on the envelope or clock digits; clothes have no prints or logos. Opaque background.

Scene in the STYLE above, aspect ratio 4:3 landscape. Characters from the attached sheets: THE HEROINE (a woman in her late fifties with straight medium chestnut-brown hair just below the shoulders; images 1 and 2 — her face sheet and her wardrobe sheet); AIGUL (her friend from school, a Kazakh woman in her late fifties with black hair with silver streaks in a low bun; image 3). Image 4 is the place sheet of Aigul's flat: keep the white kitchen, the green velvet sofa, the tall windows and the colours. Keep every face, hair colour, age and body exactly as on the sheets. The LAST attached image is only a style reference: take only the drawing style and palette from it, not the face, not the layout, not the content; the woman on it is NOT in this scene. Only these characters appear.

Aigul's just-finished kitchen on a sunny September day. CAMERA: at eye level from the doorway, the white kitchen on the left, the tall windows and the green sofa at the back.

- AIGUL, in her AT HOME outfit (cream silk blouse, wide dark-green trousers), stands in the middle of the new white kitchen, beaming, and with both hands holds out a plain white envelope to the heroine.
- THE HEROINE, in WARDROBE LOOK 1 (jeans, white T-shirt, long sage-green cardigan, white sneakers, shoulder bag), holds a fan of fabric and colour samples and a rolled floor plan under one arm, and reaches for the envelope with a surprised, curious smile.
- The kitchen gleams: smooth white fronts, a light stone worktop, two brass pendant lamps, a vase of yellow chrysanthemums on the worktop. The green velvet sofa with cream cushions sits under the tall windows; outside — yellow plane trees and the mountains.

Joyful, proud, "a kitchen from a magazine" mood. Aspect ratio 4:3 landscape. No text, no writing on the envelope, no logos.
```

- **alt:** `In a new white kitchen with a green velvet sofa, Aigul happily gives {{hero}} a white envelope; tall old windows with yellow trees and mountains`

---

## 4. SCENE-PLURALS — строительный рынок: Вера бодра, ноги устали

- **Тема:** A1 · plurals (`a1-plurals`), Текст 1: «Vera and I are at the building market, in my car… My feet are tired… And Vera's feet? They aren't tired at all!»
- **Момент:** у машины героини на парковке строительного рынка: героиня без сил запихивает длинные полки в багажник, а Вера вприпрыжку несёт ещё две лампы.
- **Сезон:** октябрь.
- **Файл:** `mom-a1-plurals.png`, 4:3.
- **Приложить (по порядку):** `mom.jpeg`, `wardrobe.jfif`, `cast-mom-vera.png`, `car-mom.png`, `out/old/cast-karolina-v1.jpg` (последний — только стиль).

```
STYLE: warm flat illustration with subtle grain texture, soft shapes, clean dark-navy outlines (#1C2430), gentle shading, mid-century storybook feel; calm and friendly, not cartoonish, not anime, not photorealistic, not 3D. Palette: warm off-white (#F7F4EE), lavender violet (#7C6FE0), sage green (#2E9E6B), raspberry (#C2447E), warm amber (#DC9A2E), teal (#2F9C93), soft sky blue; no neon colours, no pure black backgrounds. People have natural proportions, realistic body types, expressive but simple faces. Setting: Almaty, Kazakhstan, in autumn — the snowy peaks of the Trans-Ili Alatau visible behind the city, poplars in yellow and orange. NO text of any kind: no letters, words, numbers, logos, brand marks, signs, shop names, price tags, writing on boxes or licence plates; signs may exist only as blank coloured shapes; clothes have no prints or logos. Opaque background.

Scene in the STYLE above, aspect ratio 4:3 landscape. Characters from the attached sheets: THE HEROINE (a woman in her late fifties with straight medium chestnut-brown hair just below the shoulders; images 1 and 2 — her face sheet and her wardrobe sheet); VERA (her neighbour, about 66, short silver-white hair, slim and sporty; image 3). Image 4 is the sheet of the heroine's car: a dark grey metallic ("wet asphalt") mid-size crossover with no badges and no licence plates — draw exactly this car. Keep every face, hair colour, age and body exactly as on the sheets. The LAST attached image is only a style reference: take only the drawing style and palette from it, not the face, not the layout, not the content; the woman on it is NOT in this scene. Only these characters appear; all other people are small strangers.

The car park of a big building market in Almaty on a sunny October afternoon. CAMERA: at eye level, a little behind and to the side of the car, so we see the open boot and both women.

- THE HEROINE's car stands with its boot wide open. THE HEROINE, in WARDROBE LOOK 1 (jeans, white T-shirt, long sage-green cardigan, white sneakers), is pushing two long flat cardboard boxes with shelves into the boot — they stick out — and at the same time stands on one foot, rubbing the other ankle, with a comic tired face and a strand of hair over her eyes. Three plain boxes are already inside.
- VERA, in her ERRANDS outfit (quilted olive-green vest, striped top, jeans, white sneakers), walks briskly towards the car with two table lamps in plain paper wrapping, one under each arm, beaming, full of energy, glasses pushed up on her head.
- Behind them: rows of market pavilions with blank coloured signboards, stacks of boards, rolls of carpet, a few small strangers with trolleys; golden poplars and the snowy mountains above everything.

Funny, lively friendship mood. Aspect ratio 4:3 landscape. No text, no signs with writing, no licence plates, no logos.
```

- **alt:** `At a building market, Vera happily carries two lamps to a dark grey car while a tired {{hero}} pushes long shelf boxes into the open boot; poplars and mountains behind`

---

## 5. SCENE-PRONOUNS — кабинет становится комнатой внучки

- **Тема:** A1 · pronouns (`a1-pronouns`), Текст 1: «This is my study. It is small, but it is mine… Next week the room is hers… three photos on them.»
- **Момент:** героиня вешает новые полки в своём кабинете и ставит три семейных фото — комната готовится стать комнатой внучки.
- **Сезон:** октябрь.
- **Файл:** `mom-a1-pronouns.png`, 4:3.
- **Приложить (по порядку):** `mom.jpeg`, `wardrobe.jfif`, `whole family.jfif`, `place-mom-flat.png`, `out/old/cast-karolina-v1.jpg` (последний — только стиль).

```
STYLE: warm flat illustration with subtle grain texture, soft shapes, clean dark-navy outlines (#1C2430), gentle shading, mid-century storybook feel; calm and friendly, not cartoonish, not anime, not photorealistic, not 3D. Palette: warm off-white (#F7F4EE), lavender violet (#7C6FE0), sage green (#2E9E6B), raspberry (#C2447E), warm amber (#DC9A2E), teal (#2F9C93), soft sky blue; no neon colours, no pure black backgrounds. People have natural proportions, realistic body types, expressive but simple faces. Setting: central Almaty, Kazakhstan, in autumn — the snowy peaks of the Trans-Ili Alatau visible behind the city, poplars in yellow and orange. NO text of any kind: no letters, words, numbers, logos, brand marks, book titles or clock digits; clothes have no prints or logos. Opaque background.

Scene in the STYLE above, aspect ratio 4:3 landscape. Characters from the attached sheets: THE HEROINE (a woman in her late fifties with straight medium chestnut-brown hair just below the shoulders; images 1 and 2 — her face sheet and her wardrobe sheet). Image 3 is the family sheet: use it ONLY for the small framed photos on the shelf (the elder son, the daughter with blue hair, the granddaughter, the baby grandson); none of them is in the room. Image 4 is the place sheet of the heroine's flat: keep the small study and the colours. Keep the heroine's face, hair colour, age and body exactly as on her sheet. The LAST attached image is only a style reference: take only the drawing style and palette from it, not the face, not the layout, not the content; the woman on it is NOT in this scene.

FLAT LAYOUT (fixed): a flat on the 7th floor in central Almaty, renovated by its owner, an interior designer: warm white walls, light oak floor, sage and lavender textiles, many plants. The small study has one window with the snowy Trans-Ili Alatau, a desk, a narrow daybed and wall shelves.

The small study on a sunny October morning. CAMERA: from the doorway at eye level, the window on the far wall.

- THE HEROINE, in WARDROBE LOOK 1 without the bag (jeans, white T-shirt, long sage-green cardigan), stands on a low step stool by the wall and places the third framed photo on new light-wood wall shelves, smiling softly at it. A small screwdriver sticks out of her cardigan pocket.
- On the shelves three framed photos, clearly readable as pictures: 1) the elder son with his 10-year-old daughter, cheek to cheek; 2) the young woman with blue hair on a bicycle; 3) the baby grandson asleep in his cot, smiling.
- The room is half study, half a girl's room: on the desk the heroine's fabric samples are pushed aside to make space for a pencil cup with many coloured pencils and a box puzzle; on the narrow daybed two new pillows (lavender and sage) and a folded teal blanket. The window is small, but the view is big: city roofs, yellow poplars and the snowy mountains.

Tender, quiet, hopeful mood. Aspect ratio 4:3 landscape. No text, no writing on the puzzle box, no logos.
```

- **alt:** `In her small study {{hero}} puts three family photos on new shelves: {{son1}} with {{gdau}}, {{dau}} on a bike and baby {{gson}}; mountains in the window`

---

## 6. SCENE-DEMONSTRATIVES — Зелёный базар: яблоко в подарок

- **Тема:** A1 · demonstratives (`a1-demonstratives`), Текст 3 «на Зелёном базаре»: «And this apple is a present — for the girl.»
- **Момент:** первое утро внучки в Алматы: продавец протягивает ей огромное яблоко в подарок, она снимает всё на телефон, бабушка показывает на «те» горы.
- **Сезон:** конец октября.
- **Файл:** `mom-a1-demonstratives.png`, 4:3.
- **Приложить (по порядку):** `mom.jpeg`, `wardrobe.jfif`, `granddaughter.jpeg`, `out/old/cast-karolina-v1.jpg` (последний — только стиль).

```
STYLE: warm flat illustration with subtle grain texture, soft shapes, clean dark-navy outlines (#1C2430), gentle shading, mid-century storybook feel; calm and friendly, not cartoonish, not anime, not photorealistic, not 3D. Palette: warm off-white (#F7F4EE), lavender violet (#7C6FE0), sage green (#2E9E6B), raspberry (#C2447E), warm amber (#DC9A2E), teal (#2F9C93), soft sky blue; no neon colours, no pure black backgrounds. People have natural proportions, realistic body types, expressive but simple faces. Setting: central Almaty, Kazakhstan, in autumn — the snowy peaks of the Trans-Ili Alatau visible behind the city. NO text of any kind: no letters, words, numbers, logos, brand marks, signs, price tags, scale digits or screens with writing; clothes have no prints or logos. Opaque background.

Scene in the STYLE above, aspect ratio 4:3 landscape. Characters from the attached sheets: THE HEROINE (a woman in her late fifties with straight medium chestnut-brown hair just below the shoulders; images 1 and 2 — her face sheet and her wardrobe sheet); THE GRANDDAUGHTER (10, long dark-brown hair in two low pigtails, slim and rather tall for her age; image 3). Keep every face, hair colour, age and body exactly as on the sheets. The LAST attached image is only a style reference: take only the drawing style and palette from it, not the face, not the layout, not the content; the woman on it is NOT in this scene. Only these characters appear; the seller and the shoppers are strangers.

Inside the Green Bazaar, the big covered market in Almaty, on a bright late-October morning: a huge hall with a high roof and tall windows, long rows of counters piled with fruit. CAMERA: at eye level across a fruit counter.

- THE SELLER — a kind man of about 60 with a grey moustache, a dark flat cap and a dark-blue apron — leans over his counter and holds out one very big shiny red apple to the girl as a present, smiling.
- THE GRANDDAUGHTER, in a white T-shirt, light jeans, her teal jacket and sneakers, takes the apple with one hand, delighted, and in the other hand holds up her phone to take a photo of everything.
- THE HEROINE, in WARDROBE LOOK 3 without the suitcase (dark jeans, sky-blue T-shirt, light lavender trench coat, sunglasses pushed up on her head, cross-body bag), holds a paper bag of apples in one hand and with the other points far away through the open market doors, at the snowy mountains.
- The counter: pyramids of red and yellow apples, trays of dried apricots, raisins and nuts, small scales with a blank display. Strangers with bags in the background. Through the tall open doors: sunlit street, yellow trees and the mountains.

Bright, colourful, first-day-in-the-city mood. Aspect ratio 4:3 landscape. No text, no price tags, no digits on the scales, no logos.
```

- **alt:** `At the Green Bazaar a smiling seller gives {{gdau}} a big red apple as {{hero}} points at the mountains; piles of apples, apricots and nuts on the counter`

---

## 7. SCENE-THEREIS — билеты есть, платья нет

- **Тема:** A1 · there is / there are (`a1-thereis`), Текст 1: «There are two tickets in my phone… And there is one problem. There isn't a dress in her bag — only jeans.»
- **Момент:** вечер после новости про концерт: внучка вытряхивает сумку и поднимает джинсы с трагическим лицом, бабушка с билетами в телефоне смеётся.
- **Сезон:** начало ноября.
- **Файл:** `mom-a1-thereis.png`, 4:3.
- **Приложить (по порядку):** `mom.jpeg`, `wardrobe.jfif`, `granddaughter.jpeg`, `place-mom-flat.png`, `out/old/cast-karolina-v1.jpg` (последний — только стиль).

```
STYLE: warm flat illustration with subtle grain texture, soft shapes, clean dark-navy outlines (#1C2430), gentle shading, mid-century storybook feel; calm and friendly, not cartoonish, not anime, not photorealistic, not 3D. Palette: warm off-white (#F7F4EE), lavender violet (#7C6FE0), sage green (#2E9E6B), raspberry (#C2447E), warm amber (#DC9A2E), teal (#2F9C93), soft sky blue; no neon colours, no pure black backgrounds. People have natural proportions, realistic body types, expressive but simple faces. Setting: central Almaty, Kazakhstan, in autumn — the snowy peaks of the Trans-Ili Alatau visible behind the city. NO text of any kind: no letters, words, numbers, logos, brand marks, screens with writing or clock digits; clothes have no prints or logos. Opaque background.

Scene in the STYLE above, aspect ratio 4:3 landscape. Characters from the attached sheets: THE HEROINE (a woman in her late fifties with straight medium chestnut-brown hair just below the shoulders; images 1 and 2 — her face sheet and her wardrobe sheet); THE GRANDDAUGHTER (10, long dark-brown hair, slim and rather tall for her age; image 3). Image 4 is the place sheet of the heroine's flat: keep the small study and the colours. Keep every face, hair colour, age and body exactly as on the sheets. The LAST attached image is only a style reference: take only the drawing style and palette from it, not the face, not the layout, not the content; the woman on it is NOT in this scene. Only these characters appear.

FLAT LAYOUT (fixed): a flat on the 7th floor in central Almaty, renovated by its owner, an interior designer. The small study, now the granddaughter's room: one window with the mountains, a desk, a narrow daybed with lavender and sage pillows, wall shelves with three framed family photos.

An early November evening in the granddaughter's small room, warm lamp light, the window dark blue with the white peaks still visible. CAMERA: at eye level from the doorway.

- THE GRANDDAUGHTER, in a plain white T-shirt and grey shorts, kneels on the daybed next to her open travel bag; everything is pulled out around her (T-shirts, hoodies, socks, a pencil case), and she holds up one pair of blue jeans at arm's length with a comically tragic face.
- THE HEROINE, in WARDROBE LOOK 1 without the bag (jeans, white T-shirt, long sage-green cardigan), stands in the doorway laughing, holding up her phone; the phone screen shows two plain coloured rectangles side by side as the two tickets, no writing.
- On the desk: a pencil cup, a puzzle box; the three framed family photos on the shelves.

Funny, warm "one problem" mood. Aspect ratio 4:3 landscape. No text on the phone, no logos, no clock digits.
```

- **alt:** `In her small room {{gdau}} holds up a pair of jeans over her open bag with a tragic face, while {{hero}} laughs in the doorway with the tickets on her phone`

---

## 8. SCENE-PREPOSITIONS — где телефон с билетами?

- **Тема:** A1 · prepositions (`a1-prepositions`), Текст 3 «где телефон?»: «Is it in your bag — the bag with the tiles?» — «Yes! Here it is, next to the green tile!»
- **Момент:** шесть вечера, обе в пальто у двери — внучка выуживает пропавший телефон из сумки с образцами плитки, рядом с зелёной плиткой.
- **Сезон:** ноябрь, вечер концерта.
- **Файл:** `mom-a1-prepositions.png`, 4:3.
- **Приложить (по порядку):** `mom.jpeg`, `wardrobe.jfif`, `granddaughter.jpeg`, `place-mom-flat.png`, `out/old/cast-karolina-v1.jpg` (последний — только стиль).

```
STYLE: warm flat illustration with subtle grain texture, soft shapes, clean dark-navy outlines (#1C2430), gentle shading, mid-century storybook feel; calm and friendly, not cartoonish, not anime, not photorealistic, not 3D. Palette: warm off-white (#F7F4EE), lavender violet (#7C6FE0), sage green (#2E9E6B), raspberry (#C2447E), warm amber (#DC9A2E), teal (#2F9C93), soft sky blue; no neon colours, no pure black backgrounds. People have natural proportions, realistic body types, expressive but simple faces. Setting: central Almaty, Kazakhstan, in autumn. NO text of any kind: no letters, words, numbers, logos, brand marks, screens with writing or clock digits; clothes have no prints or logos. Opaque background.

Scene in the STYLE above, aspect ratio 4:3 landscape. Characters from the attached sheets: THE HEROINE (a woman in her late fifties with straight medium chestnut-brown hair just below the shoulders; images 1 and 2 — her face sheet and her wardrobe sheet); THE GRANDDAUGHTER (10, long dark-brown hair, slim and rather tall for her age; image 3). Image 4 is the place sheet of the heroine's flat: keep the hallway and the colours. Keep every face, hair colour, age and body exactly as on the sheets. The LAST attached image is only a style reference: take only the drawing style and palette from it, not the face, not the layout, not the content; the woman on it is NOT in this scene. Only these characters appear.

FLAT LAYOUT (fixed): a flat on the 7th floor in central Almaty, renovated by its owner, an interior designer: warm white walls, light oak floor, many plants. The front door opens into a short hallway with a round mirror, coat hooks, a low bench and a shoe rack; straight ahead the living room with the big window and the amber sofa.

Six o'clock on the evening of the concert, in the hallway by the front door. CAMERA: at eye level from inside the hallway, the front door on one side, the living room visible behind.

- THE GRANDDAUGHTER, dressed for the concert — a plum-violet velvet dress with long sleeves and a small round white collar, white tights, black patent flat shoes, her teal jacket open over it, hair neatly brushed with one clip — kneels by a big canvas tote bag on the bench. The bag is full of square tile samples in white, grey and sage green; she triumphantly pulls the phone out from between the tiles, right next to a green tile.
- THE HEROINE, in WARDROBE LOOK 4 (raspberry midi dress with long sleeves, small earrings, hair smooth and neat) with the light lavender trench coat on top, the shawl over her arm, presses one hand to her heart in huge relief, laughing.
- Signs of the search behind them: sofa cushions on the floor in the living room, an open kitchen drawer. On the hallway table: the concert programme (plain cover with a simple ornament), the heroine's glasses.

Funny, relieved, "just in time" mood. Aspect ratio 4:3 landscape. No text, no writing on the programme, no clock digits, no logos.
```

- **alt:** `At the front door in their coats, {{gdau}} pulls {{hero}}'s phone out of a bag full of tile samples, and {{hero}} laughs with relief`

---

## 9. SCENE-QUESTIONWORDS — такси: сто вопросов и папа в трамвае

- **Тема:** A1 · question words (`a1-questionwords`), Текст 3 «видеозвонок из лиссабонского трамвая»: «Where are you? What is that noise?» — «I'm on a tram — the old yellow tram.»
- **Момент:** в такси по дороге на концерт старший сын звонит по видео из жёлтого лиссабонского трамвая, внучка машет папе, впереди светится Дворец.
- **Сезон:** ноябрь, ранний вечер.
- **Файл:** `mom-a1-questionwords.png`, 4:3.
- **Приложить (по порядку):** `mom.jpeg`, `wardrobe.jfif`, `granddaughter.jpeg`, `elder son.jpeg`, `place-mom-palace.png`, `out/old/cast-karolina-v1.jpg` (последний — только стиль).

```
STYLE: warm flat illustration with subtle grain texture, soft shapes, clean dark-navy outlines (#1C2430), gentle shading, mid-century storybook feel; calm and friendly, not cartoonish, not anime, not photorealistic, not 3D. Palette: warm off-white (#F7F4EE), lavender violet (#7C6FE0), sage green (#2E9E6B), raspberry (#C2447E), warm amber (#DC9A2E), teal (#2F9C93), soft sky blue; no neon colours, no pure black backgrounds. People have natural proportions, realistic body types, expressive but simple faces. Setting: central Almaty, Kazakhstan, in autumn — the snowy peaks of the Trans-Ili Alatau visible behind the city, wide avenues with bare-ish autumn trees. NO text of any kind: no letters, words, numbers, logos, brand marks, signs, taxi signs, screens with writing, licence plates or clock digits; clothes have no prints or logos. Opaque background.

Scene in the STYLE above, aspect ratio 4:3 landscape. Characters from the attached sheets: THE HEROINE (a woman in her late fifties with straight medium chestnut-brown hair just below the shoulders; images 1 and 2 — her face sheet and her wardrobe sheet); THE GRANDDAUGHTER (10, long dark-brown hair; image 3); THE ELDER SON (about 40, very short dark hair, light stubble; image 4), who is far away and appears ONLY on the phone screen. Image 5 is the place sheet of the Palace of the Republic: use its outside view for the building seen ahead. Keep every face, hair colour, age and body exactly as on the sheets. The LAST attached image is only a style reference: take only the drawing style and palette from it, not the face, not the layout, not the content; the woman on it is NOT in this scene. Only these characters appear; the taxi driver is a stranger seen from behind.

The back seat of a taxi on a November evening, about a quarter past six, deep blue dusk. CAMERA: from the front passenger side looking back and slightly sideways at the back seat, so we also see a part of the windscreen.

- THE HEROINE, in WARDROBE LOOK 4 (raspberry midi dress) with the light lavender trench coat on top, sits on the left and holds her phone up for a video call.
- The PHONE SCREEN clearly shows THE ELDER SON in a navy hoodie, laughing, sitting by the window of an old yellow Lisbon tram, the sunny city behind him (it is early afternoon there). The screen shows only the picture, no buttons, no writing.
- THE GRANDDAUGHTER, in the plum-violet velvet dress with the white collar and her teal jacket, leans across to the phone, waving at her dad with a huge smile, her other hand already raised as if asking another question.
- The taxi driver, a stranger, seen only from behind (shoulder and a flat cap). Through the windscreen ahead: the wide avenue with car lights and, at the end of it, the low wide Palace of the Republic glowing amber, the dark mountains with white peaks behind it.

Warm, lively, family-across-the-world mood. Aspect ratio 4:3 landscape. No text, no taxi signs, no licence plates, no digits on the dashboard, no logos.
```

- **alt:** `In a taxi at dusk {{gdau}} waves at {{hero}}'s phone, where {{son1}} laughs from an old yellow tram; the lit Palace of the Republic ahead`

---

## 10. SCENE-IMPERATIVES — скрипач спрашивает дорогу

- **Тема:** A1 · imperatives (`a1-imperatives`), Текст 3 «скрипач из Вены»: «Where is the artists' door?» — «Go straight and turn left.»
- **Момент:** у Дворца растерянный скрипач из Вены спрашивает дорогу по-английски — героиня отвечает сама, внучка шёпотом подсказывает одно слово.
- **Сезон:** ноябрь, вечер.
- **Файл:** `mom-a1-imperatives.png`, 4:3.
- **Приложить (по порядку):** `mom.jpeg`, `wardrobe.jfif`, `granddaughter.jpeg`, `cast-mom-stefan.png`, `place-mom-palace.png`, `out/old/cast-karolina-v1.jpg` (последний — только стиль).

```
STYLE: warm flat illustration with subtle grain texture, soft shapes, clean dark-navy outlines (#1C2430), gentle shading, mid-century storybook feel; calm and friendly, not cartoonish, not anime, not photorealistic, not 3D. Palette: warm off-white (#F7F4EE), lavender violet (#7C6FE0), sage green (#2E9E6B), raspberry (#C2447E), warm amber (#DC9A2E), teal (#2F9C93), soft sky blue; no neon colours, no pure black backgrounds. People have natural proportions, realistic body types, expressive but simple faces. Setting: central Almaty, Kazakhstan, in autumn — the snowy peaks of the Trans-Ili Alatau visible behind the city. NO text of any kind: no letters, words, numbers, logos, brand marks, signs, posters with writing, screens with writing or clock digits; posters may exist only as blank coloured shapes; clothes have no prints or logos. Opaque background.

Scene in the STYLE above, aspect ratio 4:3 landscape. Characters from the attached sheets: THE HEROINE (a woman in her late fifties with straight medium chestnut-brown hair just below the shoulders; images 1 and 2 — her face sheet and her wardrobe sheet); THE GRANDDAUGHTER (10, long dark-brown hair; image 3); STEFAN (a violinist from Vienna, about 40, tall and slim, light-brown wavy hair swept back, short beard; image 4). Image 5 is the place sheet of the Palace of the Republic: keep the building's shape, the ornamented roof edge, the glass walls and the square, with no lettering. Keep every face, hair colour, age and body exactly as on the sheets. The LAST attached image is only a style reference: take only the drawing style and palette from it, not the face, not the layout, not the content; the woman on it is NOT in this scene. Only these characters appear; other people are small strangers far away.

On the square in front of the Palace of the Republic, a November evening, about half past six: deep blue sky, the glass walls glowing amber, lamp posts on, the dark mountains with white peaks behind the building. CAMERA: at eye level on the square, the three people in the foreground, the Palace filling the background.

- STEFAN, in his BEFORE THE CONCERT outfit (black concert suit, bow tie, navy coat open, black violin case in his hand, phone in the other hand), leans down a little towards the heroine, listening carefully, with a hopeful, relieved face.
- THE HEROINE, in WARDROBE LOOK 4 (raspberry midi dress) with the light lavender trench coat on top, confidently points with her whole arm to the LEFT, along the glass wall towards the small side door under a lamp; her face shows she is concentrating on her English.
- THE GRANDDAUGHTER, in the plum-violet velvet dress with the white collar and her teal jacket, stands close to her grandmother, half hidden behind her, hand cupped to her mouth, whispering a hint up to her, eyes shining.
- Strangers in coats walk towards the main glass doors in the background; blank coloured poster shapes on stands by the entrance.

Warm, proud "I can do it myself" mood. Aspect ratio 4:3 landscape. No text, no writing on posters or the building, no logos.
```

- **alt:** `In front of the Palace of the Republic, {{hero}} shows the way to a violinist with a violin case while {{gdau}} whispers a hint; evening lights and mountains`

---

## 11. SCENE-CAN — антракт: «Grandma, can I come to Europe with you?»

- **Тема:** A1 · can (`a1-can`), Текст 3 «в антракте»: «Can I come with you? Please! I can speak English for you!»
- **Момент:** в фойе в антракте внучка с мороженым вдруг серьёзно задаёт главный вопрос года — бабушка застывает с ложкой в руке.
- **Сезон:** ноябрь, вечер.
- **Файл:** `mom-a1-can.png`, 4:3.
- **Приложить (по порядку):** `mom.jpeg`, `wardrobe.jfif`, `granddaughter.jpeg`, `place-mom-palace.png`, `out/old/cast-karolina-v1.jpg` (последний — только стиль).

```
STYLE: warm flat illustration with subtle grain texture, soft shapes, clean dark-navy outlines (#1C2430), gentle shading, mid-century storybook feel; calm and friendly, not cartoonish, not anime, not photorealistic, not 3D. Palette: warm off-white (#F7F4EE), lavender violet (#7C6FE0), sage green (#2E9E6B), raspberry (#C2447E), warm amber (#DC9A2E), teal (#2F9C93), soft sky blue; no neon colours, no pure black backgrounds. People have natural proportions, realistic body types, expressive but simple faces. Setting: central Almaty, Kazakhstan, in autumn — the snowy peaks of the Trans-Ili Alatau visible behind the city. NO text of any kind: no letters, words, numbers, logos, brand marks, signs, menus with writing or clock digits; clothes have no prints or logos. Opaque background.

Scene in the STYLE above, aspect ratio 4:3 landscape. Characters from the attached sheets: THE HEROINE (a woman in her late fifties with straight medium chestnut-brown hair just below the shoulders; images 1 and 2 — her face sheet and her wardrobe sheet); THE GRANDDAUGHTER (10, long dark-brown hair; image 3). Image 4 is the place sheet of the Palace of the Republic: use its foyer (tall glass walls, stone floor, warm pendant lights, a small café counter). Keep every face, hair colour, age and body exactly as on the sheets. The LAST attached image is only a style reference: take only the drawing style and palette from it, not the face, not the layout, not the content; the woman on it is NOT in this scene. Only these characters appear; the other concert-goers are strangers.

The foyer of the Palace of the Republic during the break of the concert. CAMERA: at eye level, close to the two of them, the glass wall behind.

- THE GRANDDAUGHTER, in the plum-violet velvet dress with the small white collar, white tights and black flat shoes, holds a small paper cup of ice cream with a spoon, forgotten; she looks up at her grandmother with a very serious, hopeful face — she has just asked a big question.
- THE HEROINE, in WARDROBE LOOK 4 (raspberry midi dress with long sleeves, light shawl over her shoulders, small earrings, hair smooth), stops with a spoon of ice cream halfway to her mouth, eyes wide, surprised and deeply touched; a drop of ice cream is about to fall.
- Behind them: the tall glass wall with the evening city lights and the dark mountains with white peaks under a deep blue sky; strangers in evening clothes chat with cups in the background; through the wide open doors to the hall, a glimpse of the stage with empty chairs and music stands.

A tender, still, important moment in a busy room. Aspect ratio 4:3 landscape. No text, no logos, no clock digits.
```

- **alt:** `In the foyer during the break, {{gdau}} with an ice cream looks up and asks {{hero}} a big question; {{hero}} stops in surprise by the glass wall`

---

## 12. SCENE-SOMEANY — ночь на кухне: «But we have got some time»

- **Тема:** A1 · some / any (`a1-someany`), Текст 1: «Is there any soup? No… But we have got some bread and some cheese… But we have got some time — eight months. She jumps up.»
- **Момент:** ночью после концерта, за хлебом и сыром, бабушка даёт ответ — внучка подпрыгивает от радости.
- **Сезон:** ноябрь, ночь.
- **Файл:** `mom-a1-someany.png`, 4:3.
- **Приложить (по порядку):** `mom.jpeg`, `wardrobe.jfif`, `granddaughter.jpeg`, `place-mom-flat.png`, `out/old/cast-karolina-v1.jpg` (последний — только стиль).

```
STYLE: warm flat illustration with subtle grain texture, soft shapes, clean dark-navy outlines (#1C2430), gentle shading, mid-century storybook feel; calm and friendly, not cartoonish, not anime, not photorealistic, not 3D. Palette: warm off-white (#F7F4EE), lavender violet (#7C6FE0), sage green (#2E9E6B), raspberry (#C2447E), warm amber (#DC9A2E), teal (#2F9C93), soft sky blue; no neon colours, no pure black backgrounds. People have natural proportions, realistic body types, expressive but simple faces. Setting: central Almaty, Kazakhstan, in autumn — the snowy peaks of the Trans-Ili Alatau visible behind the city. NO text of any kind: no letters, words, numbers, logos, brand marks, labels on food or clock digits; clothes have no prints or logos. Opaque background.

Scene in the STYLE above, aspect ratio 4:3 landscape. Characters from the attached sheets: THE HEROINE (a woman in her late fifties with straight medium chestnut-brown hair just below the shoulders; images 1 and 2 — her face sheet and her wardrobe sheet); THE GRANDDAUGHTER (10, long dark-brown hair; image 3). Image 4 is the place sheet of the heroine's flat: keep the kitchen, the round table by the big window and the colours. Keep every face, hair colour, age and body exactly as on the sheets. The LAST attached image is only a style reference: take only the drawing style and palette from it, not the face, not the layout, not the content; the woman on it is NOT in this scene. Only these characters appear.

FLAT LAYOUT (fixed): a flat on the 7th floor in central Almaty, renovated by its owner, an interior designer: warm white walls, light oak floor, sage and lavender textiles, many plants. In the living room the FAR wall is one big window with a balcony door facing the mountains; along the LEFT wall a compact kitchen with light wood fronts and a lavender kettle; by the window a round wooden table with four chairs; on the RIGHT a warm amber-orange sofa and a floor lamp.

Late at night after the concert, at the round table by the big window. Only the warm pendant lamp over the table and the kitchen light are on. CAMERA: at eye level from the side of the table, the window behind.

- THE GRANDDAUGHTER, still in the plum-violet velvet dress but in socks, has just jumped up from her chair with both arms raised high, a huge happy grin, her chair tipping back.
- THE HEROINE, still in the raspberry midi dress from WARDROBE LOOK 4, her shoes off, the shawl hanging on the back of her chair, sits at the table holding a cup of tea in both hands and smiles warmly and a little mischievously at her.
- On the table: a wooden board with some bread and some cheese, a bowl of red apples from the bazaar, an empty soup pot with its lid off, the concert programme (plain cover with a simple ornament).
- Through the big window: the night city with small warm lights, the dark mountains with pale snowy peaks under the stars.

Happy, quiet-night, "the plan is born" mood. Aspect ratio 4:3 landscape. No text, no labels, no clock digits, no logos.
```

- **alt:** `Late at night in the kitchen, {{gdau}} jumps up from the table with her arms raised while {{hero}} smiles over her tea; bread, cheese and apples on the table, city lights outside`

---

## 13. SCENE-PASTBE — концерт: «We were in row seven»

- **Тема:** A1 · past of be (`a1-pastbe`), Текст 1: «The orchestra was from Vienna, and our violinist was in the second row. We were in row seven… The music was beautiful, and she was very quiet — for two hours!»
- **Момент:** сам концерт, каким он остался в памяти: оркестр на сцене, «наш» скрипач во втором ряду, а внучка заворожённо слушает — два часа тишины.
- **Сезон:** ноябрь, вечер.
- **Файл:** `mom-a1-pastbe.png`, 4:3.
- **Приложить (по порядку):** `mom.jpeg`, `wardrobe.jfif`, `granddaughter.jpeg`, `cast-mom-stefan.png`, `place-mom-palace.png`, `out/old/cast-karolina-v1.jpg` (последний — только стиль).

```
STYLE: warm flat illustration with subtle grain texture, soft shapes, clean dark-navy outlines (#1C2430), gentle shading, mid-century storybook feel; calm and friendly, not cartoonish, not anime, not photorealistic, not 3D. Palette: warm off-white (#F7F4EE), lavender violet (#7C6FE0), sage green (#2E9E6B), raspberry (#C2447E), warm amber (#DC9A2E), teal (#2F9C93), soft sky blue; no neon colours, no pure black backgrounds. People have natural proportions, realistic body types, expressive but simple faces. NO text of any kind: no letters, words, numbers, logos, brand marks, signs, seat numbers, sheet music with readable notes or clock digits; clothes have no prints or logos. Opaque background.

Scene in the STYLE above, aspect ratio 4:3 landscape. Characters from the attached sheets: THE HEROINE (a woman in her late fifties with straight medium chestnut-brown hair just below the shoulders; images 1 and 2 — her face sheet and her wardrobe sheet); THE GRANDDAUGHTER (10, long dark-brown hair; image 3); STEFAN (a violinist from Vienna, tall and slim, light-brown wavy hair, short beard; image 4), who is on the stage. Image 5 is the place sheet of the Palace of the Republic: use its main hall (rows of dark-red seats, warm wooden wall panels, the large wide stage). Keep every face, hair colour, age and body exactly as on the sheets. The LAST attached image is only a style reference: take only the drawing style and palette from it, not the face, not the layout, not the content; the woman on it is NOT in this scene. Only these characters appear; the musicians and the audience are strangers.

The main hall of the Palace of the Republic during the concert. CAMERA: from the aisle a little behind and to the side of row seven, at seated eye level, so we see the two of them in three-quarter view from behind and the whole stage ahead.

- THE GRANDDAUGHTER, in the plum-violet velvet dress with the white collar, sits perfectly still on the edge of her seat, hands in her lap, mouth slightly open, completely enchanted by the music.
- THE HEROINE, in WARDROBE LOOK 4 (raspberry midi dress, light shawl, small earrings, hair smooth), sits next to her, looking not at the stage but at her granddaughter, with a soft happy smile.
- ON THE STAGE, in warm golden light: a large symphony orchestra in black concert clothes — violins, cellos, double basses at the back, a conductor with a baton seen from behind on a small podium. STEFAN, recognisable from his sheet, plays in the second row of the violins and, between two phrases, gives the two of them a tiny smile.
- The audience around them in soft shadow, rows of dark-red seats, warm wooden walls.

Magical, glowing, unforgettable mood. Aspect ratio 4:3 landscape. No text, no seat numbers, no readable notes, no logos.
```

- **alt:** `At the concert {{hero}} and {{gdau}} sit in row seven; the orchestra plays on the big stage, and their violinist in the second row smiles at them`

---

## Поправки (в том же чате)

- **Лицо героини не как на листе:** `Make the heroine's face exactly as on the first attached sheet: same face shape, eyebrows, eyes and smile. Keep everything else.`
- **Волосы героини вышли чёрными или светлыми:** `Her hair is medium chestnut-brown, exactly as on her sheet. Keep everything else.`
- **Героиня слишком молодая / «бабушка из сказки»:** `She is an active, modern woman in her late fifties: fine lines around the eyes, straight posture, modern clothes. Keep everything else.`
- **Вера вышла дряхлой:** `Vera is about 66 but sporty and energetic: straight back, quick movements, modern clothes. Keep everything else.`
- **Внучка младше или подросток:** `The girl is exactly 10: slim, rather tall for her age, as on her sheet. Keep everything else.`
- **Скопировано лицо с образца стиля:** `Take only the drawing style from the last image, not the face. Use the faces from the character sheets.`
- **Стиль уплыл** (фото, 3D, аниме): `Redraw in the flat storybook illustration style described above. Keep the content.`
- **Текст, цифры, логотипы, номера машины:** `Remove all text, letters, numbers, logos, licence plates and prints. Keep everything else the same.`
- **На Дворце появились буквы:** `Remove all lettering from the building. Keep its shape, the ornament on the roof edge and the glass walls.`
- **Экран телефона или планшета с кнопками и надписями:** `The screen shows only the picture of the person, no buttons, no icons, no writing.`
- **Лишние люди из семьи:** `Only the characters named in the prompt appear. Remove everyone else from the family sheets.`

---

## Заготовка манифеста встраивания

**Как встроить** (по образцу `embed-1.json` … `embed-3.json`, скрипт
`tools/embed-images.js`):

1. Сжать принятые `out/mom-a1-*.png` в `assets/img/<id>.webp` и
   `<id>-640.webp` (`tools/compress-img.py`), `id` = имя файла без `.png`.
2. **Ключ мира в коде — `travel`** (так сделан шаг W: `data-world="travel"`;
   в `a1-texts.md` было предположение `mom`).
3. **Якоря.** Текст 3 у мира мамы подписан по-своему (например «Текст 3 ·
   Диалог — в лифте, новая соседка»), такая строка в теме одна — скрипт
   находит её как есть. А «Текст 1 · Из жизни» в теме дважды, и первым
   стоит блок Karolina. Для сцен 3, 4, 5, 7, 12, 13 нужно, чтобы скрипт
   искал якорь внутри `.reading-block[data-world=world]` и ставил на
   `figure` `data-world` (так у Karolina: `<figure class="scene-img"
   data-world="karolina">`). Поле `world` ниже — для этой доработки; сейчас
   скрипт его не читает.
4. После вставки: `-640` в `IMG_PRECACHE` (`sw.js`), затем
   `node tools/stamp-version.js && node tools/check.js`, `tools/check-canon.js`.

```json
{
 "images": [
  {
   "id": "mom-a1-tobe",
   "world": "travel",
   "screen": "a1-tobe",
   "anchor": "Текст 3 · Диалог — в лифте, новая соседка",
   "alt": "The lift opens on the seventh floor: {{hero}} with a bag of apples meets Hannah, a new neighbour hidden behind moving boxes; snowy mountains in the landing window"
  },
  {
   "id": "mom-a1-havegot",
   "world": "travel",
   "screen": "a1-havegot",
   "anchor": "Текст 3 · Диалог — интервью с бабушкой по видео",
   "alt": "{{hero}} solemnly holds up a small cactus to a tablet, and {{gdau}} laughs on the screen with her notebook; a big window with mountains behind"
  },
  {
   "id": "mom-a1-articles",
   "world": "travel",
   "screen": "a1-articles",
   "anchor": "Текст 1 · Из жизни",
   "alt": "In a new white kitchen with a green velvet sofa, Aigul happily gives {{hero}} a white envelope; tall old windows with yellow trees and mountains"
  },
  {
   "id": "mom-a1-plurals",
   "world": "travel",
   "screen": "a1-plurals",
   "anchor": "Текст 1 · Из жизни",
   "alt": "At a building market, Vera happily carries two lamps to a dark grey car while a tired {{hero}} pushes long shelf boxes into the open boot; poplars and mountains behind"
  },
  {
   "id": "mom-a1-pronouns",
   "world": "travel",
   "screen": "a1-pronouns",
   "anchor": "Текст 1 · Из жизни",
   "alt": "In her small study {{hero}} puts three family photos on new shelves: {{son1}} with {{gdau}}, {{dau}} on a bike and baby {{gson}}; mountains in the window"
  },
  {
   "id": "mom-a1-demonstratives",
   "world": "travel",
   "screen": "a1-demonstratives",
   "anchor": "Текст 3 · Диалог — на Зелёном базаре",
   "alt": "At the Green Bazaar a smiling seller gives {{gdau}} a big red apple as {{hero}} points at the mountains; piles of apples, apricots and nuts on the counter"
  },
  {
   "id": "mom-a1-thereis",
   "world": "travel",
   "screen": "a1-thereis",
   "anchor": "Текст 1 · Из жизни",
   "alt": "In her small room {{gdau}} holds up a pair of jeans over her open bag with a tragic face, while {{hero}} laughs in the doorway with the tickets on her phone"
  },
  {
   "id": "mom-a1-prepositions",
   "world": "travel",
   "screen": "a1-prepositions",
   "anchor": "Текст 3 · Диалог — где телефон?",
   "alt": "At the front door in their coats, {{gdau}} pulls {{hero}}'s phone out of a bag full of tile samples, and {{hero}} laughs with relief"
  },
  {
   "id": "mom-a1-questionwords",
   "world": "travel",
   "screen": "a1-questionwords",
   "anchor": "Текст 3 · Диалог — видеозвонок из лиссабонского трамвая",
   "alt": "In a taxi at dusk {{gdau}} waves at {{hero}}'s phone, where {{son1}} laughs from an old yellow tram; the lit Palace of the Republic ahead"
  },
  {
   "id": "mom-a1-imperatives",
   "world": "travel",
   "screen": "a1-imperatives",
   "anchor": "Текст 3 · Диалог — скрипач из Вены",
   "alt": "In front of the Palace of the Republic, {{hero}} shows the way to a violinist with a violin case while {{gdau}} whispers a hint; evening lights and mountains"
  },
  {
   "id": "mom-a1-can",
   "world": "travel",
   "screen": "a1-can",
   "anchor": "Текст 3 · Диалог — в антракте",
   "alt": "In the foyer during the break, {{gdau}} with an ice cream looks up and asks {{hero}} a big question; {{hero}} stops in surprise by the glass wall"
  },
  {
   "id": "mom-a1-someany",
   "world": "travel",
   "screen": "a1-someany",
   "anchor": "Текст 1 · Из жизни",
   "alt": "Late at night in the kitchen, {{gdau}} jumps up from the table with her arms raised while {{hero}} smiles over her tea; bread, cheese and apples on the table, city lights outside"
  },
  {
   "id": "mom-a1-pastbe",
   "world": "travel",
   "screen": "a1-pastbe",
   "anchor": "Текст 1 · Из жизни",
   "alt": "At the concert {{hero}} and {{gdau}} sit in row seven; the orchestra plays on the big stage, and their violinist in the second row smiles at them"
  }
 ]
}
```
