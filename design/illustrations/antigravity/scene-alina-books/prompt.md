# SCENE-ALINA-BOOKS — Алина собирает учебники в библиотеку (Antigravity)

Та же карточка, что в `design/illustrations/gemini-cards.md` (раздел «Сцены, вторая пачка»). Слот в курсе: A1 · question words (`screen-a1-questionwords`), Текст 1: «Where are you going?» — «To the library, to study for my exam». Встраивать: сразу (подругу на картинке не показываем; её имя правит партия 1).

## Задача агенту

Сгенерируй одну картинку по промпту ниже, соотношение 4:3, альбомная. Открой и используй как образцы файлы (абсолютные пути, в этом порядке; последний — только образец стиля, лица с него не брать):

- `D:\docs\2. study\Claude\0. Claude code\3. grammer\English-grammar\design\illustrations\out\cast-daughter.jpg`
- `D:\docs\2. study\Claude\0. Claude code\3. grammer\English-grammar\design\illustrations\out\cast-karolina.jpg`
- `D:\docs\2. study\Claude\0. Claude code\3. grammer\English-grammar\design\illustrations\out\old\cast-karolina-v1.jpg`

Сохрани результат как `D:\docs\2. study\Claude\0. Claude code\3. grammer\English-grammar\design\illustrations\out\alina-books.jpg`; прежнюю версию с тем же именем перенеси в `D:\docs\2. study\Claude\0. Claude code\3. grammer\English-grammar\design\illustrations\out\archive`. Папку `out\old` не трогай. Ничего не коммить.

Проверь глазами: лица и возраст как на листах героев, нет текста, букв, цифр, вывесок и логотипов, стиль плоский (не фото, не 3D), планировка дома как в промпте (гарнитур справа, стол и диван слева от входа).

## Промпт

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
