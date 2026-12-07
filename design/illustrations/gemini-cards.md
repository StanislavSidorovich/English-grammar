# Карточки для Gemini: одна картинка — одна карточка

Образец: `4.Kazakh grammar/design/illustrations/gemini-cards.md`.
Канон героев: `design/world/plan.md`, раздел 0. Пока только **листы
героев (cast)**: без них сцены рисовать нельзя.

Как пользоваться:

1. **Новый чат Gemini на каждую карточку.** Стиль уже вставлен в начало
   текста карточки, отдельно слать его не нужно.
2. **Приложи файлы из строки «Приложить».** Фото лежат в `images/`: эта
   папка вне git (в `.gitignore`), репозиторий публичный. Фото никуда не
   копировать, в репозиторий не класть.
3. **Скопируй блок целиком** и отправь.
4. **Сохрани результат** в `design/illustrations/out/` под именем из
   строки «Файл» (`out/` создать при первом сохранении). Старую версию —
   в `out/archive/`.
5. Если что-то не так — фразы-поправки в конце файла, в том же чате.

**Про фото.** Это фото реальных людей, одно из них — ребёнка. Отправлять
их в Gemini или нет — решает хозяин. Если не отправлять, у каждой
карточки есть словесное описание: результат будет менее похожим, но
стиль и семья сохранятся.

Та же карточка для **Antigravity** лежит в `antigravity/<имя>/prompt.md`:
там пути к фото абсолютные, агент сам откроет файлы и сохранит картинку.

---

## Стиль курса (уже вставлен в каждую карточку)

Эталон стиля — `out/old/cast-karolina-v1.jpg` (принят хабом 07.12): прикладывать его к каждой следующей карточке.

Тёплая плоская иллюстрация, как в «Жалғау», но палитра — из цветов
самого английского приложения (фиолетовый A1, зелёный A2, малиновый B1,
янтарный, бирюзовый, чернильно-синий для линий). Так картинки будут
своими для этого курса и не перепутаются с казахским.

```
STYLE: warm flat illustration with subtle grain texture, soft shapes, clean dark-navy outlines (#1C2430), gentle shading, mid-century storybook feel; calm and friendly, not cartoonish, not anime, not photorealistic, not 3D. Palette: warm off-white background (#F7F4EE), lavender violet (#7C6FE0), sage green (#2E9E6B), raspberry (#C2447E), warm amber (#DC9A2E), teal (#2F9C93), soft sky blue; no neon colours, no pure black backgrounds. People have natural adult or child proportions, realistic body types, expressive but simple faces. Setting cues where they fit: Almaty, Kazakhstan — snowy peaks of the Trans-Ili Alatau behind the city, poplar-lined streets, small private houses with gardens. NO text of any kind: no letters, words, numbers, logos, brand marks or signs; clothes have no prints or logos.
```

---

## 1. CAST-KAROLINA v2 — лист героини

- **Файл:** `cast-karolina.jpg`, 3:2, альбомный.
- **Эталон стиля:** `out/old/cast-karolina-v1.jpg` — первая версия (07.12):
  стиль, палитра, формат листа и «без текста» приняты, но героиня вышла
  на 28–30 лет и с круглым «кукольным» лицом. v1 не удалять: это образец
  стиля для всех следующих карточек.
- **Приложить (Gemini), в этом порядке:**
  1. `images/WhatsApp Image 2026-12-07 at 10.33.57.jpeg` — анфас, улыбка
     (свет через красно-синий зонт: цвет кожи на фото неверный);
  2. `images/WhatsApp Image 2026-10-12 at 18.14.37.jpeg` — анфас, светло;
  3. `images/daughter left part.jpeg` — ч/б коллаж, нужна **только правая
     половина**;
  4. `out/old/cast-karolina-v1.jpg` — образец стиля и раскладки листа.
  Если чат не принимает `.jfif`, сделай копию с расширением `.jpg` (это тот
  же JPEG). Запасное фото, если сходство опять слабое: `images/WhatsApp
  Image 2026-12-07 at 10.09.47.jpeg`. Не прикладывать: `…2026-10-25 at
  14.59.54.jpeg`, `full_body_studio_refined_HD.jpg`.
- **Кадр:** как в v1 — три полных роста (работа анфас, выходные в три
  четверти, спорт в профиль) и крупный портрет в правом верхнем углу.

```
STYLE: warm flat illustration with subtle grain texture, soft shapes, clean dark-navy outlines (#1C2430), gentle shading, mid-century storybook feel; calm and friendly, not cartoonish, not anime, not photorealistic, not 3D. Palette: warm off-white background (#F7F4EE), lavender violet (#7C6FE0), sage green (#2E9E6B), raspberry (#C2447E), warm amber (#DC9A2E), teal (#2F9C93), soft sky blue; no neon colours, no pure black backgrounds. People have natural adult proportions, realistic body types, expressive but simple faces. NO text of any kind: no letters, words, numbers, logos, brand marks or signs; clothes have no prints or logos.

Redraw the character reference sheet from the LAST attached image (the illustrated sheet): keep its style, palette, layout, poses and clothes exactly. Change only the woman's face, age and hair so she looks like the real woman in the first three attached photos.
- Photo 1 is lit through a red-and-blue beach umbrella: ignore that colour cast, her skin is fair with a neutral tone.
- Photo 3 is a black-and-white collage of two faces: use ONLY the RIGHT half of that photo; ignore the left half completely.
- Do not copy backgrounds, clothes, sunglasses or objects from the photos.

KAROLINA — 39 years old, clearly a woman in her late thirties, not in her twenties. A key account manager at a pharmaceutical company in Almaty, mother of two.
- Face: longer, oval-to-long face, not round; clearly defined high cheekbones; a straight, narrow nose; thin lips; light grey-blue eyes; straight, fairly thin light-brown eyebrows. Fine smile lines at the corners of the eyes when she smiles, a slightly mature, calm look. No doll-like features: normal-sized eyes, no rosy round cheeks, no tiny chin.
- Hair: long, below the shoulders, softly wavy; dark ash-blonde, almost light brown, at the roots fading to honey-blonde towards the ends (balayage); parted slightly to one side.
- Body: slim and athletic (fitness, swimming), medium height.
- Small gold hoop earrings, a thin gold chain necklace.

Keep exactly as on the illustrated sheet: the three full-body figures (WORK front view, WEEKEND three-quarter view, SPORT side view) with the same clothes and props, the large head-and-shoulders portrait in the top-right corner, the plain warm off-white background, aspect ratio 3:2 landscape. No names, no labels, no text.

Keep this face, hair and body in every later image.
```

**Если опять молодо** (в том же чате, по одной фразе):

- `She still looks too young. Make her 39: a slightly longer and leaner face, more defined cheekbones, fine smile lines around the eyes, a more mature, calm expression. Keep everything else.`
- `The face is still too round. Make it longer and narrower, with a narrow straight nose and thin lips, like in the first photo. Keep everything else.`
- `Make the hair darker at the roots and honey-blonde only towards the ends, slightly wavy. Keep everything else.`

---

## 2. CAST-SON — лист сына Рафаэля

- **Файл:** `cast-son.jpg`, 3:2.
- **Приложить (Gemini):** `images/WhatsApp Image 2026-11-15 at 11.04.18.jpeg`
  (мальчик слева) и `out/old/cast-karolina-v1.jpg` (образец стиля; когда
  будет принят v2 — его).
- **Кадр:** три фигуры мальчика в ряд — повседневный образ, футбольная
  форма, плавание — и портрет головы, раскладка как на листе Каролины.

```
STYLE: warm flat illustration with subtle grain texture, soft shapes, clean dark-navy outlines (#1C2430), gentle shading, mid-century storybook feel; calm and friendly, not cartoonish, not anime, not photorealistic, not 3D. Palette: warm off-white background (#F7F4EE), lavender violet (#7C6FE0), sage green (#2E9E6B), raspberry (#C2447E), warm amber (#DC9A2E), teal (#2F9C93), soft sky blue; no neon colours, no pure black backgrounds. Natural child proportions, expressive but simple face. NO text of any kind: no letters, words, numbers, logos, brand marks or signs; clothes have no prints, logos or numbers.

Second character reference sheet, aspect ratio 3:2 landscape, in exactly the same style and layout as the attached illustrated sheet of the woman (KAROLINA): three full-body figures in a row and a large head-and-shoulders portrait in the top-right corner. The attached photo shows the real boy this character is based on: he is the boy on the LEFT. Keep his face shape, eyes, eyebrows and hair as close as possible, in the illustration style. Ignore the woman in the photo, the cinema, the food and the T-shirt print.

RAFAEL — Karolina's son, 8 years old, a schoolboy who loves football, swimming and toy cars. Slim, a bit lanky for his age. Oval face, fair skin, brown eyes, straight dark eyebrows, a serious, slightly curious look that turns into a quick grin. Short brown hair, a little messy, with a short fringe falling onto the forehead. He resembles his mother a little. He looks 8, not younger and not older.

On a plain warm off-white background with a soft floor shadow, no scenery, no names, no labels. From left to right, full body, the same boy three times:
1. EVERYDAY, front view: a plain navy T-shirt, light-grey joggers, white sneakers, a small school backpack.
2. FOOTBALL, three-quarter view: a plain sage-green football shirt and black shorts, no numbers, no logos, long socks, football boots, a football under his arm.
3. POOL, side view: dark swim shorts, a towel over his shoulders, swimming goggles pushed up on his head, wet hair.
In the top-right corner: a large head-and-shoulders portrait of him, three-quarter view, a small grin.

Keep this face, hair and body in every later image.
```

