# Мир мамы · A2 · тексты для встраивания (6 тем)

Черновик от 09.12.2026 по `design/world-mom/plan.md` (§1 канон, §3 арка A2
«Звонок в дверь», §4 слоты A2, §7 токены) и продолжению `a1-texts.md`.
`index.html` не трогали.

**Как устроено.** Так же, как в A1: у каждой темы два готовых
`reading-block` — Текст 1 «Из жизни» и Текст 3 диалог. Разметка — как у мира
Karolina в той же теме: `storytext` + кнопка + `ru-translation` + `why-note`;
диалог — `dline` / `speaker`, перевод строками через `<br>` (число строк =
числу реплик). Перевод Текста 1 идёт предложение в предложение.

- **Атрибут `data-world="travel"`** — тот, что уже стоит у блоков мира мамы в
  `index.html`.
- **id тем** — значения `data-tense` на экранах A2: `past-simple`,
  `past-continuous`, `present-simple`, `present-continuous`, `future-simple`,
  `future-continuous`.
- **Картинок нет**, блоки без `figure.scene-img`.
- **Крючок** — последние 1–2 предложения Текста 1.
- Тексты 2 и 4 не трогаем (рамки — в plan.md §6; с A2 рамка сказок: «{{hero.и}}
  читает это {{gson.д}} по видео — он пока только слушает.»).

## Раскладка тем

Зима после A1: у внучки нет паспорта, у бабушки — английского, до лета
несколько месяцев.

| # | Тема | id | Когда | Событие (Текст 1) | Кто участвует | Диалог (Текст 3) |
|---|---|---|---|---|---|---|
| 1 | Past Simple | `past-simple` | начало января, рассказ о 31 декабря | Звонок в дверь: на пороге {{son1}}; на второй день {{gdau}} прилетает в Алматы с сотрудницей авиакомпании | {{hero}}, {{son1}}, {{dau}} (по видео), {{gdau}} | {{hero}} / {{nb}}: кто это был |
| 2 | Past Continuous | `past-continuous` | январь | Та же минута крупным планом: салат, видеозвонок, дочь всё знала | {{hero}}, {{dau}}, {{son1}} | {{hero}} / Bakhyt: вода с потолка на кухне Айгуль |
| 3 | Present Simple | `present-simple` | конец января | Обычная зимняя неделя | {{hero}}, Hannah, {{nb}}, {{son2}}, {{gson}}, {{gdau}} | {{hero}} / Hannah: кто что делает по утрам |
| 4 | Present Continuous | `present-continuous` | начало февраля, Алматы | Фото на паспорт с пятой попытки | {{hero}}, {{gdau}}, фотограф, {{son2}} и {{gson}} (по видео) | {{hero}} / {{dau}}: обе «студентки» |
| 5 | Future Simple | `future-simple` | февраль | Карта и маршрут на холодильнике: Лиссабон → Тенерифе → Амстердам → Лёвен | {{hero}}; в планах — все дети | {{hero}} / {{son2}}: где они остановятся |
| 6 | Future Continuous | `future-continuous` | конец февраля | «В это время в июле мы будем лететь»; приходит письмо из визового центра | {{hero}}; в мыслях — {{gdau}}, {{son1}}, {{nb}}, Hannah | {{gdau}} / {{hero}}: будешь всё время говорить по-английски? |

## Сводка замен

| # | Тема | Что заменяется в мире мамы | Крючок |
|---|---|---|---|
| 1 | Past Simple | Текст 1, Текст 3; задания 1, 3, 4 — по желанию | «Mum, about the summer…» |
| 2 | Past Continuous | Текст 1, Текст 3; задание 1 — по желанию | «{{dau}} was laughing. She knew!» |
| 3 | Present Simple | Текст 1, Текст 3; задания 1, 4 — по желанию | «On Fridays {{gdau}} calls me, and we speak only English.» |
| 4 | Present Continuous | Текст 1, Текст 3; задания 1, 2, 6 — по желанию | «Her mouth isn't smiling. But her eyes are!» |
| 5 | Future Simple | Текст 1, Текст 3; задания 3, 4, 6 — по желанию | «…if we get the visas.» |
| 6 | Future Continuous | Текст 1, Текст 3; задания 1, 6 — по желанию | крючок A2 → B1: «It is two pages long!» |

Говорящие в диалогах: {{nb}}, Bakhyt, Hannah — по канону §1; семья — токенами.
Регистр в русских переводах: семья, соседка ({{nb}}), Hannah (с зимы) — «ты»;
Bakhyt и героиня — «вы».

---

## 1. Past Simple · `past-simple`

