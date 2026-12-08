# Мир мамы · A1 · тексты для встраивания (13 тем)

Черновик от 07.12.2026 по `design/world-mom/plan.md` (§1 канон, §3 арка A1,
§4 слоты A1, §7 токены). `index.html` не трогали. Встраивает сессия, которая
делает механику двух миров.

**Как устроено.** У каждой темы два готовых `reading-block`: Текст 1 «Из
жизни» и Текст 3 диалог. Разметка — как у мира Karolina в той же теме:
`storytext` + кнопка + `ru-translation` + `why-note`; диалог — `dline` /
`speaker`, перевод строками через `<br>` (число строк = числу реплик).
Перевод Текста 1 идёт предложение в предложение, в том же порядке.

- **Атрибут `data-world="mom"`** на `reading-block` — предположение (план §0
  называет его первым вариантом). Если механика другая, заменить одним
  проходом.
- **Картинок нет:** у Karolina в 8 темах в Тексте 1 стоит `figure.scene-img`;
  в мире мамы блок без неё, пока нет сцен K9.
- **Крючок** — последние 1–2 предложения Текста 1, как требует §4 («каждый
  Текст 1 заканчивается крючком к следующей теме»). Отдельного элемента для
  крючка у Karolina нет, поэтому и здесь его нет; строка продублирована в
  шапке темы для сверки.
- **Задания и «Почему так».** Задания A1 у Karolina сюжетный текст не
  цитируют (там общие фразы). «Почему так» к Текстам 1 и 3 цитируют свои
  тексты — поэтому у каждого блока здесь свой `why-note`. Отдельно, по
  желанию хаба, — замены пунктов заданий, которые спорят с каноном мамы
  (*office*, *manager*, «дочери шестнадцать»): ответ (`data-answer`) тот же,
  меняются только слова вокруг пропуска.
- Тексты 2 и 4 не трогаем (рамки — в plan.md §6).

## Сводка

| # | Тема | id | Что заменяется в мире мамы | Крючок |
|---|---|---|---|---|
| 1 | to be | `a1-tobe` | Текст 1, Текст 3 (в лифте с Hannah); задания 1–5 — по желанию | «Ready for what? That is a secret — for now.» |
| 2 | have got | `a1-havegot` | Текст 1, Текст 3 (интервью внучки по видео); задания 1, 5, 6 — по желанию | «Has {{gdau}} got a passport? No, she hasn't. Not yet.» |
| 3 | articles | `a1-articles` | Текст 1 (кухня Айгуль), Текст 3 (кофейня) | «Two tickets. Check your phone!» |
| 4 | plurals | `a1-plurals` | Текст 1, Текст 3 (строительный рынок с {{nb.т}}) | «…{{gdau}}'s autumn holidays are in two weeks!» |
| 5 | pronouns | `a1-pronouns` | Текст 1 (кабинет → комната внучки), Текст 3 (образцы с Айгуль) | «It is our secret — mine and Aigul's.» |
| 6 | demonstratives | `a1-demonstratives` | Текст 1 (Зелёный базар), Текст 3 (продавец яблок) | «In the evening I show her the tickets. She screams.» |
| 7 | there is / are | `a1-thereis` | Текст 1 (билеты раскрыты), Текст 3 (касса Дворца); задания 1, 2 — по желанию | «There isn't a dress in {{gdau}}'s bag — only jeans.» |
| 8 | prepositions | `a1-prepositions` | Текст 1 (утро концерта), Текст 3 (где телефон); задание 1 — по желанию | «Where is my phone? The tickets are in it!» |
| 9 | question words | `a1-questionwords` | Текст 1 (вопросы внучки в такси), Текст 3 ({{son1}} в трамвае); задания 2, 5 — по желанию | человек со скрипкой у служебного входа |
| 10 | imperatives | `a1-imperatives` | Текст 1 (правила внучки + дорога скрипачу), Текст 3 (Stefan); задания 1, 2 — по желанию | «Look for me — second violin!» |
| 11 | can | `a1-can` | Текст 1 (кто что умеет, антракт), Текст 3 (тот самый вопрос внучки); задание 5 — по желанию | «Grandma, can I come to Europe with you?» |
| 12 | some / any | `a1-someany` | Текст 1 (ночь на кухне, ответ), Текст 3 ({{son1}} по видео); задание 3 — по желанию | «Summer. Europe. Me and {{gdau}}.» |
| 13 | past of be | `a1-pastbe` | Текст 1 (итоги), Текст 3 ({{nb.и}}); задания 1, 4 — по желанию | крючок A1 → A2: «English for travellers» |

Говорящие в диалогах: Hannah, Aigul, {{nb}} (соседка, публично Vera), Stefan — по канону §1; без имён —
Barista, Seller, Cashier. Регистр в русских переводах: «вы» — с продавцом,
кассиром, бариста, Stefan; с Hannah при первой встрече тоже «вы»
(informal-polite); семья, соседка ({{nb}}), Айгуль — «ты». Соседка лет на десять старше героини, но давняя подруга и соседка — тоже «ты», последовательно во всех темах (4, 13); уважение — в тоне, не в местоимении.

---

## 1. to be · `a1-tobe`

Сентябрь. Знакомство: 7-й этаж, семья в четырёх странах.
**Заменяется:** Текст 1, Текст 3. **Крючок:** «Ready for what? That is a secret — for now.»

```html
<div class="reading-block" data-world="mom">
<div class="text-label">Текст 1 · Из жизни</div>
<div class="mini-text">
<p class="storytext">Hello! My name is {{hero}}, and I am from Almaty. My flat is on the seventh floor, and the mountains are very close — they are in every window. I am not a teacher, and I am not a doctor: I am an interior designer — for my friends. My family is big, but it isn't here. {{son1}} is a student in Lisbon. {{son2}} is in Amsterdam; his wife {{dil}} is from St Petersburg, and their son {{gson}} is a baby. {{dau}} is a student in Leuven, in Belgium. My granddaughter {{gdau}} is ten, and she is in Shymkent. My family is in four countries! My English isn't very good. Am I ready? Yes, I am. Ready for what? That is a secret — for now.</p>
<button class="btn btn-translate" type="button">Показать перевод</button>
<p class="ru-translation">Привет! Меня зовут {{hero.и}}, я из Алматы. Моя квартира на седьмом этаже, и горы совсем близко — они в каждом окне. Я не учитель и не врач: я дизайнер интерьеров — для своих друзей. Семья у меня большая, но её здесь нет. {{son1.и}} — студент в Лиссабоне. {{son2.и}} в Амстердаме; его жена {{dil.и}} из Петербурга, а их сын {{gson.и}} — совсем малыш. {{dau.и}} — студентка в Лёвене, в Бельгии. Моей внучке {{gdau.д}} десять, она в Шымкенте. Моя семья — в четырёх странах! Мой английский пока не очень хороший. Готова ли я? Да, готова. К чему? Это секрет — пока.</p>
<p class="why-note"><b>Почему так:</b> to be рассказывает, кто ты, откуда и где сейчас твои люди: I am, he is, they are. Отрицание — I am not, it isn't; вопрос — перестановкой: Am I ready? — Yes, I am. My family is… — семья одна, поэтому is, хотя людей в ней много.</p>
</div>
</div>
```