---

## 3. CAST-DAUGHTER — лист дочери Алины

- **Файл:** `cast-daughter.jpg`, 3:2.
- **Приложить (Gemini):** `images/daughter left part.jpeg` — ч/б
  коллаж, нужна **только левая половина** (лицо Алины); и
  `out/old/cast-karolina-v1.jpg` (образец стиля; когда будет принят v2 — его).
  Фото чёрно-белое: цвет волос, глаз и кожи — словами в промпте.
- **Кадр:** три фигуры — повседневный образ, верховая езда, горы — и
  портрет, раскладка как на листе Каролины.

```
STYLE: warm flat illustration with subtle grain texture, soft shapes, clean dark-navy outlines (#1C2430), gentle shading, mid-century storybook feel; calm and friendly, not cartoonish, not anime, not photorealistic, not 3D. Palette: warm off-white background (#F7F4EE), lavender violet (#7C6FE0), sage green (#2E9E6B), raspberry (#C2447E), warm amber (#DC9A2E), teal (#2F9C93), soft sky blue; no neon colours, no pure black backgrounds. Natural teenage proportions, expressive but simple face. NO text of any kind: no letters, words, numbers, logos, brand marks or signs; clothes have no prints or logos.

Third character reference sheet, aspect ratio 3:2 landscape, in exactly the same style and layout as the attached illustrated sheet of the woman (KAROLINA): three full-body figures in a row and a large head-and-shoulders portrait in the top-right corner.

The attached photo is a black-and-white collage of two faces: use ONLY the LEFT half — that is the real girl this character is based on. Ignore the right half completely. Keep her face shape, eyes, eyebrows, nose and lips as close as possible, in the illustration style. Do NOT draw the small lip piercing. The photo has no colour: take all colours from this text.

ALINA — Karolina's daughter, 16 years old: she must look 16, a teenager, not older. A high-school student who loves horse riding and hiking in the mountains and dreams of studying abroad. Tall for her age (about 172 cm), slim, long legs, good posture from riding. Oval face, defined eyebrows, light eyes (grey-green), a straight nose, full lips, light skin with a warm tone; her features are a soft mix of Kazakh and Slavic. Long straight hair parted in the middle: dark-blonde at the roots, lighter golden-blonde towards the ends. A calm, confident, slightly reserved look. A family resemblance to her mother (cheekbones, eyebrows), but she is clearly her own person, not a copy and not a young version of the woman on the sheet.

On a plain warm off-white background with a soft floor shadow, no scenery, no names, no labels. From left to right, full body, the same girl three times:
1. EVERYDAY, front view: wide light jeans, an oversized raspberry hoodie, white sneakers, a canvas tote bag with books, earphones around her neck.
2. HORSE RIDING, three-quarter view: beige riding breeches, tall dark-brown riding boots, a fitted navy riding jacket, a black riding helmet in her hand, hair in a low braid. Next to her, a calm chestnut horse with a white blaze, plain tack without any marks.
3. HIKING, side view: sage-green trekking trousers, a light amber windbreaker, hiking boots, a small backpack, a camera on a strap.
In the top-right corner: a large head-and-shoulders portrait of her, three-quarter view.

Keep this face, hair and body in every later image.
```

**Если старше 16 или похожа на маму как копия:** `She must look 16, a teenager: a softer, younger face, no make-up look. Keep everything else.` / `She looks too much like her mother. Keep only a family resemblance; use the face from the left half of the photo. Keep everything else.`

---

# Сцены и карта (с 07.12)

Листы героев приняты (`out/cast-karolina.jpg`, `out/cast-son.jpg`, `out/cast-daughter.jpg`). Сцены выбраны под тексты, которые **уже есть** в курсе и почти совпадают с каноном: их можно встраивать до партий правки (кроме сцены 5, см. слот). Порядок вложений в каждой: листы героев, **последним** — образец стиля `out/old/cast-karolina-v1.jpg` (фраза «take only the drawing style from the last image» уже в промпте). Новый чат на каждую карточку. Antigravity: `antigravity/<id>/prompt.md`.

| # | Сцена | Слот в курсе | Файл | Сезон |
|---|---|---|---|---|
| 1 | Каролина у клиента в аптеке | A1 · some / any (`screen-a1-someany`) | `scene-pharmacy.jpg` | осень (A1) |
| 2 | Рафаэль на футболе, мама у бровки | A1 · have got (`screen-a1-havegot`) | `scene-football.jpg` | осень (A1) |
| 3 | Бассейн с Рафаэлем в субботу | A2 · Present Simple (`screen-present-simple`) | `scene-pool.jpg` | зима (A2) |
| 4 | Каролина и Алина в горах у озера | A1 · prepositions (`screen-a1-prepositions`) | `scene-lake.jpg` | осень (A1) |
| 5 | Алина на конюшне в предгорьях | A1 · can (`screen-a1-can`) | `scene-stables.jpg` | осень (A1) |
| 6 | Утро дома: завтрак, кошка, собака во дворе (планировка — канон) | A1 · imperatives (`screen-a1-imperatives`) | `scene-morning.jpg` | осень (A1) |
| 7 | Каролина в офисе за столом | A1 · this / that (`screen-a1-demonstratives`) | `scene-office.jpg` | осень (A1) |
| 8 | Карта мира Каролины | экран мира (метки и темы — HTML поверх) | `world-map.jpg` | осень |

## S1. SCENE-PHARMACY — Каролина у клиента в аптеке

- **Слот:** A1 · some / any (`screen-a1-someany`), Текст 1 «Из жизни»: «Before a client meeting, I always prepare some materials… samples… brochures and some price lists».
- **Сезон:** осень (A1).
- **Файл:** `scene-pharmacy.jpg`, 4:3.
- **Приложить (по порядку):** `out/cast-karolina.jpg`, `out/old/cast-karolina-v1.jpg` (последний — только стиль).

```
STYLE: warm flat illustration with subtle grain texture, soft shapes, clean dark-navy outlines (#1C2430), gentle shading, mid-century storybook feel; calm and friendly, not cartoonish, not anime, not photorealistic, not 3D. Palette: warm off-white (#F7F4EE), lavender violet (#7C6FE0), sage green (#2E9E6B), raspberry (#C2447E), warm amber (#DC9A2E), teal (#2F9C93), soft sky blue; no neon colours, no pure black backgrounds. People have natural proportions, realistic body types, expressive but simple faces. Setting: Almaty, Kazakhstan — snowy peaks of the Trans-Ili Alatau always visible behind the city, poplars, small private houses with gardens. NO text of any kind: no letters, words, numbers, logos, brand marks, signs, shop names, price tags, screens with writing, licence plates or clock digits; signs may exist only as blank coloured shapes; clothes have no prints or logos. Opaque background.

Scene in the STYLE above, aspect ratio 4:3 landscape. Characters from the attached sheets: KAROLINA (39, woman with long honey-blonde balayage hair). The attached character sheets show the people in this scene: keep their faces, hair, age and body exactly as on the sheets (clothes may change as described). The LAST attached image is only a style reference: take only the drawing style and palette from it, not the face, not the layout, not the content. Only these characters from the sheets appear; all other people are strangers.

A neighbourhood pharmacy in Almaty on a sunny October morning. Camera at eye level from the customer side, near the entrance, looking across the counter at a slight angle; the shelves are behind the counter.

- KAROLINA (from the sheet) stands at the end of the counter in her WORK outfit (navy trousers, cream blouse, sage-green blazer), a laptop bag on her shoulder. She is showing the pharmacy manager a tablet with a chart (the screen shows only coloured bars, no writing) and has put a small neat stack of blank brochures and two plain white product sample boxes on the counter.
- The PHARMACY MANAGER — a Kazakh woman of about 50 in a white coat, short dark hair, reading glasses on a chain — listens with interest, holding one sample box.
- Shelves with rows of plain coloured medicine boxes (blank, no labels), a green plant, a small potted cactus at the till. Through the glass door: a poplar with yellow leaves and the snowy mountains.

Calm, professional, friendly mood. Aspect ratio 4:3 landscape. No text, no signs, no logos, no labels on boxes.
```

---

## S2. SCENE-FOOTBALL — Рафаэль на футболе, мама у бровки

- **Слот:** A1 · have got (`screen-a1-havegot`), Текст 1: «My son has got a football match on Saturday».
- **Сезон:** осень (A1).
- **Файл:** `scene-football.jpg`, 4:3.
- **Приложить (по порядку):** `out/cast-son.jpg`, `out/cast-karolina.jpg`, `out/old/cast-karolina-v1.jpg` (последний — только стиль).