Начало января: рассказ о новогодней ночи.
**Заменяется:** Текст 1, Текст 3. **Крючок:** «Mum, about the summer…»

```html
<div class="reading-block" data-world="travel">
<div class="text-label">Текст 1 · Из жизни</div>
<div class="mini-text">
<p class="storytext">On 31 December I cooked all day. At ten in the evening I called {{dau}} on video, and we talked about her exams and my English. Then the doorbell rang. "Who is it, Mum?" {{dau}} asked, and she laughed. I opened the door — and there was {{son1}}, with a small suitcase and a big smile! "Surprise! I left Lisbon yesterday," he said. For a minute I didn't say anything. I just hugged him. He stayed three days. On the second day {{gdau}} flew to Almaty — alone, with a woman from the airline! We met her at the airport. She saw her dad and screamed. On the last evening he finished his tea, looked at me and said: "Mum, about the summer…"</p>
<button class="btn btn-translate" type="button">Показать перевод</button>
<p class="ru-translation">31 декабря я весь день готовила. В десять вечера я позвонила {{dau.д}} по видео, и мы поговорили о её экзаменах и моём английском. И тут позвонили в дверь. «Кто это, мам?» — спросила {{dau.и}} и засмеялась. Я открыла дверь — а там {{son1.и}}, с маленьким чемоданом и широкой улыбкой! «Сюрприз! Я вчера вылетел из Лиссабона», — сказал он. Целую минуту я не могла ничего сказать. Просто обняла его. Он пробыл три дня. На второй день {{gdau.и}} прилетела в Алматы — одна, с сотрудницей авиакомпании! Мы встретили её в аэропорту. Она увидела папу и завизжала. В последний вечер он допил чай, посмотрел на меня и сказал: «Мам, насчёт лета…»</p>
<p class="why-note"><b>Почему так:</b> Past Simple — законченные события по порядку: позвонили, открыла, обняла. Правильные глаголы берут -ed: cooked, called, asked, opened, stayed. Неправильные меняются целиком: ring → rang, leave → left, say → said, fly → flew, meet → met, see → saw. В отрицании did уже показывает прошлое, поэтому глагол обычный: I didn't say.</p>
</div>
</div>
```

```html
<div class="reading-block" data-world="travel">
<div class="text-label">Текст 3 · Диалог — кто это был с чемоданом?</div>
<div class="mini-text">
<div class="dialogue">
<p class="dline"><span class="speaker">{{nb}}:</span> Happy New Year! I saw a man with a suitcase at your door. Who was it?</p>
<p class="dline"><span class="speaker">{{hero}}:</span> It was {{son1}}! He came from Lisbon.</p>
<p class="dline"><span class="speaker">{{nb}}:</span> On New Year's Eve? Did you know?</p>
<p class="dline"><span class="speaker">{{hero}}:</span> No, I didn't! {{dau}} knew. She helped him.</p>
<p class="dline"><span class="speaker">{{nb}}:</span> Did you cry?</p>
<p class="dline"><span class="speaker">{{hero}}:</span> A little. Then I gave him two big plates of salad.</p>
<p class="dline"><span class="speaker">{{nb}}:</span> How long did he stay?</p>
<p class="dline"><span class="speaker">{{hero}}:</span> Three days. He left yesterday, and my flat is very quiet now.</p>
</div>
<button class="btn btn-translate" type="button">Показать перевод</button>
<p class="ru-translation"><b>{{nb.и}}:</b> С Новым годом! Я видела у твоей двери мужчину с чемоданом. Кто это был?<br><b>{{hero.и}}:</b> Это был {{son1.и}}! Он приехал из Лиссабона.<br><b>{{nb.и}}:</b> Под Новый год? А ты знала?<br><b>{{hero.и}}:</b> Нет! {{dau.и}} знала. Она ему помогала.<br><b>{{nb.и}}:</b> Ты плакала?<br><b>{{hero.и}}:</b> Немножко. А потом положила ему две большие тарелки салата.<br><b>{{nb.и}}:</b> И сколько он пробыл?<br><b>{{hero.и}}:</b> Три дня. Вчера улетел, и теперь в квартире очень тихо.</p>
<p class="why-note"><b>Почему так:</b> вопрос в Past Simple строится через did + обычный глагол: Did you know? Did you cry? How long did he stay? Краткий ответ — No, I didn't. Без did обходится только to be: Who was it?</p>
</div>
</div>
```

**Задания — по желанию хаба** (ответы те же):
1. `I [visited] three clients yesterday.` → `I [visited] Aigul yesterday.`
3. `[Did] you [see|watch] the new presentation?` → `[Did] you [see|watch] the concert?`
4. `We [had] a great holiday in the mountains last August.` → `We [had] a great New Year this year.`