```html
<div class="reading-block" data-world="mom">
<div class="text-label">Текст 3 · Диалог — в лифте, новая соседка</div>
<div class="mini-text">
<div class="dialogue">
<p class="dline"><span class="speaker">{{hero}}:</span> Hello! Are you new here?</p>
<p class="dline"><span class="speaker">Hannah:</span> Yes, I am. I'm Hannah. My flat is on the seventh floor.</p>
<p class="dline"><span class="speaker">{{hero}}:</span> My flat is on the seventh floor too! I'm {{hero}}. Nice to meet you.</p>
<p class="dline"><span class="speaker">Hannah:</span> Nice to meet you too!</p>
<p class="dline"><span class="speaker">{{hero}}:</span> Are you from England?</p>
<p class="dline"><span class="speaker">Hannah:</span> No, I'm not. I'm from Ireland. I'm an English teacher here.</p>
<p class="dline"><span class="speaker">{{hero}}:</span> An English teacher? On my floor? That is good news!</p>
</div>
<button class="btn btn-translate" type="button">Показать перевод</button>
<p class="ru-translation"><b>{{hero.и}}:</b> Здравствуйте! Вы здесь недавно?<br><b>Ханна:</b> Да. Я Ханна. Моя квартира на седьмом этаже.<br><b>{{hero.и}}:</b> Моя тоже на седьмом! Я {{hero.и}}. Приятно познакомиться.<br><b>Ханна:</b> Мне тоже очень приятно!<br><b>{{hero.и}}:</b> Вы из Англии?<br><b>Ханна:</b> Нет. Я из Ирландии. Я здесь учитель английского.<br><b>{{hero.и}}:</b> Учитель английского? На моём этаже? Вот это новость!</p>
<p class="why-note"><b>Почему так:</b> to be в знакомстве: I'm Hannah, Are you new here? Короткий ответ повторяет только глагол: Yes, I am / No, I'm not — без new и from England. too в конце фразы — «тоже» в утверждении.</p>
</div>
</div>
```

**Задания — по желанию хаба** (ответы те же):
1. `I [am] a manager.` → `I [am] an interior designer.`
2. `My children [are] at school.` → `My children [are] in Europe.`
3. `My daughter [is] sixteen.` → `My granddaughter [is] ten.`
4. `My manager [isn't] in the office today.` → `My phone [isn't] in my bag.`
5. `[Are] you ready for the meeting?` → `[Are] you ready for the concert?`

---

## 2. have got · `a1-havegot`

Сентябрь. Кто что «имеет».
**Заменяется:** Текст 1 (без `figure.scene-img`), Текст 3. **Крючок:** «Has {{gdau}} got a passport? No, she hasn't. Not yet.»

```html
<div class="reading-block" data-world="mom">
<div class="text-label">Текст 1 · Из жизни</div>
<div class="mini-text">
<p class="storytext">I have got three children and two grandchildren. {{son1}} has got a lot of books and a small room in Lisbon. {{son2}} has got his own company and a baby son, {{gson}}. {{dau}} has got a bike — in Leuven everybody has got a bike. {{gdau}} has got a big smile and a lot of questions. And I have got a flat with a view and a lot of good friends. I haven't got a car in Europe. I haven't got good English. But I have got a plan. Has {{gdau}} got a passport? No, she hasn't. Not yet.</p>
<button class="btn btn-translate" type="button">Показать перевод</button>
<p class="ru-translation">У меня трое детей и двое внуков. У {{son1.р}} много книг и маленькая комната в Лиссабоне. У {{son2.р}} своя компания и маленький сын, {{gson.и}}. У {{dau.р}} есть велосипед — в Лёвене велосипед есть у всех. У {{gdau.р}} широкая улыбка и куча вопросов. А у меня есть квартира с видом и много хороших друзей. У меня нет машины в Европе. У меня нет хорошего английского. Зато у меня есть план. Есть ли у {{gdau.р}} паспорт? Нет. Пока нет.</p>
<p class="why-note"><b>Почему так:</b> have got — «у меня есть»: I have got, а для he/she/it — has got ({{son1}} has got, {{gdau}} has got). Отрицание — haven't got / hasn't got, вопрос — Has … got…? В кратком ответе got не повторяют: No, she hasn't.</p>
</div>
</div>
```

```html
<div class="reading-block" data-world="mom">
<div class="text-label">Текст 3 · Диалог — интервью с бабушкой по видео</div>
<div class="mini-text">
<div class="dialogue">
<p class="dline"><span class="speaker">{{gdau}}:</span> Grandma, I've got homework. It's an interview with you — in English!</p>
<p class="dline"><span class="speaker">{{hero}}:</span> Oh no. OK, I'm ready.</p>
<p class="dline"><span class="speaker">{{gdau}}:</span> Question one. Have you got a pet?</p>
<p class="dline"><span class="speaker">{{hero}}:</span> No, I haven't. But I've got a cactus.</p>
<p class="dline"><span class="speaker">{{gdau}}:</span> Has it got a name?</p>
<p class="dline"><span class="speaker">{{hero}}:</span> Yes, it has. Its name is Mister Green.</p>
<p class="dline"><span class="speaker">{{gdau}}:</span> Grandma! A cactus hasn't got a name!</p>
<p class="dline"><span class="speaker">{{hero}}:</span> My cactus has got a name. Write it down!</p>
</div>
<button class="btn btn-translate" type="button">Показать перевод</button>
<p class="ru-translation"><b>{{gdau.и}}:</b> Бабушка, у меня домашнее задание. Это интервью с тобой — на английском!<br><b>{{hero.и}}:</b> Ой. Ладно, я готова.<br><b>{{gdau.и}}:</b> Вопрос первый. У тебя есть домашнее животное?<br><b>{{hero.и}}:</b> Нет. Зато у меня есть кактус.<br><b>{{gdau.и}}:</b> А у него есть имя?<br><b>{{hero.и}}:</b> Есть. Его зовут Мистер Грин.<br><b>{{gdau.и}}:</b> Бабушка! У кактусов не бывает имён!<br><b>{{hero.и}}:</b> А у моего есть. Записывай!</p>
<p class="why-note"><b>Почему так:</b> Have you got…? — No, I haven't / Has it got…? — Yes, it has: в кратком ответе got не повторяют. I've got — разговорное сокращение have got. Про кактус — it, поэтому has: Has it got a name?</p>
</div>
</div>
```

**Задания — по желанию хаба:**
1. `I [have got] two children.` → `I [have got] three children.`
5. `They [have got] two kids.` → `They [have got] a baby son.`
6. `[Has] your son got a bicycle?` → `[Has] your daughter got a bicycle?`

---

## 3. articles · `a1-articles`

Сентябрь. Кухня для Айгуль, конверт.
**Заменяется:** Текст 1, Текст 3. **Крючок:** «Two tickets. Check your phone!»

> Отступление от §4: там в конверте «two tickets… for a concert!», а в теме 7
> билеты «in my phone» и в теме 8 теряется телефон с билетами. Чтобы не было
> двух комплектов билетов, в конверте открытка «Two tickets. Check your
> phone!» — что за концерт, раскрывается в теме 7, как и задумано.