```
STYLE: warm flat illustration with subtle grain texture, soft shapes, clean dark-navy outlines (#1C2430), gentle shading, mid-century storybook feel; calm and friendly, not cartoonish, not anime, not photorealistic, not 3D. Palette: warm off-white (#F7F4EE), lavender violet (#7C6FE0), sage green (#2E9E6B), raspberry (#C2447E), warm amber (#DC9A2E), teal (#2F9C93), soft sky blue; no neon colours, no pure black backgrounds. People have natural proportions, realistic body types, expressive but simple faces. Setting: Almaty, Kazakhstan — snowy peaks of the Trans-Ili Alatau always visible behind the city, poplars, small private houses with gardens. NO text of any kind: no letters, words, numbers, logos, brand marks, signs, shop names, price tags, screens with writing, licence plates or clock digits; signs may exist only as blank coloured shapes; clothes have no prints or logos. Opaque background.

Scene in the STYLE above, aspect ratio 4:3 landscape. Characters from the attached sheets: RAFAEL (8, her son, short messy brown hair); KAROLINA (39, woman with long honey-blonde balayage hair). The attached character sheets show the people in this scene: keep their faces, hair, age and body exactly as on the sheets (clothes may change as described). The LAST attached image is only a style reference: take only the drawing style and palette from it, not the face, not the layout, not the content. Only these characters from the sheets appear; all other people are strangers.

A small outdoor football pitch with artificial grass next to a school in Almaty, a crisp sunny Saturday morning in October. Camera low, at the side of the pitch just behind the touchline, so we see the pitch from the side with the mountains beyond.

- RAFAEL (from the sheet) in a plain sage-green football shirt without numbers and black shorts, mid-run in the foreground-centre, about to kick the ball, very focused. Two or three other boys of 8–9 in plain sage-green and plain raspberry shirts (no numbers) around him, smaller in the frame; they are strangers, not characters from the sheets.
- KAROLINA (from the sheet) stands at the touchline on the right, in her WEEKEND outfit with the light quilted jacket on, a thermos cup in one hand, cheering with the other hand raised.
- A coach in a dark tracksuit with a whistle at the far side. Golden poplars behind the fence, snowy peaks of the Trans-Ili Alatau across the whole background.

Joyful, energetic mood. Aspect ratio 4:3 landscape. No text, no numbers on shirts, no logos, no scoreboard digits.
```

---

## S3. SCENE-POOL — Бассейн с Рафаэлем в субботу

- **Слот:** A2 · Present Simple (`screen-present-simple`), Текст 1: «On Saturday mornings, we often go swimming together».
- **Сезон:** зима (A2).
- **Файл:** `scene-pool.jpg`, 4:3.
- **Приложить (по порядку):** `out/cast-karolina.jpg`, `out/cast-son.jpg`, `out/old/cast-karolina-v1.jpg` (последний — только стиль).

```
STYLE: warm flat illustration with subtle grain texture, soft shapes, clean dark-navy outlines (#1C2430), gentle shading, mid-century storybook feel; calm and friendly, not cartoonish, not anime, not photorealistic, not 3D. Palette: warm off-white (#F7F4EE), lavender violet (#7C6FE0), sage green (#2E9E6B), raspberry (#C2447E), warm amber (#DC9A2E), teal (#2F9C93), soft sky blue; no neon colours, no pure black backgrounds. People have natural proportions, realistic body types, expressive but simple faces. Setting: Almaty, Kazakhstan — snowy peaks of the Trans-Ili Alatau always visible behind the city, poplars, small private houses with gardens. NO text of any kind: no letters, words, numbers, logos, brand marks, signs, shop names, price tags, screens with writing, licence plates or clock digits; signs may exist only as blank coloured shapes; clothes have no prints or logos. Opaque background.

Scene in the STYLE above, aspect ratio 4:3 landscape. Characters from the attached sheets: KAROLINA (39, woman with long honey-blonde balayage hair); RAFAEL (8, her son, short messy brown hair). The attached character sheets show the people in this scene: keep their faces, hair, age and body exactly as on the sheets (clothes may change as described). The LAST attached image is only a style reference: take only the drawing style and palette from it, not the face, not the layout, not the content. Only these characters from the sheets appear; all other people are strangers.

An indoor public swimming pool on a winter Saturday morning. Big windows along the far wall show snow on the trees and the white mountains. Camera at water level from the side of the pool, near the edge, looking along the lanes.

- RAFAEL (from the sheet) in dark swim shorts and goggles pushed up on his head, in the water in the near lane, holding the edge and laughing, splashing a little.
- KAROLINA (from the sheet) in a plain teal one-piece swimsuit and a swimming cap, hair tucked in, swimming towards him in the same lane, smiling.
- Lane ropes in lavender and sage, light reflections on turquoise water, a few other swimmers far away (small, strangers), a lifeguard chair.

Warm, happy, relaxed mood despite the winter outside. Aspect ratio 4:3 landscape. No text, no lane numbers, no clock digits, no logos.
```

---

## S4. SCENE-LAKE — Каролина и Алина в горах у озера

- **Слот:** A1 · prepositions (`screen-a1-prepositions`), Текст 1: «In the mountains, our favorite spot is at a small lake, surrounded by trees».
- **Сезон:** осень (A1).
- **Файл:** `scene-lake.jpg`, 4:3.
- **Приложить (по порядку):** `out/cast-karolina.jpg`, `out/cast-daughter.jpg`, `out/old/cast-karolina-v1.jpg` (последний — только стиль).

```
STYLE: warm flat illustration with subtle grain texture, soft shapes, clean dark-navy outlines (#1C2430), gentle shading, mid-century storybook feel; calm and friendly, not cartoonish, not anime, not photorealistic, not 3D. Palette: warm off-white (#F7F4EE), lavender violet (#7C6FE0), sage green (#2E9E6B), raspberry (#C2447E), warm amber (#DC9A2E), teal (#2F9C93), soft sky blue; no neon colours, no pure black backgrounds. People have natural proportions, realistic body types, expressive but simple faces. Setting: Almaty, Kazakhstan — snowy peaks of the Trans-Ili Alatau always visible behind the city, poplars, small private houses with gardens. NO text of any kind: no letters, words, numbers, logos, brand marks, signs, shop names, price tags, screens with writing, licence plates or clock digits; signs may exist only as blank coloured shapes; clothes have no prints or logos. Opaque background.

Scene in the STYLE above, aspect ratio 4:3 landscape. Characters from the attached sheets: KAROLINA (39, woman with long honey-blonde balayage hair); ALINA (16, her tall teenage daughter, long dark-blonde hair). The attached character sheets show the people in this scene: keep their faces, hair, age and body exactly as on the sheets (clothes may change as described). The LAST attached image is only a style reference: take only the drawing style and palette from it, not the face, not the layout, not the content. Only these characters from the sheets appear; all other people are strangers.

A small mountain lake high above Almaty, surrounded by dark spruce trees and a few golden birches, on a clear October day. Snowy peaks close behind, reflected in the still water. Camera on the path a little above and behind them, so we see them from a three-quarter back view and the lake in front.

- KAROLINA (from the sheet) and ALINA (from the sheet) stand together on a flat rock at the shore, both in hiking clothes: Alina in her HIKING outfit (sage-green trekking trousers, amber windbreaker, small backpack) pointing at the peaks; Karolina in a lavender fleece, jeans and hiking boots, a backpack, smiling at her daughter. Alina is taller than her mother.
- Alina holds a camera on a strap. A thermos and two cups on the rock.
- A narrow trail winds back down through the trees.

Peaceful, close, mother-and-daughter mood. Aspect ratio 4:3 landscape. No text, no signs, no logos.
```

---

## S5. SCENE-STABLES — Алина на конюшне в предгорьях

- **Слот:** A1 · can (`screen-a1-can`), Текст 1 — после правки партии 1 («My daughter can ride a horse», сейчас там «can drive»; встраивать вместе с партией 1).
- **Сезон:** осень (A1).
- **Файл:** `scene-stables.jpg`, 4:3.
- **Приложить (по порядку):** `out/cast-daughter.jpg`, `out/cast-karolina.jpg`, `out/old/cast-karolina-v1.jpg` (последний — только стиль).

```
STYLE: warm flat illustration with subtle grain texture, soft shapes, clean dark-navy outlines (#1C2430), gentle shading, mid-century storybook feel; calm and friendly, not cartoonish, not anime, not photorealistic, not 3D. Palette: warm off-white (#F7F4EE), lavender violet (#7C6FE0), sage green (#2E9E6B), raspberry (#C2447E), warm amber (#DC9A2E), teal (#2F9C93), soft sky blue; no neon colours, no pure black backgrounds. People have natural proportions, realistic body types, expressive but simple faces. Setting: Almaty, Kazakhstan — snowy peaks of the Trans-Ili Alatau always visible behind the city, poplars, small private houses with gardens. NO text of any kind: no letters, words, numbers, logos, brand marks, signs, shop names, price tags, screens with writing, licence plates or clock digits; signs may exist only as blank coloured shapes; clothes have no prints or logos. Opaque background.

Scene in the STYLE above, aspect ratio 4:3 landscape. Characters from the attached sheets: ALINA (16, her tall teenage daughter, long dark-blonde hair); KAROLINA (39, woman with long honey-blonde balayage hair). The attached character sheets show the people in this scene: keep their faces, hair, age and body exactly as on the sheets (clothes may change as described). The LAST attached image is only a style reference: take only the drawing style and palette from it, not the face, not the layout, not the content. Only these characters from the sheets appear; all other people are strangers.

A small riding stable in the green foothills just outside Almaty, a soft golden autumn afternoon. Wooden fence, a sand riding arena, a low wooden stable building with open doors, haystacks. The snowy mountains rise right behind. Camera outside the arena fence at the height of a person, looking into the arena.

- ALINA (from the sheet) in her HORSE RIDING outfit (beige breeches, tall brown boots, navy riding jacket, black helmet) rides the calm chestnut horse with a white blaze at a gentle trot in the middle of the arena, upright, confident, concentrated.
- KAROLINA (from the sheet), in jeans and a light quilted jacket, leans on the fence in the foreground-left, watching proudly, phone in hand, not filming, just smiling.
- A riding instructor (a Kazakh man of about 45 in a padded vest and cap, a stranger) stands in the arena centre.

Calm, proud mood. Aspect ratio 4:3 landscape. No text, no signs, no logos, no numbers.
```