---

## 2. Past Continuous · `past-continuous`

Январь. Та же новогодняя минута крупным планом.
**Заменяется:** Текст 1, Текст 3. **Крючок:** «{{dau}} was laughing. She knew!»

```html
<div class="reading-block" data-world="travel">
<div class="text-label">Текст 1 · Из жизни</div>
<div class="mini-text">
<p class="storytext">It was almost ten o'clock on New Year's Eve. Outside, snow was falling, and the lights of the city were shining. I was cutting the salad and talking to {{dau}} on video when the doorbell rang. She was sitting in her room in Leuven, and she was smiling all the time. "Mum, put on your nice earrings," she said. While I was looking for them, the bell rang again. I opened the door with a big spoon in my hand. {{son1}} was standing there. He was holding flowers, and he was shaking: he was wearing his thin jacket from Lisbon! I looked at my phone. {{dau}} was laughing. She knew!</p>
<button class="btn btn-translate" type="button">Показать перевод</button>
<p class="ru-translation">Было почти десять часов новогоднего вечера. На улице падал снег, и светились огни города. Я резала салат и разговаривала с {{dau.т}} по видео, когда позвонили в дверь. Она сидела у себя в комнате в Лёвене и всё время улыбалась. «Мам, надень красивые серёжки», — сказала она. Пока я их искала, в дверь позвонили снова. Я открыла с большой ложкой в руке. Там стоял {{son1.и}}. Он держал цветы и весь дрожал: на нём была тонкая лиссабонская куртка! Я посмотрела на телефон. {{dau.и}} хохотала. Она всё знала!</p>
<p class="why-note"><b>Почему так:</b> Past Continuous (was/were + -ing) — фон, то, что уже шло: was cutting, was talking, snow was falling. Past Simple — короткое событие, которое этот фон прервало: the doorbell rang, I opened the door. После while — длинное действие: While I was looking for them. А knew — в Past Simple: «знать» это состояние, формы на -ing у него нет.</p>
</div>
</div>
```

```html
<div class="reading-block" data-world="travel">
<div class="text-label">Текст 3 · Диалог — вода с потолка</div>
<div class="mini-text">
<div class="dialogue">
<p class="dline"><span class="speaker">{{hero}}:</span> Bakhyt, there is water on Aigul's new table! What happened?</p>
<p class="dline"><span class="speaker">Bakhyt:</span> The water was coming through the ceiling when I arrived.</p>
<p class="dline"><span class="speaker">{{hero}}:</span> And what were you doing at nine? You had a meeting here at nine.</p>
<p class="dline"><span class="speaker">Bakhyt:</span> I was driving. The traffic was terrible.</p>
<p class="dline"><span class="speaker">{{hero}}:</span> And the man upstairs? What was he doing?</p>
<p class="dline"><span class="speaker">Bakhyt:</span> He was having a bath. He was singing, and he wasn't looking at the water.</p>
<p class="dline"><span class="speaker">{{hero}}:</span> Singing! And the ceiling?</p>
<p class="dline"><span class="speaker">Bakhyt:</span> No problem. I can fix it tomorrow.</p>
<p class="dline"><span class="speaker">{{hero}}:</span> Tomorrow? You were always saying "tomorrow" in autumn!</p>
</div>
<button class="btn btn-translate" type="button">Показать перевод</button>
<p class="ru-translation"><b>{{hero.и}}:</b> Бахыт, на новом столе у Айгуль вода! Что случилось?<br><b>Бахыт:</b> Когда я приехал, вода уже лилась с потолка.<br><b>{{hero.и}}:</b> А что вы делали в девять? У вас здесь в девять была встреча.<br><b>Бахыт:</b> Я был за рулём. Пробки были жуткие.<br><b>{{hero.и}}:</b> А сосед сверху? Он что делал?<br><b>Бахыт:</b> Принимал ванну. Пел и на воду не смотрел.<br><b>{{hero.и}}:</b> Пел! А потолок?<br><b>Бахыт:</b> Не проблема. Завтра могу починить.<br><b>{{hero.и}}:</b> Завтра? Вы осенью вечно говорили «завтра»!</p>
<p class="why-note"><b>Почему так:</b> «алиби» — вопрос о том, что шло в тот момент: What were you doing at nine? — I was driving. was coming … when I arrived: вода уже лилась (длинное), а он приехал (короткое). Отрицание — wasn't looking. You were always saying "tomorrow" — always + was/were + -ing: так ворчат о том, что повторялось и раздражало.</p>
</div>
</div>
```

**Задания — по желанию хаба:** 1. `…my son [was doing] his homework.` → `…my granddaughter [was doing] her homework.`

