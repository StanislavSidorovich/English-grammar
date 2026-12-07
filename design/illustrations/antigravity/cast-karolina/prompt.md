# CAST-KAROLINA v2 — лист героини (Antigravity)

Та же карточка, что в `design/illustrations/gemini-cards.md`, для агента
Antigravity. Фото в эту папку **не копировать**: `images/` вне git, репозиторий
публичный.

## Задача агенту

Сгенерируй одну картинку по промпту ниже, соотношение 3:2, альбомная.
Перед генерацией открой и используй как образцы файлы (абсолютные пути):

- `D:\docs\2. study\Claude\0. Claude code\3. grammer\English-grammar\images\WhatsApp Image 2026-12-07 at 10.33.57.jpeg` (анфас, улыбка; цвет кожи искажён зонтом — игнорировать)
- `D:\docs\2. study\Claude\0. Claude code\3. grammer\English-grammar\images\WhatsApp Image 2026-10-12 at 18.14.37.jpeg` (анфас, светло)
- `D:\docs\2. study\Claude\0. Claude code\3. grammer\English-grammar\images\daughter left part.jpeg` (ч/б коллаж: использовать ТОЛЬКО правую половину)
- `D:\docs\2. study\Claude\0. Claude code\3. grammer\English-grammar\design\illustrations\out\old\cast-karolina-v1.jpg` (v1: эталон стиля, раскладки, поз и одежды)

Необязательно, только если похожесть не вышла:

- `D:\docs\2. study\Claude\0. Claude code\3. grammer\English-grammar\images\WhatsApp Image 2026-12-07 at 10.09.47.jpeg`

Не использовать: WhatsApp Image 2026-10-25 at 14.59.54.jpeg и full_body_studio_refined_HD.jpg. Если результат опять моложе 39 или лицо круглое — поправки в gemini-cards.md, карточка 1.

Сохрани результат как `D:\docs\2. study\Claude\0. Claude code\3. grammer\English-grammar\design\illustrations\out\cast-karolina.jpg` (папку `out` создай, если её нет;
прежнюю версию с тем же именем перенеси в `D:\docs\2. study\Claude\0. Claude code\3. grammer\English-grammar\design\illustrations\out\archive`). Ничего не
коммить. Не сохраняй и не копируй исходные фото внутрь репозитория.

Проверь глазами перед сохранением: возраст совпадает, на картинке нет
текста, букв, цифр и логотипов, фон чистый, стиль плоский (не фото, не 3D).

## Промпт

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