---

## S6. SCENE-MORNING — Утро дома: завтрак, кошка, собака во дворе (планировка — канон)

- **Слот:** A1 · imperatives (`screen-a1-imperatives`), Текст 1: «Before I leave for a client meeting, I always give quick instructions at home».
- **Сезон:** осень (A1).
- **Файл:** `scene-morning.jpg`, 4:3.
- **Приложить (по порядку):** `out/cast-karolina.jpg`, `out/cast-son.jpg`, `out/cast-daughter.jpg`, `out/old/cast-karolina-v1.jpg` (последний — только стиль).

```
STYLE: warm flat illustration with subtle grain texture, soft shapes, clean dark-navy outlines (#1C2430), gentle shading, mid-century storybook feel; calm and friendly, not cartoonish, not anime, not photorealistic, not 3D. Palette: warm off-white (#F7F4EE), lavender violet (#7C6FE0), sage green (#2E9E6B), raspberry (#C2447E), warm amber (#DC9A2E), teal (#2F9C93), soft sky blue; no neon colours, no pure black backgrounds. People have natural proportions, realistic body types, expressive but simple faces. Setting: Almaty, Kazakhstan — snowy peaks of the Trans-Ili Alatau always visible behind the city, poplars, small private houses with gardens. NO text of any kind: no letters, words, numbers, logos, brand marks, signs, shop names, price tags, screens with writing, licence plates or clock digits; signs may exist only as blank coloured shapes; clothes have no prints or logos. Opaque background.

Scene in the STYLE above, aspect ratio 4:3 landscape. Characters from the attached sheets: KAROLINA (39, woman with long honey-blonde balayage hair); RAFAEL (8, her son, short messy brown hair); ALINA (16, her tall teenage daughter, long dark-blonde hair). The attached character sheets show the people in this scene: keep their faces, hair, age and body exactly as on the sheets (clothes may change as described). The LAST attached image is only a style reference: take only the drawing style and palette from it, not the face, not the layout, not the content. Only these characters from the sheets appear; all other people are strangers.

The open-plan kitchen-living room of a small one-storey private house in Almaty, an early October morning before work and school. CAMERA: standing in the open front door at eye level, looking straight into the room. Layout, exactly:
- The RIGHT wall: a long straight row of kitchen units along the whole wall (light wood fronts, a worktop, a hob, a sink, a lavender kettle, a coffee machine), with a window above the sink.
- The LEFT wall: a soft sage-green sofa against the wall and, in front of it, a wooden dining table with chairs. Just to the left of the front door (very near the camera, at the left edge) a closed white door to the shower room. Further along the left wall, an open doorway to the next room (a glimpse of a fold-out sofa inside).
- The FAR wall facing the camera: a large window with a glass door to the yard.

People:
- RAFAEL (from the sheet) in his EVERYDAY clothes and ALINA (from the sheet) in her EVERYDAY clothes sit at the dining table on the left, having breakfast: porridge, toast, tea; Rafael's school backpack on a chair, Alina glancing at her phone (blank screen, no writing).
- KAROLINA (from the sheet), already in her WORK outfit, stands at the kitchen units on the right with a cup of coffee, turned towards the children, giving instructions with a raised finger and a warm smile.
- A fluffy grey-and-white cat curled up asleep on the sofa.

Through the far window and glass door: the yard — a large calm light-fawn Central Asian shepherd dog sitting by his wooden kennel near a green metal gate, an apple tree with red apples, a light-grey estate car by the gate (no badge, no number plate), golden poplars and the snowy mountains beyond the fence.

Simple, cosy, lived-in home. Busy but warm family morning. Aspect ratio 4:3 landscape. No text, no clock digits, no labels, no logos.
```

---

## S7. SCENE-OFFICE — Каролина в офисе за столом

- **Слот:** A1 · this / that (`screen-a1-demonstratives`), Текст 1: «Let me show you my desk. This laptop is new…» (офис на пятом этаже — A1 prepositions).
- **Сезон:** осень (A1).
- **Файл:** `scene-office.jpg`, 4:3.
- **Приложить (по порядку):** `out/cast-karolina.jpg`, `out/old/cast-karolina-v1.jpg` (последний — только стиль).

```
STYLE: warm flat illustration with subtle grain texture, soft shapes, clean dark-navy outlines (#1C2430), gentle shading, mid-century storybook feel; calm and friendly, not cartoonish, not anime, not photorealistic, not 3D. Palette: warm off-white (#F7F4EE), lavender violet (#7C6FE0), sage green (#2E9E6B), raspberry (#C2447E), warm amber (#DC9A2E), teal (#2F9C93), soft sky blue; no neon colours, no pure black backgrounds. People have natural proportions, realistic body types, expressive but simple faces. Setting: Almaty, Kazakhstan — snowy peaks of the Trans-Ili Alatau always visible behind the city, poplars, small private houses with gardens. NO text of any kind: no letters, words, numbers, logos, brand marks, signs, shop names, price tags, screens with writing, licence plates or clock digits; signs may exist only as blank coloured shapes; clothes have no prints or logos. Opaque background.

Scene in the STYLE above, aspect ratio 4:3 landscape. Characters from the attached sheets: KAROLINA (39, woman with long honey-blonde balayage hair). The attached character sheets show the people in this scene: keep their faces, hair, age and body exactly as on the sheets (clothes may change as described). The LAST attached image is only a style reference: take only the drawing style and palette from it, not the face, not the layout, not the content. Only these characters from the sheets appear; all other people are strangers.

A modern open-plan office on the fifth floor of a business centre in Almaty, a sunny autumn morning. Camera at eye level in front of her desk, slightly to the side, so we see her, the desk and the big window behind her.

- KAROLINA (from the sheet) in her WORK outfit sits at her desk, turned towards the viewer, smiling, as if showing her workspace; one hand rests on a new silver laptop (the screen faces away from us).
- On the desk: a neat stack of reports in folders on the left, an old phone in the corner, a pen holder with one favourite pen, a small plant, a cup of coffee. A shelf behind with blank folders.
- The big window behind her shows the city from above: tree tops in autumn colours, low roofs, and the snowy Trans-Ili Alatau across the horizon.
- Two colleagues far in the background at their desks (small, strangers).

Calm, organised, confident mood. Aspect ratio 4:3 landscape. No text, no writing on folders or screens, no logos.
```

---

## S8. WORLD-MAP — Карта мира Каролины

- **Файл:** `world-map.jpg`, 16:9, альбомная.
- **Приложить:** `out/old/cast-karolina-v1.jpg` (только стиль). Листы героев не нужны.
- **Место → где на картинке** (x / y в процентах от левого верхнего угла, для меток HTML; после генерации сверить по факту и поправить):

| Место | Где | x / y, % |
|---|---|---|
| конюшня | справа вверху, предгорья | 78 / 22 |
| озеро и тропа | вверху по центру | 52 / 15 |
| город, бизнес-центр офиса | левый край, середина | 8 / 45 |
| торговый центр с кинотеатром | слева от центра, внизу | 26 / 72 |
| аптека-клиент | по центру, внизу | 50 / 80 |
| школа | слева от центра, середина | 33 / 45 |
| футбольное поле | центр | 50 / 52 |
| бассейн | справа внизу | 84 / 80 |
| фитнес-клуб | справа от центра, внизу | 68 / 72 |
| дом героини | справа от центра, середина | 68 / 42 |