---

## 3. Present Simple · `present-simple`

Конец января. Обычная зимняя неделя.
**Заменяется:** Текст 1, Текст 3. **Крючок:** «On Fridays {{gdau}} calls me, and we speak only English.»

```html
<div class="reading-block" data-world="travel">
<div class="text-label">Текст 1 · Из жизни</div>
<div class="mini-text">
<p class="storytext">In winter my week is simple, and I like it. On Mondays and Thursdays I work: I draw kitchens, I choose colours, and I argue with Bakhyt. On Tuesdays I have an English lesson with Hannah. She lives next door, so I go there in my slippers. She speaks slowly, and I write every new word in my notebook. On Saturdays {{nb}} and I go to the weekend fair. She always finds the best potatoes. On Sundays {{son2}} calls from Amsterdam, and I read a story to {{gson}} in English. {{gson}} doesn't understand a word, but he never corrects me. Do I make mistakes? Of course I do. And somebody always hears them: on Fridays {{gdau}} calls me, and we speak only English.</p>
<button class="btn btn-translate" type="button">Показать перевод</button>
<p class="ru-translation">Зимой неделя у меня простая, и мне это нравится. По понедельникам и четвергам я работаю: рисую кухни, подбираю цвета и спорю с Бахытом. По вторникам у меня урок английского с Ханной. Она живёт рядом, так что я хожу к ней в тапочках. Она говорит медленно, а я записываю каждое новое слово в тетрадь. По субботам мы с {{nb.т}} ездим на ярмарку выходного дня. Она всегда находит самую лучшую картошку. По воскресеньям из Амстердама звонит {{son2.и}}, и я читаю {{gson.д}} сказку на английском. {{gson.и}} не понимает ни слова, зато никогда меня не поправляет. Делаю ли я ошибки? Конечно, делаю. И кое-кто всегда их слышит: по пятницам мне звонит {{gdau.и}}, и мы говорим только по-английски.</p>
<p class="why-note"><b>Почему так:</b> Present Simple — то, что повторяется: on Tuesdays, every, always, never. У he/she глагол с -s: she lives, she speaks, she finds, {{son2}} calls. Отрицание для него — doesn't + глагол без -s: doesn't understand. Вопрос — Do I make mistakes? — Of course I do.</p>
</div>
</div>
```

```html
<div class="reading-block" data-world="travel">
<div class="text-label">Текст 3 · Диалог — у кого какое утро</div>
<div class="mini-text">
<div class="dialogue">
<p class="dline"><span class="speaker">Hannah:</span> What time do you usually get up?</p>
<p class="dline"><span class="speaker">{{hero}}:</span> I get up at six. I make coffee and look at the mountains.</p>
<p class="dline"><span class="speaker">Hannah:</span> Every morning? Don't you get bored?</p>
<p class="dline"><span class="speaker">{{hero}}:</span> No, I don't. They look different every day. And what do you do in the morning?</p>
<p class="dline"><span class="speaker">Hannah:</span> I get up at eight, and then I look for my keys.</p>
<p class="dline"><span class="speaker">{{hero}}:</span> Every morning?</p>
<p class="dline"><span class="speaker">Hannah:</span> Every morning. My first lesson starts at nine, and my pupils don't like waiting.</p>
<p class="dline"><span class="speaker">{{hero}}:</span> Does your best pupil live next door?</p>
<p class="dline"><span class="speaker">Hannah:</span> Yes, she does. And she always does her homework!</p>
</div>
<button class="btn btn-translate" type="button">Показать перевод</button>
<p class="ru-translation"><b>Ханна:</b> Во сколько ты обычно встаёшь?<br><b>{{hero.и}}:</b> В шесть. Варю кофе и смотрю на горы.<br><b>Ханна:</b> Каждое утро? И не надоедает?<br><b>{{hero.и}}:</b> Нет. Они каждый день разные. А ты что делаешь по утрам?<br><b>Ханна:</b> Встаю в восемь, а потом ищу ключи.<br><b>{{hero.и}}:</b> Каждое утро?<br><b>Ханна:</b> Каждое. Первый урок у меня в девять, а мои ученики ждать не любят.<br><b>{{hero.и}}:</b> А твоя лучшая ученица живёт по соседству?<br><b>Ханна:</b> Да. И она всегда делает домашнее задание!</p>
<p class="why-note"><b>Почему так:</b> вопросы о привычках — do/does + подлежащее + глагол: What time do you get up? Does your best pupil live next door? В кратком ответе повторяют do/does: No, I don't. Yes, she does. -s есть только у he/she/it: my lesson starts, но my pupils don't like.</p>
</div>
</div>
```