```html
<div class="reading-block" data-world="mom">
<div class="text-label">Текст 1 · Из жизни</div>
<div class="mini-text">
<p class="storytext">Aigul is a friend from school. She has an old flat in the centre of Almaty. The flat is small, but the windows are big. I have an idea: a white kitchen and a green sofa. After three weeks the kitchen is ready. The sofa is from a shop near the market — it is an old sofa with a new life. Aigul is happy: "It is a kitchen from a magazine!" And she has a present for me — an envelope. In the envelope there is a card: "Two tickets. Check your phone!"</p>
<button class="btn btn-translate" type="button">Показать перевод</button>
<p class="ru-translation">Айгуль — подруга со школы. У неё старая квартира в центре Алматы. Квартира маленькая, но окна большие. У меня есть идея: белая кухня и зелёный диван. Через три недели кухня готова. Диван — из магазина рядом с рынком: это старый диван с новой жизнью. Айгуль счастлива: «Это кухня из журнала!» А ещё у неё для меня подарок — конверт. В конверте открытка: «Два билета. Проверь телефон!»</p>
<p class="why-note"><b>Почему так:</b> a/an — когда предмет появляется впервые: an old flat, an idea, a green sofa, an envelope (an — перед гласным звуком). the — когда уже ясно, о чём речь: the flat, the kitchen, the sofa, the envelope — о них уже сказали. И the там, где такой один для всех: the centre, the market.</p>
</div>
</div>
```

```html
<div class="reading-block" data-world="mom">
<div class="text-label">Текст 3 · Диалог — в кофейне</div>
<div class="mini-text">
<div class="dialogue">
<p class="dline"><span class="speaker">Barista:</span> Good morning! What can I get you?</p>
<p class="dline"><span class="speaker">{{hero}}:</span> A cappuccino and an apple pie, please.</p>
<p class="dline"><span class="speaker">Barista:</span> The pie is warm. Is that OK?</p>
<p class="dline"><span class="speaker">{{hero}}:</span> A warm pie? Perfect.</p>
<p class="dline"><span class="speaker">Barista:</span> Is the cappuccino for here or to go?</p>
<p class="dline"><span class="speaker">{{hero}}:</span> For here. Is the table by the window free?</p>
<p class="dline"><span class="speaker">Barista:</span> Yes, it is. Enjoy!</p>
</div>
<button class="btn btn-translate" type="button">Показать перевод</button>
<p class="ru-translation"><b>Бариста:</b> Доброе утро! Что вам предложить?<br><b>{{hero.и}}:</b> Капучино и яблочный пирог, пожалуйста.<br><b>Бариста:</b> Пирог тёплый. Ничего?<br><b>{{hero.и}}:</b> Тёплый пирог? Отлично.<br><b>Бариста:</b> Капучино здесь или с собой?<br><b>{{hero.и}}:</b> Здесь. Столик у окна свободен?<br><b>Бариста:</b> Да. Приятного аппетита!</p>
<p class="why-note"><b>Почему так:</b> a/an — когда предмет называют впервые: a cappuccino, an apple pie (an — перед гласным звуком в apple). Дальше это уже «тот самый» заказ — the pie, the cappuccino. the table by the window — оба понимают, о каком столике речь.</p>
</div>
</div>
```

Задания — без замен (общие фразы, канону не мешают).

---

## 4. plurals · `a1-plurals`

Октябрь. Строительный рынок, комната для внучки.
**Заменяется:** Текст 1 (без `figure.scene-img`), Текст 3. **Крючок:** «…{{gdau}}'s autumn holidays are in two weeks!»

```html
<div class="reading-block" data-world="mom">
<div class="text-label">Текст 1 · Из жизни</div>
<div class="mini-text">
<p class="storytext">This week my days are busy. Today {{nb}} and I are at the building market, in my car. On Saturdays we go to the weekend fair in her car. We need two shelves, three boxes and two lamps — for Aigul's flat and for a small room in my flat. There are a lot of people here: men, women and children. At home I open the bags: two pillows, ten pencils, three puzzles with cities and countries, some books and a kilo of apples. The shelves are for Aigul, and the pillows and the puzzles are for {{gdau}}. My feet are tired, and my hands are tired too. And {{nb}}'s feet? They aren't tired at all! But the small room is nearly ready, because {{gdau}}'s autumn holidays are in two weeks!</p>
<button class="btn btn-translate" type="button">Показать перевод</button>
<p class="ru-translation">На этой неделе у меня насыщенные дни. Сегодня мы с {{nb.т}} на строительном рынке, на моей машине. А по субботам ездим на ярмарку выходного дня — на её. Нам нужны две полки, три коробки и две лампы — для квартиры Айгуль и для маленькой комнаты у меня. Здесь много людей: мужчины, женщины, дети. Дома я разбираю сумки: две подушки, десять карандашей, три пазла с городами и странами, несколько книг и килограмм яблок. Полки — для Айгуль, а подушки и пазлы — для {{gdau.р}}. Ноги устали, и руки тоже. А ноги у {{nb.р}}? Ни капли не устали! Но маленькая комната почти готова, потому что осенние каникулы у {{gdau.р}} — через две недели!</p>
<p class="why-note"><b>Почему так:</b> обычно + -s: lamps, pillows, puzzles. После s, x, sh, ch — -es: boxes. Согласная + y → -ies: cities, countries. f → -ves: shelf → shelves. Исключения — наизусть: man → men, woman → women, person → people, child → children, foot → feet.</p>
</div>
</div>
```

```html
<div class="reading-block" data-world="mom">
<div class="text-label">Текст 3 · Диалог — на строительном рынке</div>
<div class="mini-text">
<div class="dialogue">
<p class="dline"><span class="speaker">{{hero}}:</span> We need two shelves and three boxes.</p>
<p class="dline"><span class="speaker">{{nb}}:</span> And these lamps? They're nice.</p>
<p class="dline"><span class="speaker">{{hero}}:</span> Yes! Two lamps, please — one for Aigul, one for {{gdau}}.</p>
<p class="dline"><span class="speaker">{{nb}}:</span> How many pillows have you got for her?</p>
<p class="dline"><span class="speaker">{{hero}}:</span> Two. And ten pencils, and three puzzles.</p>
<p class="dline"><span class="speaker">{{nb}}:</span> Ten pencils? For one girl?</p>
<p class="dline"><span class="speaker">{{hero}}:</span> She's got a lot of ideas. And ideas need pencils!</p>
</div>
<button class="btn btn-translate" type="button">Показать перевод</button>
<p class="ru-translation"><b>{{hero.и}}:</b> Нам нужны две полки и три коробки.<br><b>{{nb.и}}:</b> А эти лампы? Симпатичные.<br><b>{{hero.и}}:</b> Да! Две лампы, пожалуйста — одну для Айгуль, одну для {{gdau.р}}.<br><b>{{nb.и}}:</b> Сколько у тебя для неё подушек?<br><b>{{hero.и}}:</b> Две. И десять карандашей, и три пазла.<br><b>{{nb.и}}:</b> Десять карандашей? На одну девочку?<br><b>{{hero.и}}:</b> У неё много идей. А идеям нужны карандаши!</p>
<p class="why-note"><b>Почему так:</b> во множественном числе -s получает существительное, а не глагол: ideas need — без -s у need. one girl — одна, ten pencils — много. How many — «сколько» только с тем, что можно посчитать: how many pillows.</p>
</div>
</div>
```

Задания — без замен.

---

## 5. pronouns · `a1-pronouns`

Октябрь. Кабинет становится комнатой внучки; секрет с Айгуль.
**Заменяется:** Текст 1, Текст 3. **Крючок:** «It is our secret — mine and Aigul's.»