```
STYLE: warm flat illustration with subtle grain texture, soft shapes, clean dark-navy outlines (#1C2430), gentle shading, mid-century storybook feel; calm and friendly, not cartoonish, not anime, not photorealistic, not 3D. Palette: warm off-white (#F7F4EE), lavender violet (#7C6FE0), sage green (#2E9E6B), raspberry (#C2447E), warm amber (#DC9A2E), teal (#2F9C93), soft sky blue; no neon colours, no pure black backgrounds. People have natural proportions, realistic body types, expressive but simple faces. Setting: Almaty, Kazakhstan — snowy peaks of the Trans-Ili Alatau always visible behind the city, poplars, small private houses with gardens. NO text of any kind: no letters, words, numbers, logos, brand marks, signs, shop names, price tags, screens with writing, licence plates or clock digits; signs may exist only as blank coloured shapes; clothes have no prints or logos. Opaque background.

The attached image is only a style reference: take only the drawing style and palette from it, not the people and not the layout.

Illustrated picture map of a fictional quiet suburb of private houses on the eastern edge of Almaty, Kazakhstan, along a country highway that leads out of the city. Aspect ratio 16:9 landscape. Bird's-eye view from a high angle (about 45 degrees), like a cosy storybook map. Buildings are small 3D houses so each place is recognisable by its shape. Only a few tiny people and cars. Inspired by real suburbs, but no recognisable real buildings and no real names. No text, no labels, no numbers, no street names, no compass letters, no logos.

ORIENTATION: south is at the TOP. The mountains are a backdrop across the WHOLE top edge: a long range of the Trans-Ili Alatau with snowy peaks, dark spruce forest and green foothills below. The city is to the LEFT (west). A two-lane highway with poplars on both sides enters from the left edge at mid-height and runs gently down to the lower-right corner, leaving the city.

Place these buildings exactly, using a 3 x 3 grid (left / centre / right, top / middle / bottom); approximate centre of each in percent of width and height from the top-left corner:
1. FOOTHILLS, top-right (x 78%, y 22%): a small riding stable — a low wooden stable, a sand arena with a fence, two horses.
2. FOOTHILLS, top-centre (x 52%, y 15%): a small mountain lake among spruce trees; a thin dotted walking trail runs from the stable down to the houses.
3. LEFT EDGE, middle (x 8%, y 45%): the city side — a few tall modern buildings, one of them a glass-and-stone business centre with many floors; the highway starts here.
4. LEFT-CENTRE, bottom (x 26%, y 72%): a shopping mall by the highway with a big flat roof and a large blank cinema facade; a car park.
5. CENTRE, bottom (x 50%, y 80%): a small one-storey pharmacy by the highway with a green-cross shape on a blank sign board (no letters).
6. CENTRE-LEFT, middle (x 33%, y 45%): a school — a long three-storey light-amber building with big windows and a schoolyard.
7. CENTRE, middle (x 50%, y 52%): an outdoor football pitch with green artificial grass and two goals, next to the school.
8. RIGHT, bottom (x 84%, y 80%): an indoor swimming pool — a low building with a curved glass roof showing turquoise water.
9. CENTRE-RIGHT, bottom (x 68%, y 72%): a fitness club — a modern two-storey building with big windows.
10. CENTRE-RIGHT, middle (x 68%, y 42%): THE HEROINE'S HOUSE — a small one-storey private house with a pitched roof, a yard with an apple tree, a green metal gate, a large light-fawn dog by a kennel, a light-grey estate car by the gate. It stands on a quiet street of other private houses with gardens, slightly closer to the foothills than the highway; make it a little more detailed than the other houses, but the same size.

Between the places: quiet streets of small private houses with gardens and fences, poplars, aryks (small irrigation ditches), apple trees. Draw each listed place only once. Season: golden autumn, warm late-afternoon light. Calm, readable, uncluttered. Absolutely no text anywhere.
```

---

# Сцены, вторая пачка: S9–S18 (с 07.12)

Приоритет — A1 и A2 и офисная линия Speaking/Talk. Формат и правило те же: листы героев, **последним** — `out/old/cast-karolina-v1.jpg` (только стиль). Сцены дома — строго по планировке «Дом изнутри» (`design/world/plan.md`, раздел 0), она вставлена в промпт. Люди не с листов (Зарина, коллеги, закупщик, ассистентка) описаны в промпте словами.

| S# | Сцена | Слот | Файл | Встраивать |
|---|---|---|---|---|
| S9 | Вечер без света, свечи | A2 · Past Continuous (`screen-past-continuous`) | `blackout.jpg` | сразу |
| S10 | Кино с Рафаэлем | Talk TK3 «Weekends and plans» | `cinema.jpg` | после партии 5 (Speaking/Talk: в диалоге сейчас Mia / Jack) |
| S11 | Фитнес-клуб с подругой Зариной | Talk TK3 | `fitness.jpg` | сразу |
| S12 | Конференция в Астане: стенд компании | A2 · Future Continuous (`screen-future-continuous`) | `astana-conference.jpg` | сразу |
| S13 | Новогодняя ночь с детьми | A2 · Future Continuous (`screen-future-continuous`) | `new-year.jpg` | сразу (картинка к тексту про салют; рамка — в партии 2) |
| S14 | Встреча с закупщиком сети в переговорной | Speaking «Meeting a client» (`client`) | `client-meeting.jpg` | сразу (на картинке отрасль не видна; реплики правит партия 5) |
| S15 | Звонок в офис клиента | Speaking «Calling a client's office» (`call`) | `phone-call.jpg` | сразу (фамилия и компания в репликах — партия 5) |
| S16 | Алина собирает учебники в библиотеку | A1 · question words (`screen-a1-questionwords`) | `alina-books.jpg` | сразу (подругу на картинке не показываем; её имя правит партия 1) |
| S17 | Август в горах: ужин у костра и звёзды | A2 · Past Simple (`screen-past-simple`) | `august-trip.jpg` | сразу |
| S18 | В супермаркете с Алиной | A1 · plurals (`screen-a1-plurals`) | `supermarket.jpg` | сразу (говорящие A/B станут Каролиной и Алиной в партии 1; на картинке имён нет) |

## S9. SCENE-BLACKOUT — Вечер без света, свечи

- **Слот:** A2 · Past Continuous (`screen-past-continuous`), Текст 1: «the electricity suddenly went off while we were having dinner… looking for candles… my son was telling jokes».
- **Встраивать:** сразу.
- **Сезон:** зима (A2).
- **Файл:** `blackout.jpg`, 4:3.
- **Приложить (по порядку):** `out/cast-karolina.jpg`, `out/cast-son.jpg`, `out/cast-daughter.jpg`, `out/old/cast-karolina-v1.jpg` (последний — только стиль).

```
STYLE: warm flat illustration with subtle grain texture, soft shapes, clean dark-navy outlines (#1C2430), gentle shading, mid-century storybook feel; calm and friendly, not cartoonish, not anime, not photorealistic, not 3D. Palette: warm off-white (#F7F4EE), lavender violet (#7C6FE0), sage green (#2E9E6B), raspberry (#C2447E), warm amber (#DC9A2E), teal (#2F9C93), soft sky blue; no neon colours, no pure black backgrounds. People have natural proportions, realistic body types, expressive but simple faces. Setting: Almaty, Kazakhstan — snowy peaks of the Trans-Ili Alatau always visible behind the city, poplars, small private houses with gardens. NO text of any kind: no letters, words, numbers, logos, brand marks, signs, shop names, price tags, screens with writing, licence plates or clock digits; signs may exist only as blank coloured shapes; clothes have no prints or logos. Opaque background.

Scene in the STYLE above, aspect ratio 4:3 landscape. Characters from the attached sheets: KAROLINA (39, woman with long honey-blonde balayage hair); RAFAEL (8, her son, short messy brown hair); ALINA (16, her tall teenage daughter, long dark-blonde hair). The attached character sheets show the people in this scene: keep their faces, hair, age and body exactly as on the sheets (clothes may change as described). The LAST attached image is only a style reference: take only the drawing style and palette from it, not the face, not the layout, not the content. Only these characters from the sheets appear; all other people are strangers.

HOUSE LAYOUT (fixed for every home scene): a small one-storey house. The front door opens straight into an open-plan kitchen-living room. Seen from the front door: along the whole RIGHT wall a long straight row of kitchen units (light wood fronts, worktop, hob, sink, lavender kettle); along the LEFT wall a sage-green sofa and, in front of it, a wooden dining table with chairs; just left of the front door a closed white door to the shower room; further along the left wall an open doorway to a walk-through living room; on the FAR wall a large window and a glass door to the yard.

A winter evening at home during a power cut. CAMERA: standing in the open front door at eye level, looking straight into the kitchen-living room (layout above). The room is dark except for warm candlelight: three candles in jars on the dining table on the left and the cold blue glow of snow outside the far window.

- ALINA (from the sheet) in her EVERYDAY hoodie sits at the dining table on the left, laughing, holding a candle jar a little higher.
- RAFAEL (from the sheet) kneels on a chair at the table, arms spread, telling a funny story with a big grin; plates with half-eaten dinner in front of them.
- KAROLINA (from the sheet) in a soft lavender home sweater and jeans stands at the kitchen units on the right, searching in an open drawer with one hand and holding a small flashlight in the other; she is laughing too.
- The fluffy grey-and-white cat sits on the sofa, eyes shining in the dark.
- Through the far window: the snowy yard in moonlight, the dark shape of the kennel, the neighbours' houses also dark, white mountains under the night sky.

Cosy, funny, warm family moment in the dark. Aspect ratio 4:3 landscape. No text, no clock digits, no logos.
```

---

## S10. SCENE-CINEMA — Кино с Рафаэлем

- **Слот:** Talk TK3 «Weekends and plans», диалог «Планы на выходные» (поход в кино в субботу днём).
- **Встраивать:** после партии 5 (Speaking/Talk: в диалоге сейчас Mia / Jack).
- **Сезон:** осень (Talk, блок 1).
- **Файл:** `cinema.jpg`, 4:3.
- **Приложить (по порядку):** `out/cast-karolina.jpg`, `out/cast-son.jpg`, `out/old/cast-karolina-v1.jpg` (последний — только стиль).

