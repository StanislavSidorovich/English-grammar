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

Эталон стиля — `out/cast-karolina-v1.jfif` (принят хабом 07.12): прикладывать его к каждой следующей карточке.

Тёплая плоская иллюстрация, как в «Жалғау», но палитра — из цветов
самого английского приложения (фиолетовый A1, зелёный A2, малиновый B1,
янтарный, бирюзовый, чернильно-синий для линий). Так картинки будут
своими для этого курса и не перепутаются с казахским.

```
STYLE: warm flat illustration with subtle grain texture, soft shapes, clean dark-navy outlines (#1C2430), gentle shading, mid-century storybook feel; calm and friendly, not cartoonish, not anime, not photorealistic, not 3D. Palette: warm off-white background (#F7F4EE), lavender violet (#7C6FE0), sage green (#2E9E6B), raspberry (#C2447E), warm amber (#DC9A2E), teal (#2F9C93), soft sky blue; no neon colours, no pure black backgrounds. People have natural adult or child proportions, realistic body types, expressive but simple faces. Setting cues where they fit: Almaty, Kazakhstan — snowy peaks of the Trans-Ili Alatau behind the city, poplar-lined streets, small private houses with gardens. NO text of any kind: no letters, words, numbers, logos, brand marks or signs; clothes have no prints or logos.
```

---

## 1. CAST-KAROLINA v2 — лист героини

- **Файл:** `cast-karolina.png`, 3:2, альбомный.
- **Эталон стиля:** `out/cast-karolina-v1.jfif` — первая версия (07.12):
  стиль, палитра, формат листа и «без текста» приняты, но героиня вышла
  на 28–30 лет и с круглым «кукольным» лицом. v1 не удалять: это образец
  стиля для всех следующих карточек.
- **Приложить (Gemini), в этом порядке:**
  1. `images/WhatsApp Image 2026-12-07 at 10.33.57.jpeg` — анфас, улыбка
     (свет через красно-синий зонт: цвет кожи на фото неверный);
  2. `images/WhatsApp Image 2026-10-12 at 18.14.37.jpeg` — анфас, светло;
  3. `images/daughter left part.jpeg` — ч/б коллаж, нужна **только правая
     половина**;
  4. `out/cast-karolina-v1.jfif` — образец стиля и раскладки листа.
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

- **Файл:** `cast-son.png`, 3:2.
- **Приложить (Gemini):** `images/WhatsApp Image 2026-11-15 at 11.04.18.jpeg`
  (мальчик слева) и `out/cast-karolina-v1.jfif` (образец стиля; когда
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

- **Файл:** `cast-daughter.png`, 3:2.
- **Приложить (Gemini):** `images/daughter left part.jpeg` — ч/б
  коллаж, нужна **только левая половина** (лицо Алины); и
  `out/cast-karolina-v1.jfif` (образец стиля; когда будет принят v2 — его).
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

- **Лицо не похоже:** `Make her face closer to the attached photos: same face shape, cheekbones, eyes and hair colour. Keep the style, clothes and layout.`
- **Слишком молодо/старо:** `She is about 38 / he is 8 / she is 16. Adjust the age, keep everything else.`
- **Стиль уплыл** (фото, 3D, аниме): `Redraw in the flat storybook illustration style described above. Keep the content.`
- **Появился текст или логотип:** `Remove all text, letters, numbers, logos and prints. Keep everything else the same.`
- **Скопирован фон фото:** `Plain warm off-white background only, no room, no cinema, no furniture.`