```html
<div class="reading-block" data-world="mom">
<div class="text-label">Текст 1 · Из жизни</div>
<div class="mini-text">
<p class="storytext">This is my study. It is small, but it is mine. Its window is small too, but the view is big. Next week the room is hers — {{gdau}}'s. Today I put new shelves on the wall and three photos on them. In the first photo, {{son1}} is with his daughter: they are far from each other, but they talk every day. In the second photo, {{dau}} is on her bike. She sends me photos every week, and I send her photos of our mountains. In the third photo, {{gson}} is in his bed, and his smile is my favourite. The concert is on {{gdau}}'s first Saturday here. She has no idea. It is our secret — mine and Aigul's.</p>
<button class="btn btn-translate" type="button">Показать перевод</button>
<p class="ru-translation">Это мой кабинет. Он маленький, но мой. Окно у него тоже маленькое, зато вид большой. На следующей неделе комната будет её — {{gdau.р}}. Сегодня я вешаю на стену новые полки и ставлю на них три фотографии. На первой — {{son1.и}} со своей дочкой: они далеко друг от друга, но разговаривают каждый день. На второй — {{dau.и}} на своём велосипеде. Она каждую неделю присылает мне фото, а я ей — фото наших гор. На третьей — {{gson.и}} в своей кроватке, и его улыбка для меня — лучшая на свете. Концерт — в первую субботу {{gdau.р}} у нас. Она ничего не знает. Это наш секрет — мой и Айгуль.</p>
<p class="why-note"><b>Почему так:</b> у каждого лица свои формы: I → me → my → mine, she → her → her → hers, they → them → their. my/his/her стоят перед существительным (my study, his daughter, her bike), mine/hers — сами по себе, вместо него (it is mine, the room is hers). its — «его/её» про вещь, без апострофа: its window.</p>
</div>
</div>
```

```html
<div class="reading-block" data-world="mom">
<div class="text-label">Текст 3 · Диалог — образцы у Айгуль</div>
<div class="mini-text">
<div class="dialogue">
<p class="dline"><span class="speaker">Aigul:</span> {{hero}}, is this sample yours or mine?</p>
<p class="dline"><span class="speaker">{{hero}}:</span> It's yours. Mine is green.</p>
<p class="dline"><span class="speaker">Aigul:</span> And these tiles? Are they ours?</p>
<p class="dline"><span class="speaker">{{hero}}:</span> No, they're the builders'. Ours are in my bag.</p>
<p class="dline"><span class="speaker">Aigul:</span> Thank you for my kitchen. It's my favourite room now.</p>
<p class="dline"><span class="speaker">{{hero}}:</span> And thank you for your present. It's our secret, yes?</p>
<p class="dline"><span class="speaker">Aigul:</span> Yes. Not a word to her!</p>
</div>
<button class="btn btn-translate" type="button">Показать перевод</button>
<p class="ru-translation"><b>Айгуль:</b> {{hero.и}}, этот образец твой или мой?<br><b>{{hero.и}}:</b> Твой. Мой — зелёный.<br><b>Айгуль:</b> А эта плитка? Наша?<br><b>{{hero.и}}:</b> Нет, это строителей. Наша — у меня в сумке.<br><b>Айгуль:</b> Спасибо тебе за мою кухню. Теперь это лучшая комната в доме.<br><b>{{hero.и}}:</b> А тебе спасибо за подарок. Это наш секрет, да?<br><b>Айгуль:</b> Да. Ей ни слова!</p>
<p class="why-note"><b>Почему так:</b> mine, yours, ours — когда предмет уже назван и повторять его не нужно: Is this sample yours? — It's yours. Mine is green (= my sample). Перед существительным — my kitchen, your present, our secret. her после предлога: Not a word to her.</p>
</div>
</div>
```

Задания — без замен.

---

## 6. demonstratives · `a1-demonstratives`

Октябрь–ноябрь. Внучка приехала; Зелёный базар.
**Заменяется:** Текст 1 (без `figure.scene-img`), Текст 3. **Крючок:** «In the evening I show her the tickets. She screams.»

```html
<div class="reading-block" data-world="mom">
<div class="text-label">Текст 1 · Из жизни</div>
<div class="mini-text">
<p class="storytext">{{gdau}} is here — I am back from Shymkent with her! It is her first morning in Almaty, and we are at the Green Bazaar. "These apples are from Almaty," I say. "They are big and sweet. Look at this one!" "And that man, Grandma?" "That man has very good dried apricots. Those nuts are his too." "And those mountains?" "That is the Alatau." This bag is for apples, and that bag is for nuts. {{gdau}} takes photos of everything. In the evening I show her the tickets. She screams.</p>
<button class="btn btn-translate" type="button">Показать перевод</button>
<p class="ru-translation">{{gdau.и}} здесь — я вернулась из Шымкента вместе с ней! Это её первое утро в Алматы, и мы на Зелёном базаре. «Эти яблоки — из Алматы, — говорю я. — Они большие и сладкие. Посмотри на вот это!» «А тот дядя, бабушка?» «У того дяди очень хорошая курага. Те орехи — тоже его». «А те горы?» «Это Алатау». Эта сумка — для яблок, а та — для орехов. {{gdau.и}} фотографирует всё подряд. Вечером я показываю ей билеты. Она визжит.</p>
<p class="why-note"><b>Почему так:</b> this/these — рядом, в руке (these apples, this bag, this one); that/those — подальше, куда показываешь (that man, those nuts, those mountains). this/that — про один предмет, these/those — про много. Когда показываешь вдаль и называешь, тоже that: That is the Alatau — хотя по-русски «это».</p>
</div>
</div>
```

```html
<div class="reading-block" data-world="mom">
<div class="text-label">Текст 3 · Диалог — на Зелёном базаре</div>
<div class="mini-text">
<div class="dialogue">
<p class="dline"><span class="speaker">{{hero}}:</span> Excuse me, how much are these apples?</p>
<p class="dline"><span class="speaker">Seller:</span> These? One thousand tenge a kilo.</p>
<p class="dline"><span class="speaker">{{hero}}:</span> And those red ones?</p>
<p class="dline"><span class="speaker">Seller:</span> Those are eight hundred. They are very sweet.</p>
<p class="dline"><span class="speaker">{{gdau}}:</span> Grandma, this one is for me!</p>
<p class="dline"><span class="speaker">{{hero}}:</span> OK. Two kilos of those, please — and that small one is for her.</p>
<p class="dline"><span class="speaker">Seller:</span> Here you are. And this apple is a present — for the girl.</p>
</div>
<button class="btn btn-translate" type="button">Показать перевод</button>
<p class="ru-translation"><b>{{hero.и}}:</b> Извините, сколько стоят эти яблоки?<br><b>Продавец:</b> Эти? Тысяча тенге за килограмм.<br><b>{{hero.и}}:</b> А вон те, красные?<br><b>Продавец:</b> Те — восемьсот. Они очень сладкие.<br><b>{{gdau.и}}:</b> Бабушка, вот это — моё!<br><b>{{hero.и}}:</b> Хорошо. Два килограмма тех, пожалуйста — а вон то маленькое для неё.<br><b>Продавец:</b> Пожалуйста. А это яблоко — подарок, для девочки.</p>
<p class="why-note"><b>Почему так:</b> these/those — про несколько яблок, this one/that one — про одно. one заменяет слово apple, чтобы не повторять его: those red ones, this one, that small one.</p>
</div>
</div>
```