```
STYLE: warm flat illustration with subtle grain texture, soft shapes, clean dark-navy outlines (#1C2430), gentle shading, mid-century storybook feel; calm and friendly, not cartoonish, not anime, not photorealistic, not 3D. Palette: warm off-white (#F7F4EE), lavender violet (#7C6FE0), sage green (#2E9E6B), raspberry (#C2447E), warm amber (#DC9A2E), teal (#2F9C93), soft sky blue; no neon colours, no pure black backgrounds. People have natural proportions, realistic body types, expressive but simple faces. Setting: Almaty, Kazakhstan — snowy peaks of the Trans-Ili Alatau always visible behind the city, poplars, small private houses with gardens. NO text of any kind: no letters, words, numbers, logos, brand marks, signs, shop names, price tags, screens with writing, licence plates or clock digits; signs may exist only as blank coloured shapes; clothes have no prints or logos. Opaque background.

Scene in the STYLE above, aspect ratio 4:3 landscape. Characters from the attached sheets: KAROLINA (39, woman with long honey-blonde balayage hair); RAFAEL (8, her son, short messy brown hair). The attached character sheets show the people in this scene: keep their faces, hair, age and body exactly as on the sheets (clothes may change as described). The LAST attached image is only a style reference: take only the drawing style and palette from it, not the face, not the layout, not the content. Only these characters from the sheets appear; all other people are strangers.

A modern cinema hall on a Saturday afternoon. CAMERA: in the row in front, low, turned back towards the audience, so we see Karolina and Rafael from the front, lit by the screen light; the big screen itself is behind the camera (we only see its blue-white glow on their faces).

- RAFAEL (from the sheet) in a plain navy T-shirt sits in a big dark recliner seat, leaning forward, eyes wide, mouth half open, a large paper bucket of popcorn on his knees (plain, no print).
- KAROLINA (from the sheet) in a light quilted jacket over a burgundy sweater sits next to him on the right, not watching the film but smiling at her son, a paper cup with a straw in her hand.
- Dark rows of seats around them, a few other people far behind (small, strangers), soft blue light beams.

Warm, funny mother-and-son moment. Aspect ratio 4:3 landscape. No text, no seat numbers, no logos, no prints on the popcorn.
```

---

## S11. SCENE-FITNESS — Фитнес-клуб с подругой Зариной

- **Слот:** Talk TK3, ролевая игра «Договориться о встрече» («суббота утро — спортзал»); Speaking «Plans for the weekend» (звонок подруге).
- **Встраивать:** сразу.
- **Сезон:** осень (Talk, блок 1).
- **Файл:** `fitness.jpg`, 4:3.
- **Приложить (по порядку):** `out/cast-karolina.jpg`, `out/old/cast-karolina-v1.jpg` (последний — только стиль).

```
STYLE: warm flat illustration with subtle grain texture, soft shapes, clean dark-navy outlines (#1C2430), gentle shading, mid-century storybook feel; calm and friendly, not cartoonish, not anime, not photorealistic, not 3D. Palette: warm off-white (#F7F4EE), lavender violet (#7C6FE0), sage green (#2E9E6B), raspberry (#C2447E), warm amber (#DC9A2E), teal (#2F9C93), soft sky blue; no neon colours, no pure black backgrounds. People have natural proportions, realistic body types, expressive but simple faces. Setting: Almaty, Kazakhstan — snowy peaks of the Trans-Ili Alatau always visible behind the city, poplars, small private houses with gardens. NO text of any kind: no letters, words, numbers, logos, brand marks, signs, shop names, price tags, screens with writing, licence plates or clock digits; signs may exist only as blank coloured shapes; clothes have no prints or logos. Opaque background.

Scene in the STYLE above, aspect ratio 4:3 landscape. Characters from the attached sheets: KAROLINA (39, woman with long honey-blonde balayage hair). The attached character sheets show the people in this scene: keep their faces, hair, age and body exactly as on the sheets (clothes may change as described). The LAST attached image is only a style reference: take only the drawing style and palette from it, not the face, not the layout, not the content. Only these characters from the sheets appear; all other people are strangers.

A bright modern fitness club on a Saturday morning. Big windows along the left wall with golden autumn poplars and the snowy mountains outside. CAMERA: at chest height in the middle of the gym floor, a little to the side, looking towards the windows.

- KAROLINA (from the sheet) in her SPORT outfit (dark leggings, plain teal sports top, hair in a high ponytail) does a side plank on a lavender mat in the foreground, focused but smiling.
- Next to her on a second mat, her friend ZARINA — a Kazakh woman of about 37, athletic, black hair in a high ponytail, dark eyes, a plain raspberry sports top and black leggings (she is NOT on the character sheet; draw her as described) — is in the same plank, laughing and saying something to Karolina.
- Dumbbells on a rack, a water bottle and a towel on the floor, two or three other people far away (small, strangers).

Energetic, friendly mood. Aspect ratio 4:3 landscape. No text, no numbers on weights, no logos.
```

---

## S12. SCENE-ASTANA — Конференция в Астане: стенд компании

- **Слот:** A2 · Future Continuous (`screen-future-continuous`), Текст 1: «checking in at the registration desk… My colleagues will be setting up our booth while I am preparing my slides».
- **Встраивать:** сразу.
- **Сезон:** зима (A2).
- **Файл:** `astana-conference.jpg`, 4:3.
- **Приложить (по порядку):** `out/cast-karolina.jpg`, `out/old/cast-karolina-v1.jpg` (последний — только стиль).

```
STYLE: warm flat illustration with subtle grain texture, soft shapes, clean dark-navy outlines (#1C2430), gentle shading, mid-century storybook feel; calm and friendly, not cartoonish, not anime, not photorealistic, not 3D. Palette: warm off-white (#F7F4EE), lavender violet (#7C6FE0), sage green (#2E9E6B), raspberry (#C2447E), warm amber (#DC9A2E), teal (#2F9C93), soft sky blue; no neon colours, no pure black backgrounds. People have natural proportions, realistic body types, expressive but simple faces. Setting: Almaty, Kazakhstan — snowy peaks of the Trans-Ili Alatau always visible behind the city, poplars, small private houses with gardens. NO text of any kind: no letters, words, numbers, logos, brand marks, signs, shop names, price tags, screens with writing, licence plates or clock digits; signs may exist only as blank coloured shapes; clothes have no prints or logos. Opaque background.

Scene in the STYLE above, aspect ratio 4:3 landscape. Characters from the attached sheets: KAROLINA (39, woman with long honey-blonde balayage hair). The attached character sheets show the people in this scene: keep their faces, hair, age and body exactly as on the sheets (clothes may change as described). The LAST attached image is only a style reference: take only the drawing style and palette from it, not the face, not the layout, not the content. Only these characters from the sheets appear; all other people are strangers.

A large modern conference hall in Astana, a winter morning before the opening. Through a huge glass wall at the back: a snowy city of modern towers under a pale blue sky, with a tall white tower crowned by a golden sphere in the distance. CAMERA: at eye level in the aisle in front of the company booth, looking at it straight on.

- The booth: sage-green and lavender panels (blank, no writing), a small counter with neat stacks of blank brochures and white product boxes, a tall plant, a screen showing only soft coloured shapes.
- KAROLINA (from the sheet) in her WORK outfit, a conference lanyard with a blank badge around her neck, stands at the counter with her laptop open, checking her slides one last time, concentrated.
- Two colleagues (strangers, not on the sheets): a Kazakh man of about 35 in a white shirt with rolled sleeves (MARAT) is fixing a panel; a Kazakh woman of about 32 with a black bob and a mustard cardigan (AIGERIM) is unpacking a box of brochures. Both are busy and cheerful.
- Other booths and a few early visitors in the background, small.

Busy, excited, professional mood. Aspect ratio 4:3 landscape. No text, no logos, no writing on badges, panels or screens.
```

---

## S13. SCENE-NEWYEAR — Новогодняя ночь с детьми

- **Слот:** A2 · Future Continuous (`screen-future-continuous`), Текст 2 «Культура — новогодняя ночь в городе» (рамку «Каролина с детьми смотрит салют» добавит партия 2).
- **Встраивать:** сразу (картинка к тексту про салют; рамка — в партии 2).
- **Сезон:** зима (A2).
- **Файл:** `new-year.jpg`, 4:3.
- **Приложить (по порядку):** `out/cast-karolina.jpg`, `out/cast-son.jpg`, `out/cast-daughter.jpg`, `out/old/cast-karolina-v1.jpg` (последний — только стиль).