**Задания — по желанию хаба:**
1. `My son [plays] football on Tuesdays.` → `My granddaughter [plays] with her friends on Tuesdays.`
4. `Our team [meets] clients every month.` → `My friend Aigul [meets] me every month.`

---

## 4. Present Continuous · `present-continuous`

Начало февраля, Алматы. Фото на паспорт.
**Заменяется:** Текст 1, Текст 3. **Крючок:** «Her mouth isn't smiling. But her eyes are!»

```html
<div class="reading-block" data-world="travel">
<div class="text-label">Текст 1 · Из жизни</div>
<div class="mini-text">
<p class="storytext">Today {{gdau}} is with me in Almaty for the weekend, and we are at the photographer's. She needs a photo for her new passport. Right now she is sitting on a chair in front of a white wall. "Don't smile, please," says the photographer. "I'm not smiling!" says {{gdau}}. But she is. We are looking at photo number two, and she is smiling there too. Now we are doing photo number three, and my phone is ringing. It's {{son2}} on video: {{gson}} is laughing, because his first tooth is coming! {{gdau}} is laughing with him. The photographer isn't laughing. He is drinking water and shaking his head. "Think about maths," I say. This is photo number five. Her mouth isn't smiling. But her eyes are!</p>
<button class="btn btn-translate" type="button">Показать перевод</button>
<p class="ru-translation">Сегодня {{gdau.и}} у меня в Алматы на выходные, и мы с ней у фотографа. Ей нужно фото на новый паспорт. Сейчас она сидит на стуле перед белой стеной. «Не улыбайся, пожалуйста», — говорит фотограф. «Я не улыбаюсь!» — говорит {{gdau.и}}. А сама улыбается. Мы смотрим фото номер два — и там она тоже улыбается. Теперь мы делаем третье фото, и у меня звонит телефон. Это {{son2.и}} по видео: {{gson.и}} смеётся, потому что у него лезет первый зуб! {{gdau.и}} смеётся вместе с ним. Фотограф не смеётся. Он пьёт воду и качает головой. «Думай о математике», — говорю я. Это фото номер пять. Губы не улыбаются. А глаза — да!</p>
<p class="why-note"><b>Почему так:</b> Present Continuous (am/is/are + -ing) — то, что происходит прямо сейчас: is sitting, is ringing, is laughing, are doing. Отрицание — I'm not smiling, isn't laughing. А needs остаётся в Present Simple: «нужно» — состояние, а не действие. But she is и But her eyes are — это короткое «is smiling», «are smiling»: smiling второй раз не говорят.</p>
</div>
</div>
```

```html
<div class="reading-block" data-world="travel">
<div class="text-label">Текст 3 · Диалог — видеозвонок в Лёвен</div>
<div class="mini-text">
<div class="dialogue">
<p class="dline"><span class="speaker">{{hero}}:</span> Hi, darling! What are you doing? Are you studying?</p>
<p class="dline"><span class="speaker">{{dau}}:</span> Yes, Mum. I'm taking an exam tomorrow!</p>
<p class="dline"><span class="speaker">{{hero}}:</span> But you're eating ice cream. In winter!</p>
<p class="dline"><span class="speaker">{{dau}}:</span> I'm studying and eating. It's helping.</p>
<p class="dline"><span class="speaker">{{dau}}:</span> And what are you doing? Why are you holding a pencil?</p>
<p class="dline"><span class="speaker">{{hero}}:</span> I'm doing my homework. Hannah is waiting for it.</p>
<p class="dline"><span class="speaker">{{dau}}:</span> You're studying too? Mum, we're both students now!</p>
<p class="dline"><span class="speaker">{{hero}}:</span> Yes, we are. Where is my ice cream?</p>
</div>
<button class="btn btn-translate" type="button">Показать перевод</button>
<p class="ru-translation"><b>{{hero.и}}:</b> Привет, милая! Чем занимаешься? Учишь?<br><b>{{dau.и}}:</b> Да, мам. У меня завтра экзамен!<br><b>{{hero.и}}:</b> Но ты же ешь мороженое. Зимой!<br><b>{{dau.и}}:</b> Я учу и ем. Это помогает.<br><b>{{dau.и}}:</b> А ты что делаешь? Почему у тебя в руке карандаш?<br><b>{{hero.и}}:</b> Делаю домашнее задание. Ханна его ждёт.<br><b>{{dau.и}}:</b> Ты тоже учишься? Мам, мы теперь обе студентки!<br><b>{{hero.и}}:</b> Вот именно. Где моё мороженое?</p>
<p class="why-note"><b>Почему так:</b> вопрос — am/are/is вперёд: What are you doing? Are you studying? Почти весь разговор — о том, что идёт прямо сейчас: you're eating, I'm doing, is waiting. А I'm taking an exam tomorrow — про завтра: так говорят о том, что уже назначено.</p>
</div>
</div>
```