Задания — без замен.

---

## 7. there is / there are · `a1-thereis`

Ноябрь. Билеты раскрыты: Венский симфонический во Дворце Республики.
**Заменяется:** Текст 1, Текст 3. **Крючок:** «There isn't a dress in {{gdau}}'s bag — only jeans.»

```html
<div class="reading-block" data-world="mom">
<div class="text-label">Текст 1 · Из жизни</div>
<div class="mini-text">
<p class="storytext">There is a concert at the Palace of the Republic on Saturday. There is an orchestra from Vienna! There are about a hundred musicians in it. There are two tickets in my phone: row seven, seats seven and eight — like my floor! {{gdau}} has got a lot of questions. "Is there a break?" Yes, there is. "Are there children at concerts like this?" Yes, there are. "Is there a dress code?" Hmm. Yes, there is — a nice dress. And there is one problem. There isn't a dress in {{gdau}}'s bag — only jeans.</p>
<button class="btn btn-translate" type="button">Показать перевод</button>
<p class="ru-translation">В субботу во Дворце Республики концерт. Оркестр из Вены! В нём около ста музыкантов. В моём телефоне два билета: седьмой ряд, места семь и восемь — как мой этаж! У {{gdau.р}} много вопросов. «А антракт есть?» Да, есть. «А дети на таких концертах бывают?» Да, бывают. «А дресс-код есть?» Хм. Да, есть — красивое платье. И есть одна проблема. В сумке у {{gdau.р}} нет платья — только джинсы.</p>
<p class="why-note"><b>Почему так:</b> there is / there are — «есть, имеется» где-то: there is + один (a concert, a break, one problem), there are + много (two tickets, a hundred musicians). Вопрос — перестановкой: Is there…? Are there…? Отрицание — there isn't. По-русски фраза часто начинается с места («В субботу… концерт»), по-английски — с there.</p>
</div>
</div>
```

```html
<div class="reading-block" data-world="mom">
<div class="text-label">Текст 3 · Диалог — в кассе Дворца Республики</div>
<div class="mini-text">
<div class="dialogue">
<p class="dline"><span class="speaker">{{hero}}:</span> Good afternoon. Is there a cloakroom in the Palace?</p>
<p class="dline"><span class="speaker">Cashier:</span> Yes, there is. It's next to the main doors.</p>
<p class="dline"><span class="speaker">{{hero}}:</span> And are there programmes in English?</p>
<p class="dline"><span class="speaker">Cashier:</span> Yes, there are. There are programmes in Kazakh, Russian and English.</p>
<p class="dline"><span class="speaker">{{hero}}:</span> Wonderful. Is there a café?</p>
<p class="dline"><span class="speaker">Cashier:</span> Yes, there is, but there isn't much time in the break.</p>
<p class="dline"><span class="speaker">{{hero}}:</span> That's OK. Thank you very much!</p>
</div>
<button class="btn btn-translate" type="button">Показать перевод</button>
<p class="ru-translation"><b>{{hero.и}}:</b> Добрый день. Во Дворце есть гардероб?<br><b>Кассир:</b> Да, есть. Он рядом с главным входом.<br><b>{{hero.и}}:</b> А программки на английском есть?<br><b>Кассир:</b> Да, есть. Программки есть на казахском, русском и английском.<br><b>{{hero.и}}:</b> Чудесно. А кафе есть?<br><b>Кассир:</b> Есть, но в антракте времени немного.<br><b>{{hero.и}}:</b> Ничего страшного. Большое спасибо!</p>
<p class="why-note"><b>Почему так:</b> короткий ответ — только there + глагол: Yes, there is / Yes, there are. there isn't much time — «времени немного»: время не считают поштучно, поэтому is.</p>
</div>
</div>
```

**Задания — по желанию хаба** (в мире мамы нет офиса):
1. `[There is] a meeting today.` → `[There is] a concert today.`
2. `[There are] three clients in the office.` → `[There are] three tiles on the table.`

---

## 8. prepositions · `a1-prepositions`

Ноябрь, день концерта.
**Заменяется:** Текст 1 (без `figure.scene-img`), Текст 3. **Крючок:** «Where is my phone? The tickets are in it!»

```html
<div class="reading-block" data-world="mom">
<div class="text-label">Текст 1 · Из жизни</div>
<div class="mini-text">
<p class="storytext">It is Saturday, the day of the concert. And there is a dress for {{gdau}}! It is from {{nb}}'s granddaughter, and now it is on a chair in {{gdau}}'s room. Her new shoes are under the bed. The programme is on the table, between my glasses and a cup of tea. My building is near the Palace — ten minutes by car. We are on the seventh floor, and the lift is next to the stairs. The concert is at seven. At six we are at the door, in our coats. And my phone? Where is my phone? The tickets are in it!</p>
<button class="btn btn-translate" type="button">Показать перевод</button>
<p class="ru-translation">Суббота, день концерта. И платье для {{gdau.р}} есть! Оно от внучки {{nb.р}}, и теперь оно на стуле в комнате {{gdau.р}}. Её новые туфли — под кроватью. Программка — на столе, между моими очками и чашкой чая. Мой дом рядом с Дворцом — десять минут на машине. Мы на седьмом этаже, а лифт — рядом с лестницей. Концерт в семь. В шесть мы у двери, в пальто. А мой телефон? Где мой телефон? Билеты — в нём!</p>
<p class="why-note"><b>Почему так:</b> in — внутри (in the room, in it), on — на поверхности (on a chair, on the table) и на этаже (on the seventh floor), under — под, between — между двумя, next to — вплотную рядом, near — недалеко. at — точка (at the door) и время по часам (at six, at seven).</p>
</div>
</div>
```

```html
<div class="reading-block" data-world="mom">
<div class="text-label">Текст 3 · Диалог — где телефон?</div>
<div class="mini-text">
<div class="dialogue">
<p class="dline"><span class="speaker">{{hero}}:</span> Where is my phone? It isn't on the table!</p>
<p class="dline"><span class="speaker">{{gdau}}:</span> Is it on the sofa?</p>
<p class="dline"><span class="speaker">{{hero}}:</span> No, it isn't.</p>
<p class="dline"><span class="speaker">{{gdau}}:</span> Under the sofa? In the kitchen?</p>
<p class="dline"><span class="speaker">{{hero}}:</span> No! And the tickets are in it!</p>
<p class="dline"><span class="speaker">{{gdau}}:</span> Wait… Is it in your bag — the bag with the tiles?</p>
<p class="dline"><span class="speaker">{{hero}}:</span> Yes! Here it is, next to the green tile!</p>
<p class="dline"><span class="speaker">{{gdau}}:</span> Grandma! Next time, put it in your pocket.</p>
</div>
<button class="btn btn-translate" type="button">Показать перевод</button>
<p class="ru-translation"><b>{{hero.и}}:</b> Где мой телефон? На столе его нет!<br><b>{{gdau.и}}:</b> Может, на диване?<br><b>{{hero.и}}:</b> Нет.<br><b>{{gdau.и}}:</b> Под диваном? На кухне?<br><b>{{hero.и}}:</b> Нет! А билеты — в нём!<br><b>{{gdau.и}}:</b> Подожди… Может, в твоей сумке — в той, с плиткой?<br><b>{{hero.и}}:</b> Да! Вот он, рядом с зелёной плиткой!<br><b>{{gdau.и}}:</b> Бабушка! В следующий раз клади его в карман.</p>
<p class="why-note"><b>Почему так:</b> Where is…? — ищем место; ответ — предлог + the: on the sofa, under the sofa, in the kitchen, next to the green tile. in it — «в нём»: после предлога it, а не he — телефон это вещь. Сумка с плиткой — та самая, с образцами от Айгуль.</p>
</div>
</div>
```

