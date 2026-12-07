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

Тёплая плоская иллюстрация, как в «Жалғау», но палитра — из цветов
самого английского приложения (фиолетовый A1, зелёный A2, малиновый B1,
янтарный, бирюзовый, чернильно-синий для линий). Так картинки будут
своими для этого курса и не перепутаются с казахским.

```
STYLE: warm flat illustration with subtle grain texture, soft shapes, clean dark-navy outlines (#1C2430), gentle shading, mid-century storybook feel; calm and friendly, not cartoonish, not anime, not photorealistic, not 3D. Palette: warm off-white background (#F7F4EE), lavender violet (#7C6FE0), sage green (#2E9E6B), raspberry (#C2447E), warm amber (#DC9A2E), teal (#2F9C93), soft sky blue; no neon colours, no pure black backgrounds. People have natural adult or child proportions, realistic body types, expressive but simple faces. Setting cues where they fit: Almaty, Kazakhstan — snowy peaks of the Trans-Ili Alatau behind the city, poplar-lined streets, small private houses with gardens. NO text of any kind: no letters, words, numbers, logos, brand marks or signs; clothes have no prints or logos.
```

---

## 1. CAST-KAROLINA — лист героини

- **Файл:** `cast-karolina.png`, 3:2, альбомный.
- **Приложить (Gemini):** `images/WhatsApp Image 2026-11-15 at 11.04.18.jpeg`
  (кино, лицо хорошо видно) и `images/WhatsApp Image 2026-10-25 at 14.59.54.jpeg`
  (лицо крупно). Третье фото (`…2026-10-12 at 18.14.37.jpeg`) — только
  если похожесть не выйдет: лицо там лучше всего, но одежда домашняя.
- **Кадр:** три фигуры одной женщины в ряд на чистом фоне — рабочий образ
  (анфас), выходной образ (три четверти), спортивный (в профиль) — и
  портрет головы крупно в правом верхнем углу.

```
STYLE: warm flat illustration with subtle grain texture, soft shapes, clean dark-navy outlines (#1C2430), gentle shading, mid-century storybook feel; calm and friendly, not cartoonish, not anime, not photorealistic, not 3D. Palette: warm off-white background (#F7F4EE), lavender violet (#7C6FE0), sage green (#2E9E6B), raspberry (#C2447E), warm amber (#DC9A2E), teal (#2F9C93), soft sky blue; no neon colours, no pure black backgrounds. People have natural adult proportions, realistic body types, expressive but simple faces. NO text of any kind: no letters, words, numbers, logos, brand marks or signs; clothes have no prints or logos.

Character reference sheet, aspect ratio 3:2 landscape, in the STYLE above. The attached photos show the real woman this character is based on: keep her face shape, eyes, eyebrows, nose, smile and hair as close as possible, but draw her in the illustration style, not as a photo. Do not copy the photo backgrounds, clothes or objects.

KAROLINA — a woman of about 38, a key account manager at a pharmaceutical company in Almaty, mother of two. Slim, fit and athletic (she does fitness and swims), medium height. Oval face with high, clearly defined cheekbones, narrow straight nose, thin lips with a calm, slightly ironic half-smile, blue-grey eyes, straight light-brown eyebrows, fair skin. Long straight hair below the shoulders, parted slightly to the side: darker ash-brown at the roots fading to honey-blonde lengths. Small gold hoop earrings, a thin gold chain necklace.

On a plain warm off-white background with a soft floor shadow, no scenery, no names, no labels. From left to right, full body, the same woman three times:
1. WORK, front view: tailored navy trousers, a cream silk blouse, an open sage-green blazer, low beige heels, a laptop bag on her shoulder, a phone in her hand.
2. WEEKEND, three-quarter view: light-blue jeans, a soft lavender knitted sweater, white sneakers, a light quilted jacket over her arm; hair loose.
3. SPORT, side view: dark leggings, a plain teal sports top, white trainers, hair in a high ponytail, a sports bag and a water bottle.
In the top-right corner: a large head-and-shoulders portrait of her, three-quarter view, calm half-smile.

Keep this face, hair and body in every later image.
```

---

## 2. CAST-SON — лист сына Рафаэля

- **Файл:** `cast-son.png`, 3:2.
- **Приложить (Gemini):** `images/WhatsApp Image 2026-11-15 at 11.04.18.jpeg`
  (мальчик слева) и `cast-karolina.png` (стиль; делать после карточки 1).
- **Кадр:** три фигуры мальчика в ряд — повседневный образ, футбольная
  форма, плавание — и портрет головы.