**Задания — по желанию хаба:**
1. `Right now, I [am writing] a report.` → `Right now, I [am writing] a message.`
2. `[Is] your son [doing] his homework at the moment?` → `[Is] your granddaughter [doing] her homework at the moment?`
6. `[Are] you working on the report at the moment?` → `[Are] you working on the kitchen at the moment?`

---

## 5. Future Simple · `future-simple`

Февраль. Маршрут на холодильнике.
**Заменяется:** Текст 1, Текст 3. **Крючок:** «…if we get the visas.»

```html
<div class="reading-block" data-world="travel">
<div class="text-label">Текст 1 · Из жизни</div>
<div class="mini-text">
<p class="storytext">Now there is a big map of Europe on my fridge, with a red line on it. This summer {{gdau}} and I are going to visit four places. First we are going to fly to Lisbon. {{son1}} will meet us at the airport, and I think he will take us on his yellow tram. Then we are going to fly to Tenerife. We'll see the ocean and a real volcano! After that we'll go to Amsterdam, because {{gson}} is going to have his first birthday. He won't remember it, but I will. At the end we'll take a train to Leuven, and {{dau}} will show us her city. Will I understand people there? Yes, I will. I'm going to learn five new words every day. It will be a wonderful summer — if we get the visas.</p>
<button class="btn btn-translate" type="button">Показать перевод</button>
<p class="ru-translation">Теперь на моём холодильнике висит большая карта Европы, а на ней красная линия. Этим летом мы с {{gdau.т}} собираемся побывать в четырёх местах. Сначала полетим в Лиссабон. {{son1.и}} встретит нас в аэропорту и, думаю, прокатит на своём жёлтом трамвае. Потом полетим на Тенерифе. Увидим океан и настоящий вулкан! После этого поедем в Амстердам, потому что у {{gson.р}} будет первый день рождения. Он его не запомнит, а я запомню. В конце сядем на поезд до Лёвена, и {{dau.и}} покажет нам свой город. Буду ли я понимать людей там? Да, буду. Я собираюсь учить по пять новых слов в день. Лето будет чудесным — если нам дадут визы.</p>
<p class="why-note"><b>Почему так:</b> be going to — план, который уже решён (он на карте): are going to visit, are going to fly, I'm going to learn. will — что, как я думаю, случится: he will meet us, we'll see, it will be wonderful. Отрицание — won't remember. После if про будущее — настоящее время: if we get the visas, а не will get.</p>
</div>
</div>
```

```html
<div class="reading-block" data-world="travel">
<div class="text-label">Текст 3 · Диалог — где вы будете спать?</div>
<div class="mini-text">
<div class="dialogue">
<p class="dline"><span class="speaker">{{son2}}:</span> Mum, when are you going to come to Amsterdam?</p>
<p class="dline"><span class="speaker">{{hero}}:</span> In July. We're going to be there for {{gson}}'s birthday.</p>
<p class="dline"><span class="speaker">{{son2}}:</span> Great! Will you stay with us?</p>
<p class="dline"><span class="speaker">{{hero}}:</span> Of course we will! Will there be a bed for me?</p>
<p class="dline"><span class="speaker">{{son2}}:</span> There will be a sofa. I'll buy a new pillow.</p>
<p class="dline"><span class="speaker">{{hero}}:</span> Then I'll cook plov for the party.</p>
<p class="dline"><span class="speaker">{{son2}}:</span> Perfect. And maybe {{gson}} will walk by then. I think he'll walk to me first.</p>
<p class="dline"><span class="speaker">{{hero}}:</span> We'll see!</p>
</div>
<button class="btn btn-translate" type="button">Показать перевод</button>
<p class="ru-translation"><b>{{son2.и}}:</b> Мам, когда вы собираетесь в Амстердам?<br><b>{{hero.и}}:</b> В июле. Мы будем у вас на день рождения {{gson.р}}.<br><b>{{son2.и}}:</b> Здорово! Остановитесь у нас?<br><b>{{hero.и}}:</b> Конечно! А кровать для меня будет?<br><b>{{son2.и}}:</b> Будет диван. Я куплю новую подушку.<br><b>{{hero.и}}:</b> Тогда я приготовлю на праздник плов.<br><b>{{son2.и}}:</b> Отлично. А {{gson.и}} к тому времени, может, уже пойдёт. Думаю, первые шаги он сделает ко мне.<br><b>{{hero.и}}:</b> Посмотрим!</p>
<p class="why-note"><b>Почему так:</b> are you going to come — вопрос о планах. I'll buy, I'll cook — решили прямо сейчас, в разговоре. I think he'll walk — предположение. Краткий ответ на Will you…? — Of course we will, без глагола stay. There will be — будущее от there is.</p>
</div>
</div>
```