**Задания — по желанию хаба:** 1. `I work [at|in] the office.` → `We are [at|in] the bazaar.`

---

## 9. question words · `a1-questionwords`

По дороге во Дворец.
**Заменяется:** Текст 1 (без `figure.scene-img`), Текст 3. **Крючок:** у служебного входа человек со скрипкой смотрит в телефон.

```html
<div class="reading-block" data-world="mom">
<div class="text-label">Текст 1 · Из жизни</div>
<div class="mini-text">
<p class="storytext">In the taxi, {{gdau}} has got a hundred questions. "Who is the man with the stick on the poster?" The conductor. "How long is the concert?" Two hours. "When is the break?" After an hour. "Where is Vienna?" In Austria, in the middle of Europe. "Why are violins so small?" Ask a violinist! Then her questions are about the family. "What time is it in Lisbon now?" Half past one. "Why is my dad in Lisbon and not here?" My answer is short and true: "Because he studies there. But he misses you — he calls you every day." She smiles. Then we are at the Palace. Next to the artists' door there is a man with a violin. He looks at his phone, then at the doors, then at his phone again.</p>
<button class="btn btn-translate" type="button">Показать перевод</button>
<p class="ru-translation">В такси у {{gdau.р}} сто вопросов. «Кто этот дядя с палочкой на афише?» Дирижёр. «Сколько длится концерт?» Два часа. «Когда антракт?» Через час. «Где Вена?» В Австрии, в середине Европы. «Почему скрипки такие маленькие?» Спроси у скрипача! Потом вопросы — про семью. «Который сейчас час в Лиссабоне?» Половина второго. «Почему папа в Лиссабоне, а не здесь?» Мой ответ короткий и честный: «Потому что он там учится. Но он по тебе скучает — он звонит тебе каждый день». Она улыбается. И вот мы у Дворца. У служебного входа стоит мужчина со скрипкой. Он смотрит в телефон, потом на двери, потом снова в телефон.</p>
<p class="why-note"><b>Почему так:</b> вопросительное слово — первым, дальше как в обычном вопросе с to be: Where is Vienna? Why is my dad…? who — кто, when — когда, where — где, why — почему (ответ — because), how long — как долго, what time — который час.</p>
</div>
</div>
```

```html
<div class="reading-block" data-world="mom">
<div class="text-label">Текст 3 · Диалог — видеозвонок из лиссабонского трамвая</div>
<div class="mini-text">
<div class="dialogue">
<p class="dline"><span class="speaker">{{hero}}:</span> Hello! Where are you? What is that noise?</p>
<p class="dline"><span class="speaker">{{son1}}:</span> Hi, Mum! I'm on a tram — the old yellow tram.</p>
<p class="dline"><span class="speaker">{{hero}}:</span> What time is it there?</p>
<p class="dline"><span class="speaker">{{son1}}:</span> Half past one. And where are you two?</p>
<p class="dline"><span class="speaker">{{hero}}:</span> In a taxi. We're on the way to the concert.</p>
<p class="dline"><span class="speaker">{{son1}}:</span> How is my girl?</p>
<p class="dline"><span class="speaker">{{hero}}:</span> She's fine — she's got a hundred questions!</p>
<p class="dline"><span class="speaker">{{son1}}:</span> That's my girl. Have a great evening!</p>
</div>
<button class="btn btn-translate" type="button">Показать перевод</button>
<p class="ru-translation"><b>{{hero.и}}:</b> Привет! Ты где? Что это за шум?<br><b>{{son1.и}}:</b> Привет, мам! Я в трамвае — в старом жёлтом.<br><b>{{hero.и}}:</b> Сколько там у тебя времени?<br><b>{{son1.и}}:</b> Половина второго. А вы где?<br><b>{{hero.и}}:</b> В такси. Едем на концерт.<br><b>{{son1.и}}:</b> Как там моя девочка?<br><b>{{hero.и}}:</b> Отлично — у неё сто вопросов!<br><b>{{son1.и}}:</b> Узнаю её. Хорошего вечера!</p>
<p class="why-note"><b>Почему так:</b> What is that noise? — «что за шум?»; where — где, what time — который час, how — как дела у кого-то: How is my girl? Ответ на where — место с предлогом: on a tram, in a taxi.</p>
</div>
</div>
```

**Задания — по желанию хаба:**
2. `[Who] is your manager?` → `[Who] is the conductor?`
5. `[How] do you get to work?` → `[How] do you get to the Palace?`

---

## 10. imperatives · `a1-imperatives`

У Дворца: правила внучки и дорога для скрипача.
**Заменяется:** Текст 1 (без `figure.scene-img`), Текст 3. **Крючок:** «Look for me — second violin!»

```html
<div class="reading-block" data-world="mom">
<div class="text-label">Текст 1 · Из жизни</div>
<div class="mini-text">
<p class="storytext">At the doors of the Palace, {{gdau}} has got rules for me. "Grandma, let's check. Turn off your phone. Don't talk. Don't clap between the parts! And please sit still." "Yes, boss." Then the man with the violin comes to us. "Excuse me, where is the artists' door?" he asks — in English. {{gdau}} looks at me, and I answer. "Go straight. Turn…" {{gdau}} says quietly: "Left." "Turn left. Go past the big doors. Don't take the stairs — take the lift." He smiles: "Thank you! Look for me — second violin!"</p>
<button class="btn btn-translate" type="button">Показать перевод</button>
<p class="ru-translation">У дверей Дворца у {{gdau.р}} для меня правила. «Бабушка, давай проверим. Выключи телефон. Не разговаривай. Не хлопай между частями! И, пожалуйста, сиди тихо». «Есть, командир». Тут к нам подходит мужчина со скрипкой. «Извините, где служебный вход?» — спрашивает он по-английски. {{gdau.и}} смотрит на меня, и я отвечаю. «Идите прямо. Поверните…» {{gdau.и}} тихо подсказывает: «Налево». «Поверните налево. Пройдите мимо больших дверей. Не идите по лестнице — поезжайте на лифте». Он улыбается: «Спасибо! Ищите меня — вторая скрипка!»</p>
<p class="why-note"><b>Почему так:</b> повелительное наклонение — глагол без подлежащего: turn off, go, take. Запрет — don't + глагол: don't talk, don't clap. please делает просьбу мягче, let's — «давай(те)»: let's check. Форма одна и для «ты», и для «вы»: внучка командует бабушкой, бабушка вежливо объясняет дорогу — глагол тот же.</p>
</div>
</div>
```