```
STYLE: warm flat illustration with subtle grain texture, soft shapes, clean dark-navy outlines (#1C2430), gentle shading, mid-century storybook feel; calm and friendly, not cartoonish, not anime, not photorealistic, not 3D. Palette: warm off-white (#F7F4EE), lavender violet (#7C6FE0), sage green (#2E9E6B), raspberry (#C2447E), warm amber (#DC9A2E), teal (#2F9C93), soft sky blue; no neon colours, no pure black backgrounds. People have natural proportions, realistic body types, expressive but simple faces. Setting: Almaty, Kazakhstan — snowy peaks of the Trans-Ili Alatau always visible behind the city, poplars, small private houses with gardens. NO text of any kind: no letters, words, numbers, logos, brand marks, signs, shop names, price tags, screens with writing, licence plates or clock digits; signs may exist only as blank coloured shapes; clothes have no prints or logos. Opaque background.

Scene in the STYLE above, aspect ratio 4:3 landscape. Characters from the attached sheets: KAROLINA (39, woman with long honey-blonde balayage hair); RAFAEL (8, her son, short messy brown hair); ALINA (16, her tall teenage daughter, long dark-blonde hair). The attached character sheets show the people in this scene: keep their faces, hair, age and body exactly as on the sheets (clothes may change as described). The LAST attached image is only a style reference: take only the drawing style and palette from it, not the face, not the layout, not the content. Only these characters from the sheets appear; all other people are strangers.

New Year's Eve at midnight in the snowy yard of a small private house in Almaty. CAMERA: behind the three of them at the back door of the house, slightly above, so we see them from behind and three-quarter, and the sky in front of them.

- KAROLINA (from the sheet) in a long warm coat and a knitted hat, one arm around RAFAEL (from the sheet), who is in a puffy winter jacket and hat, pointing up at the sky, jumping with joy.
- ALINA (from the sheet) in a winter jacket and scarf stands on the other side, holding up a sparkler, smiling.
- Above the dark city: colourful fireworks over the rooftops, and the moonlit white mountains behind.
- In the yard: fresh snow, the green metal gate, a large light-fawn Central Asian shepherd dog by his kennel looking up at the fireworks, an apple tree with fairy lights, warm light from the window behind them.

Magical, happy family moment. Aspect ratio 4:3 landscape. No text, no numbers, no logos.
```

---

## S14. SCENE-CLIENT-MEETING — Встреча с закупщиком сети в переговорной

- **Слот:** Speaking «Meeting a client» (`client`), Talk TK7 диалог «Встреча с закупщиком».
- **Встраивать:** сразу (на картинке отрасль не видна; реплики правит партия 5).
- **Сезон:** зима (Talk, блок 2).
- **Файл:** `client-meeting.jpg`, 4:3.
- **Приложить (по порядку):** `out/cast-karolina.jpg`, `out/old/cast-karolina-v1.jpg` (последний — только стиль).

```
STYLE: warm flat illustration with subtle grain texture, soft shapes, clean dark-navy outlines (#1C2430), gentle shading, mid-century storybook feel; calm and friendly, not cartoonish, not anime, not photorealistic, not 3D. Palette: warm off-white (#F7F4EE), lavender violet (#7C6FE0), sage green (#2E9E6B), raspberry (#C2447E), warm amber (#DC9A2E), teal (#2F9C93), soft sky blue; no neon colours, no pure black backgrounds. People have natural proportions, realistic body types, expressive but simple faces. Setting: Almaty, Kazakhstan — snowy peaks of the Trans-Ili Alatau always visible behind the city, poplars, small private houses with gardens. NO text of any kind: no letters, words, numbers, logos, brand marks, signs, shop names, price tags, screens with writing, licence plates or clock digits; signs may exist only as blank coloured shapes; clothes have no prints or logos. Opaque background.

Scene in the STYLE above, aspect ratio 4:3 landscape. Characters from the attached sheets: KAROLINA (39, woman with long honey-blonde balayage hair). The attached character sheets show the people in this scene: keep their faces, hair, age and body exactly as on the sheets (clothes may change as described). The LAST attached image is only a style reference: take only the drawing style and palette from it, not the face, not the layout, not the content. Only these characters from the sheets appear; all other people are strangers.

A meeting room in the head office of a pharmacy chain in Almaty, a winter morning. A window with snowy roofs and the white mountains. CAMERA: at the end of the table, at seated eye level, so we see both of them in profile facing each other across the table.

- KAROLINA (from the sheet) in her WORK outfit sits on the left, leaning slightly forward, showing a printed chart (only coloured bars, no writing) and a plain white product box, open laptop next to her (screen facing away). Confident, friendly.
- The BUYER — MR AKHMETOV, a Kazakh man of about 50 (a stranger, not on the sheets): grey at the temples, short neat hair, rimless glasses, a dark-grey suit with no tie, a strict but fair face — sits on the right, arms crossed, thinking, one eyebrow raised.
- On the table: two cups of tea, a notepad, a pen, a glass of water.

Focused negotiation, polite tension. Aspect ratio 4:3 landscape. No text, no logos, no writing on paper or boxes.
```

---

## S15. SCENE-CALL — Звонок в офис клиента

- **Слот:** Speaking «Calling a client's office» (`call`), Talk TK7 диалог «Звонок в офис клиента».
- **Встраивать:** сразу (фамилия и компания в репликах — партия 5).
- **Сезон:** конец зимы (Talk, блок 2).
- **Файл:** `phone-call.jpg`, 4:3.
- **Приложить (по порядку):** `out/cast-karolina.jpg`, `out/old/cast-karolina-v1.jpg` (последний — только стиль).

```
STYLE: warm flat illustration with subtle grain texture, soft shapes, clean dark-navy outlines (#1C2430), gentle shading, mid-century storybook feel; calm and friendly, not cartoonish, not anime, not photorealistic, not 3D. Palette: warm off-white (#F7F4EE), lavender violet (#7C6FE0), sage green (#2E9E6B), raspberry (#C2447E), warm amber (#DC9A2E), teal (#2F9C93), soft sky blue; no neon colours, no pure black backgrounds. People have natural proportions, realistic body types, expressive but simple faces. Setting: Almaty, Kazakhstan — snowy peaks of the Trans-Ili Alatau always visible behind the city, poplars, small private houses with gardens. NO text of any kind: no letters, words, numbers, logos, brand marks, signs, shop names, price tags, screens with writing, licence plates or clock digits; signs may exist only as blank coloured shapes; clothes have no prints or logos. Opaque background.

Scene in the STYLE above, aspect ratio 4:3 landscape. Characters from the attached sheets: KAROLINA (39, woman with long honey-blonde balayage hair). The attached character sheets show the people in this scene: keep their faces, hair, age and body exactly as on the sheets (clothes may change as described). The LAST attached image is only a style reference: take only the drawing style and palette from it, not the face, not the layout, not the content. Only these characters from the sheets appear; all other people are strangers.

A split picture divided vertically into two halves by a thin wavy line, like a storybook phone call.

LEFT HALF — KAROLINA (from the sheet) in her WORK outfit at her desk in an open-plan office on the fifth floor, a late-winter morning; behind her a big window with melting snow on the roofs and the white mountains. She holds her phone to her ear and spells something carefully, counting the letters on her fingers of her other hand; a notepad with only scribbles (no letters) in front of her.

RIGHT HALF — the reception of a pharmacy chain office: a young Kazakh woman of about 25 (a stranger, not on the sheets), the buyer's ASSISTANT, with a neat dark ponytail, a white blouse and a headset, sits at a reception desk, writing down a message on a sticky note (only lines, no letters), with a polite smile. Behind her, a closed door of a meeting room.

CAMERA: at eye level in both halves, each person in three-quarter view, turned slightly towards the centre line as if facing each other.

Friendly, professional mood. Aspect ratio 4:3 landscape. No text, no letters, no numbers, no logos.
```

---

## S16. SCENE-ALINA-BOOKS — Алина собирает учебники в библиотеку

- **Слот:** A1 · question words (`screen-a1-questionwords`), Текст 1: «Where are you going?» — «To the library, to study for my exam».
- **Встраивать:** сразу (подругу на картинке не показываем; её имя правит партия 1).
- **Сезон:** осень (A1).
- **Файл:** `alina-books.jpg`, 4:3.
- **Приложить (по порядку):** `out/cast-daughter.jpg`, `out/cast-karolina.jpg`, `out/old/cast-karolina-v1.jpg` (последний — только стиль).

```
STYLE: warm flat illustration with subtle grain texture, soft shapes, clean dark-navy outlines (#1C2430), gentle shading, mid-century storybook feel; calm and friendly, not cartoonish, not anime, not photorealistic, not 3D. Palette: warm off-white (#F7F4EE), lavender violet (#7C6FE0), sage green (#2E9E6B), raspberry (#C2447E), warm amber (#DC9A2E), teal (#2F9C93), soft sky blue; no neon colours, no pure black backgrounds. People have natural proportions, realistic body types, expressive but simple faces. Setting: Almaty, Kazakhstan — snowy peaks of the Trans-Ili Alatau always visible behind the city, poplars, small private houses with gardens. NO text of any kind: no letters, words, numbers, logos, brand marks, signs, shop names, price tags, screens with writing, licence plates or clock digits; signs may exist only as blank coloured shapes; clothes have no prints or logos. Opaque background.

Scene in the STYLE above, aspect ratio 4:3 landscape. Characters from the attached sheets: ALINA (16, her tall teenage daughter, long dark-blonde hair); KAROLINA (39, woman with long honey-blonde balayage hair). The attached character sheets show the people in this scene: keep their faces, hair, age and body exactly as on the sheets (clothes may change as described). The LAST attached image is only a style reference: take only the drawing style and palette from it, not the face, not the layout, not the content. Only these characters from the sheets appear; all other people are strangers.

HOUSE LAYOUT (fixed for every home scene): a small one-storey house. The front door opens straight into an open-plan kitchen-living room. Seen from the front door: along the whole RIGHT wall a long straight row of kitchen units (light wood fronts, worktop, hob, sink, lavender kettle); along the LEFT wall a sage-green sofa and, in front of it, a wooden dining table with chairs; just left of the front door a closed white door to the shower room; further along the left wall an open doorway to a walk-through living room; on the FAR wall a large window and a glass door to the yard.

A Saturday afternoon in October at home. CAMERA: standing in the open front door at eye level, looking straight into the kitchen-living room (layout above).

- ALINA (from the sheet) in her EVERYDAY outfit (wide light jeans, raspberry hoodie) stands at the dining table on the left, quickly packing a pile of thick textbooks, notebooks and a pencil case into her canvas tote bag; earphones around her neck, a bus card in her teeth.
- KAROLINA (from the sheet) in a soft lavender home sweater and jeans stands at the kitchen units on the right with a cup of tea, turned to her daughter, asking questions with a curious, amused smile.
- On the table: more books with blank covers, a highlighter, a mug.
- The fluffy grey-and-white cat lies on the sofa next to the open bag, trying to sit on a notebook.
- Through the far window: the sunny autumn yard with golden leaves, the dog by the kennel, the mountains.

Light, everyday mother-and-daughter moment. Aspect ratio 4:3 landscape. No text, no writing on books, no logos.
```