**Задания — по желанию хаба:**
3. `My son [is going to start] a new class next month.` → `My granddaughter [is going to start] a new class next month.`
4. `Don't worry, I [will help] you with the report.` → `Don't worry, I [will help] you with the suitcase.`
6. `We [aren't going to] travel this year — we don't have enough money.` → `We [aren't going to] travel this winter — it's too cold.`

---

## 6. Future Continuous · `future-continuous`

Конец февраля. Мысли о лете и письмо из визового центра.
**Заменяется:** Текст 1, Текст 3. **Крючок A2 → B1:** «It is two pages long!»

```html
<div class="reading-block" data-world="travel">
<div class="text-label">Текст 1 · Из жизни</div>
<div class="mini-text">
<p class="storytext">It is the end of February, and there is still snow outside. But in my head it is summer. This time in July, {{gdau}} and I will be flying to Lisbon. She will be sitting next to the window, and she will be asking questions. I will be reading my book, "English for travellers". {{son1}} will be waiting for us at the airport with flowers — I hope he won't be wearing that thin jacket! In the evening we will be walking by the ocean. Here in Almaty, {{nb}} will be watering Mister Green, and Hannah will be waiting for my photos. Will I be speaking English all day? Of course I will! Then my phone makes a sound. It is a letter from the visa centre: a list of papers for a child. It is two pages long!</p>
<button class="btn btn-translate" type="button">Показать перевод</button>
<p class="ru-translation">Конец февраля, а за окном всё ещё снег. Но в голове у меня лето. В это время в июле мы с {{gdau.т}} будем лететь в Лиссабон. Она будет сидеть у окна и задавать вопросы. Я буду читать свою книгу «Английский для путешественников». {{son1.и}} будет ждать нас в аэропорту с цветами — надеюсь, не в той тонкой куртке! Вечером мы будем гулять у океана. Здесь, в Алматы, {{nb.и}} будет поливать Мистера Грина, а Ханна — ждать мои фотографии. Буду ли я целый день говорить по-английски? Конечно, буду! Тут мой телефон пикает. Это письмо из визового центра: список документов на ребёнка. На двух страницах!</p>
<p class="why-note"><b>Почему так:</b> Future Continuous (will be + -ing) — заглянуть в будущую минуту и увидеть, что там как раз происходит: This time in July we will be flying. She will be sitting, he will be waiting. Для всех лиц одна форма: will be, без -s. Конец текста — снова настоящее: это происходит уже сегодня.</p>
</div>
</div>
```

```html
<div class="reading-block" data-world="travel">
<div class="text-label">Текст 3 · Диалог — а что буду делать я?</div>
<div class="mini-text">
<div class="dialogue">
<p class="dline"><span class="speaker">{{gdau}}:</span> Grandma, what will you be doing on our first morning in Lisbon?</p>
<p class="dline"><span class="speaker">{{hero}}:</span> I'll be drinking coffee and looking at the ocean.</p>
<p class="dline"><span class="speaker">{{gdau}}:</span> Will you be speaking English all the time?</p>
<p class="dline"><span class="speaker">{{hero}}:</span> Yes, I will. In the café, on the tram and in the shops.</p>
<p class="dline"><span class="speaker">{{gdau}}:</span> And at night?</p>
<p class="dline"><span class="speaker">{{hero}}:</span> At night I'll be sleeping. In English!</p>
<p class="dline"><span class="speaker">{{gdau}}:</span> And what will I be doing?</p>
<p class="dline"><span class="speaker">{{hero}}:</span> You'll be sitting next to me and checking my mistakes.</p>
<p class="dline"><span class="speaker">{{gdau}}:</span> Oh. I'll be very busy!</p>
</div>
<button class="btn btn-translate" type="button">Показать перевод</button>
<p class="ru-translation"><b>{{gdau.и}}:</b> Бабушка, что ты будешь делать в наше первое утро в Лиссабоне?<br><b>{{hero.и}}:</b> Буду пить кофе и смотреть на океан.<br><b>{{gdau.и}}:</b> А ты всё время будешь говорить по-английски?<br><b>{{hero.и}}:</b> Да. В кафе, в трамвае и в магазинах.<br><b>{{gdau.и}}:</b> А ночью?<br><b>{{hero.и}}:</b> Ночью буду спать. По-английски!<br><b>{{gdau.и}}:</b> А я что буду делать?<br><b>{{hero.и}}:</b> Сидеть рядом и проверять мои ошибки.<br><b>{{gdau.и}}:</b> Ого. Работы у меня будет много!</p>
<p class="why-note"><b>Почему так:</b> What will you be doing…? — вопрос о том, чем человек будет занят в тот момент. Will you be speaking…? — Yes, I will: в кратком ответе только will. I'll be drinking and looking — will be один раз на два глагола. Последняя фраза — I'll be very busy: перед busy просто will be, без -ing.</p>
</div>
</div>
```