```html
<div class="reading-block" data-world="mom">
<div class="text-label">Текст 3 · Диалог — скрипач из Вены</div>
<div class="mini-text">
<div class="dialogue">
<p class="dline"><span class="speaker">Stefan:</span> Excuse me, do you speak English?</p>
<p class="dline"><span class="speaker">{{hero}}:</span> A little. Please, go on.</p>
<p class="dline"><span class="speaker">Stefan:</span> I'm Stefan, from the orchestra. Where is the artists' door?</p>
<p class="dline"><span class="speaker">{{hero}}:</span> Go straight and turn left. Then go past the big doors.</p>
<p class="dline"><span class="speaker">Stefan:</span> Left, past the big doors… Thank you so much!</p>
<p class="dline"><span class="speaker">{{hero}}:</span> Don't take the stairs — take the lift. We've got tickets — see you inside!</p>
<p class="dline"><span class="speaker">Stefan:</span> Wonderful! Look for me — second violin. And don't clap between the parts!</p>
</div>
<button class="btn btn-translate" type="button">Показать перевод</button>
<p class="ru-translation"><b>Стефан:</b> Извините, вы говорите по-английски?<br><b>{{hero.и}}:</b> Немного. Пожалуйста, говорите.<br><b>Стефан:</b> Я Стефан, из оркестра. Где служебный вход?<br><b>{{hero.и}}:</b> Идите прямо и поверните налево. Потом пройдите мимо больших дверей.<br><b>Стефан:</b> Налево, мимо больших дверей… Огромное спасибо!<br><b>{{hero.и}}:</b> По лестнице не идите — поезжайте на лифте. У нас есть билеты — увидимся в зале!<br><b>Стефан:</b> Чудесно! Ищите меня — вторая скрипка. И не хлопайте между частями!</p>
<p class="why-note"><b>Почему так:</b> вежливые указания — тоже повелительное наклонение: Go straight, turn left, don't take the stairs. you в начале не нужно. Excuse me — привлечь внимание, please — смягчить: Please, go on. Последняя реплика — то же правило, что внучка дала бабушке.</p>
</div>
</div>
```

**Задания — по желанию хаба:**
1. `[Send] the report today.` → `[Send] the photos today.`
2. `[Don't forget|…] the meeting.` → `[Don't forget|…] the concert.` (оба варианта ответа, forget и miss, подходят)

---

## 11. can · `a1-can`

В зале и в антракте.
**Заменяется:** Текст 1 (без `figure.scene-img`), Текст 3. **Крючок:** «Grandma, can I come to Europe with you?»

> Диалог: §4 даёт выбор — гардероб или «тот самый вопрос». Взят вопрос
> внучки: он продолжает крючок Текста 1 и оставляет ответ на тему 12.
> Гардероб остаётся запасом (formal), если хаб решит иначе.

```html
<div class="reading-block" data-world="mom">
<div class="text-label">Текст 1 · Из жизни</div>
<div class="mini-text">
<p class="storytext">{{gdau}} can speak English — better than me! She can read the programme. I can't, not yet. But I can drive in Almaty traffic, I can design a kitchen in one day, and I can cook for ten people. {{gson}} can smile, but he can't talk. And the violinist? Look! He can see us, and he can wave with his bow. In the break we eat ice cream, and I say: "In summer I can visit your dad in Lisbon — and {{dau}}, and {{gson}}." {{gdau}} is quiet for a minute. Then she asks: "Grandma, can I come to Europe with you?"</p>
<button class="btn btn-translate" type="button">Показать перевод</button>
<p class="ru-translation">{{gdau.и}} умеет говорить по-английски — лучше меня! Она может прочитать программку. Я не могу, пока нет. Зато я умею водить в пробках Алматы, могу придумать кухню за один день и могу приготовить на десять человек. {{gson.и}} умеет улыбаться, но не умеет говорить. А наш скрипач? Смотри! Он нас видит и машет нам смычком. В антракте мы едим мороженое, и я говорю: «Летом я могу съездить к твоему папе в Лиссабон — и к {{dau.д}}, и к {{gson.д}}». {{gdau.и}} минуту молчит. Потом спрашивает: «Бабушка, а можно мне с тобой в Европу?»</p>
<p class="why-note"><b>Почему так:</b> can — «умею» и «могу»: can speak, can drive, can cook. Отрицание — can't, вопрос — перестановкой: Can I…? После can глагол без to и без -s: he can see, she can speak. Can I come…? — просьба о разрешении, «можно мне…?». С see по-русски can часто не переводят: He can see us — «он нас видит».</p>
</div>
</div>
```

```html
<div class="reading-block" data-world="mom">
<div class="text-label">Текст 3 · Диалог — в антракте</div>
<div class="mini-text">
<div class="dialogue">
<p class="dline"><span class="speaker">{{hero}}:</span> With me? To Europe? Can you say it again?</p>
<p class="dline"><span class="speaker">{{gdau}}:</span> Can I come with you? Please! I can speak English for you!</p>
<p class="dline"><span class="speaker">{{hero}}:</span> But you can't travel without a passport.</p>
<p class="dline"><span class="speaker">{{gdau}}:</span> Can we get one?</p>
<p class="dline"><span class="speaker">{{hero}}:</span> Shh! Look, the orchestra is back.</p>
<p class="dline"><span class="speaker">{{gdau}}:</span> Can you answer, Grandma? Yes or no?</p>
<p class="dline"><span class="speaker">{{hero}}:</span> I can't answer now. After the concert, OK?</p>
</div>
<button class="btn btn-translate" type="button">Показать перевод</button>
<p class="ru-translation"><b>{{hero.и}}:</b> Со мной? В Европу? Можешь повторить?<br><b>{{gdau.и}}:</b> Можно мне с тобой? Пожалуйста! Я могу говорить за тебя по-английски!<br><b>{{hero.и}}:</b> Но без паспорта путешествовать нельзя.<br><b>{{gdau.и}}:</b> А можно его сделать?<br><b>{{hero.и}}:</b> Тсс! Смотри, оркестр вернулся.<br><b>{{gdau.и}}:</b> Ты можешь ответить, бабушка? Да или нет?<br><b>{{hero.и}}:</b> Сейчас не могу. После концерта, хорошо?</p>
<p class="why-note"><b>Почему так:</b> у can три смысла: умение (I can speak English for you), разрешение (Can I come with you? — «можно?»), возможность (I can't answer now — «сейчас не могу»). Can you say it again? — вежливая просьба повторить; в поездке пригодится.</p>
</div>
</div>
```

**Задания — по желанию хаба:** 5. `My son [can] ride a bike already.` → `My grandson [can] smile already.`

---

## 12. some / any · `a1-someany`

Ночь после концерта и неделя после.
**Заменяется:** Текст 1 (без `figure.scene-img`), Текст 3. **Крючок:** «Have I got any doubts? No. Summer. Europe. Me and {{gdau}}.»

```html
<div class="reading-block" data-world="mom">
<div class="text-label">Текст 1 · Из жизни</div>
<div class="mini-text">
<p class="storytext">At night we are in the kitchen. "Is there any soup?" No, there isn't. But we have got some bread and some cheese, and there are some apples from the bazaar. Then I answer her question. "I haven't got any tickets to Europe for you — yet. You haven't got a passport. I haven't got much English. But we have got some time — eight months." {{gdau}} jumps up. On Tuesday her bag is ready: some books, some Almaty apples, some photos from the concert for her dad. Have I got any doubts? No. Summer. Europe. Me and {{gdau}}.</p>
<button class="btn btn-translate" type="button">Показать перевод</button>
<p class="ru-translation">Ночью мы на кухне. «Суп есть?» Нет. Зато у нас есть немного хлеба и сыра, и ещё яблоки с базара. Потом я отвечаю на её вопрос. «Билетов в Европу для тебя у меня пока нет. У тебя нет паспорта. У меня мало английского. Зато у нас есть время — восемь месяцев». {{gdau.и}} подпрыгивает. Во вторник её сумка готова: книги, алматинские яблоки, фото с концерта для папы. Есть ли у меня сомнения? Нет. Лето. Европа. Я и {{gdau.и}}.</p>
<p class="why-note"><b>Почему так:</b> some — в утверждениях: some bread, some time, some photos. any — в вопросах и отрицаниях: Is there any soup? I haven't got any tickets. С одним предметом — a, а не any: haven't got a passport. much English — «много» про то, что не считают поштучно.</p>
</div>
</div>
```