```
STYLE: warm flat illustration with subtle grain texture, soft shapes, clean dark-navy outlines (#1C2430), gentle shading, mid-century storybook feel; calm and friendly, not cartoonish, not anime, not photorealistic, not 3D. Palette: warm off-white background (#F7F4EE), lavender violet (#7C6FE0), sage green (#2E9E6B), raspberry (#C2447E), warm amber (#DC9A2E), teal (#2F9C93), soft sky blue; no neon colours, no pure black backgrounds. Natural child proportions, expressive but simple face. NO text of any kind: no letters, words, numbers, logos, brand marks or signs; clothes have no prints, logos or numbers.

Second character reference sheet, aspect ratio 3:2 landscape, in exactly the same style as the attached character sheet of the woman (KAROLINA). The attached photo shows the real boy this character is based on: he is the boy on the LEFT. Keep his face shape, eyes, eyebrows and hair as close as possible, in the illustration style. Ignore the woman in the photo, the cinema, the food and the T-shirt print.

RAFAEL — Karolina's son, 8 years old, a schoolboy who loves football, swimming and toy cars. Slim, a bit lanky for his age. Oval face, fair skin, brown eyes, straight dark eyebrows, a serious, slightly curious look that turns into a quick grin. Short brown hair, a little messy, with a short fringe falling onto the forehead. He resembles his mother a little.

On a plain warm off-white background with a soft floor shadow, no scenery, no names, no labels. From left to right, full body, the same boy three times:
1. EVERYDAY, front view: a plain navy T-shirt, light-grey joggers, white sneakers, a small school backpack.
2. FOOTBALL, three-quarter view: a plain sage-green football shirt and black shorts, no numbers, no logos, long socks, football boots, a football under his arm.
3. POOL, side view: dark swim shorts, a towel over his shoulders, swimming goggles pushed up on his head, wet hair.
In the top-right corner: a large head-and-shoulders portrait of him, three-quarter view, a small grin.

Keep this face, hair and body in every later image.
```

---

## 3. CAST-DAUGHTER — лист дочери Алины (без фото, пока «дженерик»)

- **Файл:** `cast-daughter.png`, 3:2.
- **Приложить (Gemini):** `cast-karolina.png` (стиль и сходство с мамой).
  Фото дочери нет: внешность только словами, со слов хозяина. Когда
  появится фото — перерисовать по этой же карточке, приложив его.
- **Кадр:** три фигуры — повседневный образ, верховая езда, горы.

```
STYLE: warm flat illustration with subtle grain texture, soft shapes, clean dark-navy outlines (#1C2430), gentle shading, mid-century storybook feel; calm and friendly, not cartoonish, not anime, not photorealistic, not 3D. Palette: warm off-white background (#F7F4EE), lavender violet (#7C6FE0), sage green (#2E9E6B), raspberry (#C2447E), warm amber (#DC9A2E), teal (#2F9C93), soft sky blue; no neon colours, no pure black backgrounds. Natural teenage proportions, expressive but simple face. NO text of any kind: no letters, words, numbers, logos, brand marks or signs; clothes have no prints or logos.

Third character reference sheet, aspect ratio 3:2 landscape, in exactly the same style as the attached character sheet of the woman (KAROLINA).

ALINA — Karolina's daughter, 16 years old, a high-school student who loves horse riding and hiking in the mountains and dreams of studying abroad. Tall for her age (about 172 cm), slim, long legs, good posture from riding. Her features are a mix of Kazakh and Slavic: softly almond-shaped dark-hazel eyes, gentle high cheekbones, a small straight nose, light skin with a warm tone. Long, slightly fair hair — light brown with natural golden-blonde streaks. A calm, confident, slightly reserved look. She resembles her mother a little (same cheekbones), but she is clearly her own person and clearly a teenager, not an adult.

On a plain warm off-white background with a soft floor shadow, no scenery, no names, no labels. From left to right, full body, the same girl three times:
1. EVERYDAY, front view: wide light jeans, an oversized raspberry hoodie, white sneakers, a canvas tote bag with books, earphones around her neck.
2. HORSE RIDING, three-quarter view: beige riding breeches, tall dark-brown riding boots, a fitted navy riding jacket, a black riding helmet in her hand, hair in a low braid. Next to her, a calm chestnut horse with a white blaze, plain tack without any marks.
3. HIKING, side view: sage-green trekking trousers, a light amber windbreaker, hiking boots, a small backpack, a camera on a strap.
In the top-right corner: a large head-and-shoulders portrait of her, three-quarter view.

Keep this face, hair and body in every later image.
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

- **Лицо не похоже:** `Make her face closer to the attached photos: same face shape, cheekbones, eyes and hair colour. Keep the style, clothes and layout.`
- **Слишком молодо/старо:** `She is about 38 / he is 8 / she is 16. Adjust the age, keep everything else.`
- **Стиль уплыл** (фото, 3D, аниме): `Redraw in the flat storybook illustration style described above. Keep the content.`
- **Появился текст или логотип:** `Remove all text, letters, numbers, logos and prints. Keep everything else the same.`
- **Скопирован фон фото:** `Plain warm off-white background only, no room, no cinema, no furniture.`