**Задания — по желанию хаба:**
1. `This time next week, I [will be presenting] our new product to a client.` → `This time next week, I [will be presenting] my new idea to Aigul.`
6. `Next Monday at 10 am, they [will be traveling|will be travelling] to Astana.` → `…to Astana.` (без замены)

---

## Не покрыто этим файлом

- «Правило» и примеры тем A2 (там «my son plays football», «client meeting») —
  следующий шаг конвейера, вместе со встраиванием.
- Сводные тесты уровня A2 в `index.html`.
- Карточки сцен и картинки.
- Рамки Текстов 2 для A2 (в plan.md §6 рамки есть только для A1).
- Сюжетные названия частей — в `design/story-part-titles.md`, раздел «Части
  главы A2».

## Сомнения — для хаба

1. **Двоюродные сёстры не написаны.** В диалоге Future Simple взят запасной
   вариант из §4 ({{hero}} / {{son2}}): разрешения показывать сестёр нет. К
   тому же вариант с сёстрами в плане — про посылку «до Нового года», а по
   сюжету A2 это уже февраль: если хозяин разрешит, реплики надо переписать.
2. **Невестка в A2 не появляется совсем** — ни в одном тексте. На Тенерифе
   сказано только про океан и вулкан; её родители всплывают в B1 с кухней.
3. **{{son1}} летит к дочери в Шымкент** на второй день (в плане этого нет).
   Без этого выходит, что отец прилетел на три дня и ребёнка не увидел. Мать
   внучки не упоминается.
4. **Паспорт снимают в Шымкенте** в начале февраля, бабушка туда приехала. Как
   подаётся сам паспорт (нужны ли родители), не говорим.
5. **«Mum, about the summer…»** (крючок темы 1) прямо дальше не раскрывается:
   что сказал {{son1}}, видно только по карте в теме 5. Можно добавить в
   диалог темы 1 пару реплик с ответом или оставить интригой до B1 (письмо от
   папы).
6. **Грамматика вперёд.** В Past Simple и Past Continuous формы своего времени
   плюс was/were, there was, can. В теме 5 есть «if we get the visas»
   (ловушка из «Правила» темы); в теме 4 — «I'm taking an exam tomorrow»
   (договорённое будущее, оно есть в «Правиле» темы).
7. **Слова на границе A2:** *argue*, *slippers*, *photographer*, *ceiling*,
   *volcano*, *suitcase*. Все нужны сюжету; если хаб считает иначе, проще
   всего заменить *argue with Bakhyt* на *talk to Bakhyt* (но уйдёт шутка).
8. **Длина.** Тексты 1 — около 110–140 слов, чуть длиннее, чем у Karolina в
   A2; диалоги — 8–9 реплик против 6. Если нужно строго, режутся без потери
   сюжета последние шутки в диалогах.
9. **Bakhyt и героиня на «вы»** в переводе: в §7 про него не сказано, регистр
   в каноне neutral. С Hannah с зимы — «ты» (в A1 при знакомстве было «вы»).
10. **Первые шаги {{gson.р}}** (диалог темы 5) — заготовка под финал B2, где он
    идёт к бабушке.

## Решения хаба (09.12)

- Черновик принят; правки хаба: Bakhyt — «You were always saying "tomorrow"»
  (always + Past Continuous вместо «all autumn»); Hannah — «Does your best
  pupil live next door?» (лучшая ученица — сама героиня).
- Сомнения 2, 4–10 — оставить как есть. Слова на границе A2 — оставить,
  перевод по тапу.
- Сомнение 1 (сёстры) — запасной вариант с {{son2}} остаётся до разрешения.
- Сомнение 3, 4 — **переделано по решению хозяина**: Шымкент и порог дома
  внучки не показываем. {{gdau}} сама прилетает в Алматы с сотрудницей
  авиакомпании, её встречают в аэропорту; фото на паспорт — в Алматы.
  Правило канона — `plan.md` §1 «Семья», «Внучка: только нейтральная
  территория».
- Замены в заданиях «по желанию» — принять все, делать при встраивании.