```html
<div class="reading-block" data-world="mom">
<div class="text-label">Текст 3 · Диалог — видеозвонок в Лиссабон</div>
<div class="mini-text">
<div class="dialogue">
<p class="dline"><span class="speaker">{{son1}}:</span> Mum, is {{gdau}} at home now?</p>
<p class="dline"><span class="speaker">{{hero}}:</span> Yes, she is. She's got some photos for you — from the concert.</p>
<p class="dline"><span class="speaker">{{son1}}:</span> Great! And have you got any plans for the summer?</p>
<p class="dline"><span class="speaker">{{hero}}:</span> I've got some plans. Big ones.</p>
<p class="dline"><span class="speaker">{{son1}}:</span> Any for me?</p>
<p class="dline"><span class="speaker">{{hero}}:</span> All of them start in Lisbon.</p>
<p class="dline"><span class="speaker">{{son1}}:</span> In Lisbon? Mum, are there any details?</p>
<p class="dline"><span class="speaker">{{hero}}:</span> Some. Ask your daughter!</p>
</div>
<button class="btn btn-translate" type="button">Показать перевод</button>
<p class="ru-translation"><b>{{son1.и}}:</b> Мам, {{gdau.и}} уже дома?<br><b>{{hero.и}}:</b> Да. У неё для тебя есть фотографии — с концерта.<br><b>{{son1.и}}:</b> Здорово! А у тебя есть планы на лето?<br><b>{{hero.и}}:</b> Есть кое-какие. Большие.<br><b>{{son1.и}}:</b> А для меня есть?<br><b>{{hero.и}}:</b> Все они начинаются в Лиссабоне.<br><b>{{son1.и}}:</b> В Лиссабоне? Мам, а подробности есть?<br><b>{{hero.и}}:</b> Кое-какие. Спроси у дочки!</p>
<p class="why-note"><b>Почему так:</b> some и any могут стоять без существительного, когда оно уже понятно: Any for me? (= any plans), Some. (= some details). Big ones — ones заменяет plans, чтобы не повторять.</p>
</div>
</div>
```

**Задания — по желанию хаба:** 3. `I need [some] help with this report.` → `I need [some] help with this kitchen.`

---

## 13. past of be · `a1-pastbe`

Конец ноября, итоги.
**Заменяется:** Текст 1, Текст 3. **Крючок A1 → A2:** «Now there is a new book on my table: "English for travellers".»

```html
<div class="reading-block" data-world="mom">
<div class="text-label">Текст 1 · Из жизни</div>
<div class="mini-text">
<p class="storytext">Last week was wonderful. {{gdau}} was here for six days. The concert was on Saturday. The orchestra was from Vienna, and our violinist was in the second row. We were in row seven. Were we good at the concert? Yes, we were! I wasn't on my phone, and we weren't loud between the parts. The music was beautiful, and {{gdau}} was very quiet — for two hours! I wasn't tired. I was happy. Now her room is my study again. Yesterday I was at the bookshop. Now there is a new book on my table: "English for travellers".</p>
<button class="btn btn-translate" type="button">Показать перевод</button>
<p class="ru-translation">Прошлая неделя была чудесной. {{gdau.и}} была здесь шесть дней. Концерт был в субботу. Оркестр был из Вены, а наш скрипач сидел во втором ряду. Мы сидели в седьмом ряду. Хорошо ли мы вели себя на концерте? Да! Я не сидела в телефоне, и мы не шумели между частями. Музыка была прекрасной, а {{gdau.и}} была очень тихой — целых два часа! Я не устала. Я была счастлива. Теперь её комната — снова мой кабинет. Вчера я была в книжном. Теперь у меня на столе новая книга: «Английский для путешественников».</p>
<p class="why-note"><b>Почему так:</b> прошедшее от to be: was — I/he/she/it, were — you/we/they. Отрицание — wasn't / weren't, вопрос — перестановкой: Were we good? — Yes, we were. Сравни конец: Now her room is my study again — сейчас уже is, а was/were — только о том, что прошло.</p>
</div>
</div>
```

```html
<div class="reading-block" data-world="mom">
<div class="text-label">Текст 3 · Диалог — {{nb.и}} на лестнице</div>
<div class="mini-text">
<div class="dialogue">
<p class="dline"><span class="speaker">{{nb}}:</span> Where were you all week? Your door was always closed!</p>
<p class="dline"><span class="speaker">{{hero}}:</span> I was at home with {{gdau}}. And on Saturday we were at the concert!</p>
<p class="dline"><span class="speaker">{{nb}}:</span> Was the dress OK?</p>
<p class="dline"><span class="speaker">{{hero}}:</span> It was perfect. Thank you — and thank your granddaughter!</p>
<p class="dline"><span class="speaker">{{nb}}:</span> Was she happy?</p>
<p class="dline"><span class="speaker">{{hero}}:</span> She was very happy. And I was too.</p>
<p class="dline"><span class="speaker">{{nb}}:</span> Were there a lot of people?</p>
<p class="dline"><span class="speaker">{{hero}}:</span> Yes, there were. And one of them was our violinist from Vienna!</p>
</div>
<button class="btn btn-translate" type="button">Показать перевод</button>
<p class="ru-translation"><b>{{nb.и}}:</b> Где ты была всю неделю? У тебя всё время дверь закрыта!<br><b>{{hero.и}}:</b> Я была дома с {{gdau.т}}. А в субботу мы были на концерте!<br><b>{{nb.и}}:</b> Платье подошло?<br><b>{{hero.и}}:</b> Идеально. Спасибо тебе — и твоей внучке!<br><b>{{nb.и}}:</b> Она была довольна?<br><b>{{hero.и}}:</b> Очень. И я тоже.<br><b>{{nb.и}}:</b> Народу было много?<br><b>{{hero.и}}:</b> Да, много. И один из них — наш скрипач из Вены!</p>
<p class="why-note"><b>Почему так:</b> Where were you? — вопросительное слово + were + подлежащее. Was the dress OK? — Yes, it was. Was she happy? — она одна, поэтому was. there were — прошедшее от there are: Were there a lot of people? — Yes, there were.</p>
</div>
</div>
```

**Задания — по желанию хаба:**
1. `I [was] at work yesterday.` → `I [was] at the bookshop yesterday.`
4. `They [were] at the conference yesterday.` → `They [were] at the concert yesterday.`

---

## Не покрыто этим файлом

- Сводные тесты уровня A1 (`index.html` ~L5858 и ~L7086, `data-topic="a1-…"`)
  повторяют фразы Karolina («My daughter is sixteen», «three clients in the
  office»). Если тест в мире мамы общий — те же замены, что выше.
- Картинки к Текстам 1 (сцены K9) — отдельно.
- Рамки Текстов 2 и 4 — уже в plan.md §6.