---

## S17. SCENE-AUGUST-TRIP — Август в горах: ужин у костра и звёзды

- **Слот:** A2 · Past Simple (`screen-past-simple`), Текст 1: «Last August, we went to the mountains… we cooked dinner outside and watched the stars».
- **Встраивать:** сразу.
- **Сезон:** лето — воспоминание (текст A2 о прошлом августе).
- **Файл:** `august-trip.jpg`, 4:3.
- **Приложить (по порядку):** `out/cast-karolina.jpg`, `out/cast-son.jpg`, `out/cast-daughter.jpg`, `out/old/cast-karolina-v1.jpg` (последний — только стиль).

```
STYLE: warm flat illustration with subtle grain texture, soft shapes, clean dark-navy outlines (#1C2430), gentle shading, mid-century storybook feel; calm and friendly, not cartoonish, not anime, not photorealistic, not 3D. Palette: warm off-white (#F7F4EE), lavender violet (#7C6FE0), sage green (#2E9E6B), raspberry (#C2447E), warm amber (#DC9A2E), teal (#2F9C93), soft sky blue; no neon colours, no pure black backgrounds. People have natural proportions, realistic body types, expressive but simple faces. Setting: Almaty, Kazakhstan — snowy peaks of the Trans-Ili Alatau always visible behind the city, poplars, small private houses with gardens. NO text of any kind: no letters, words, numbers, logos, brand marks, signs, shop names, price tags, screens with writing, licence plates or clock digits; signs may exist only as blank coloured shapes; clothes have no prints or logos. Opaque background.

Scene in the STYLE above, aspect ratio 4:3 landscape. Characters from the attached sheets: KAROLINA (39, woman with long honey-blonde balayage hair); RAFAEL (8, her son, short messy brown hair); ALINA (16, her tall teenage daughter, long dark-blonde hair). The attached character sheets show the people in this scene: keep their faces, hair, age and body exactly as on the sheets (clothes may change as described). The LAST attached image is only a style reference: take only the drawing style and palette from it, not the face, not the layout, not the content. Only these characters from the sheets appear; all other people are strangers.

A summer evening by a mountain lake far from the city, last August. CAMERA: at ground level a little behind the campfire, looking past the fire at the family and the lake, with the sky taking the upper half of the picture.

- KAROLINA (from the sheet) in jeans and a light fleece sits on a camping blanket, stirring a pot over a small campfire with a long spoon.
- RAFAEL (from the sheet), wrapped in a towel, wet hair after swimming, sits next to her eating from a bowl, pointing up at the stars.
- ALINA (from the sheet) in her HIKING outfit lies on her back on the blanket with her camera, taking a photo of the starry sky.
- Behind them: a still lake reflecting dark mountain ridges and the last orange light of sunset, the Milky Way and many stars above; a light-grey estate car (no badge, no number plate) parked on the grass, a small tent.

Calm, happy, nostalgic mood. Aspect ratio 4:3 landscape. No text, no logos, no number plates.
```

---

## S18. SCENE-SUPERMARKET — В супермаркете с Алиной

- **Слот:** A1 · plurals (`screen-a1-plurals`), диалог «в супермаркете»: «boxes of tea… tomatoes and potatoes… the children need new shoes».
- **Встраивать:** сразу (говорящие A/B станут Каролиной и Алиной в партии 1; на картинке имён нет).
- **Сезон:** осень (A1).
- **Файл:** `supermarket.jpg`, 4:3.
- **Приложить (по порядку):** `out/cast-karolina.jpg`, `out/cast-daughter.jpg`, `out/old/cast-karolina-v1.jpg` (последний — только стиль).

```
STYLE: warm flat illustration with subtle grain texture, soft shapes, clean dark-navy outlines (#1C2430), gentle shading, mid-century storybook feel; calm and friendly, not cartoonish, not anime, not photorealistic, not 3D. Palette: warm off-white (#F7F4EE), lavender violet (#7C6FE0), sage green (#2E9E6B), raspberry (#C2447E), warm amber (#DC9A2E), teal (#2F9C93), soft sky blue; no neon colours, no pure black backgrounds. People have natural proportions, realistic body types, expressive but simple faces. Setting: Almaty, Kazakhstan — snowy peaks of the Trans-Ili Alatau always visible behind the city, poplars, small private houses with gardens. NO text of any kind: no letters, words, numbers, logos, brand marks, signs, shop names, price tags, screens with writing, licence plates or clock digits; signs may exist only as blank coloured shapes; clothes have no prints or logos. Opaque background.

Scene in the STYLE above, aspect ratio 4:3 landscape. Characters from the attached sheets: KAROLINA (39, woman with long honey-blonde balayage hair); ALINA (16, her tall teenage daughter, long dark-blonde hair). The attached character sheets show the people in this scene: keep their faces, hair, age and body exactly as on the sheets (clothes may change as described). The LAST attached image is only a style reference: take only the drawing style and palette from it, not the face, not the layout, not the content. Only these characters from the sheets appear; all other people are strangers.

A bright supermarket in Almaty on an autumn evening after work. CAMERA: at eye level at the end of the vegetable aisle, looking along it.

- KAROLINA (from the sheet) in her WORK outfit with the blazer open pushes a shopping trolley with two boxes of tea (plain, no print), a bag of potatoes and a bunch of bananas; she is holding up two tomatoes and asking her daughter something.
- ALINA (from the sheet) in her EVERYDAY outfit stands next to the vegetable stand, choosing tomatoes into a paper bag and nodding, phone in her back pocket.
- Stands full of tomatoes, potatoes, apples, cucumbers, melons; at the end of the aisle a glimpse of a shoe rack in the next department.
- A few other shoppers far away (small, strangers).

Ordinary, friendly everyday moment. Aspect ratio 4:3 landscape. No text, no price tags, no labels, no logos.
```

---

## На будущее (не делать сейчас)

- **Партнёр.** Тему отношений пока не трогаем (канон, раздел 0). Если
  появится — один-два раза за курс, в горах или в кино, **лицом не
  показывать**: спиной или издалека, в кепке. Тогда нужен не лист героя,
  а описание фигуры для сцен: мужчина около 40, подтянутый, спортивный,
  короткие тёмные волосы. Фото-образец в `images/` — только для
  телосложения; лицо по нему не рисуем.
- **Машина** для уличных сцен: универсал светлого цвета (светло-серый
  металлик), без значков, без номеров. Марку хозяин уточнит, но рисовать
  её не будем.
- **Кошка и собака** (в запасе для картинок двора и дома, канон —
  `design/world/plan.md`, раздел 0): кошка Буся — пушистая серо-белая,
  в доме; собака Барс — крупная спокойная среднеазиатская овчарка
  светло-палевого окраса, во дворе у ворот. Отдельный лист не нужен:
  описание вставлять в карточку сцены.
- **Следующие карточки после листов:** семья вместе (дом, двор, горы на
  фоне) → сцены по текстам A1 (стол в офисе, утро с инструкциями детям,
  бассейн в субботу). Канон для них готов (`design/world/plan.md`, раздел 0).

---

## Поправки (в том же чате)

- **Образец стиля копируется целиком** (так вышло с Каролиной v2: почти повторила v1). Для лиц героев образец стиля прикладывать **последним** и писать: `Take only the drawing style from the last image, not the face.` В карточках сцен эта фраза уже в промпте.

- **Лицо не похоже:** `Make her face closer to the attached photos: same face shape, cheekbones, eyes and hair colour. Keep the style, clothes and layout.`
- **Слишком молодо/старо:** `She is about 38 / he is 8 / she is 16. Adjust the age, keep everything else.`
- **Стиль уплыл** (фото, 3D, аниме): `Redraw in the flat storybook illustration style described above. Keep the content.`
- **Появился текст или логотип:** `Remove all text, letters, numbers, logos and prints. Keep everything else the same.`
- **Скопирован фон фото:** `Plain warm off-white background only, no room, no cinema, no furniture.`
