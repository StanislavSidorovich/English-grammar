# Второй мир английского курса: героиня в Алматы, дети в Европе (K9-mom, v2)

План v2 от 07.12.2026: переписан под реальную семью хозяина. Образец формы —
`design/world/plan.md` (мир Karolina), метод — `../storyline-method.md`.
`index.html` в этой сессии не менялся, коммита нет (коммитит хаб).

В файле: два мира (раздел 0), канон (1), год (2), сюжетные арки и события
(3), слоты по темам — A1 подробно (4), Speaking и Talk (5), рамки текстов 2
и 4, книга (6), токены семьи (7), открытые вопросы (8).

**Пометки.** Решения хозяина — без пометки. События и люди, придуманные
автором плана, — **[выдум.]**. Реальные места и события, которые хозяин
разрешил, — **[реал.]**. Где факт стоит проверить — **[уточнить]**.

**Главная идея мира (со слов хозяина).** Настоящие люди, но альтернативная
жизнь: реальные места и события, к ним выдуманные — с накладками,
сюрпризами и маленькими победами. Мечты героини вплетены тихо, по ходу.
Интрига тёплая: без драм про здоровье, деньги, разводы.

**Запреты мира.** Возраст героини в текстах не называть. Мужа или партнёра
нет: не упоминать, не намекать. Сдачу квартир не упоминать. Слово
*retired* / «пенсия» не использовать. Деньги героини не обсуждать (у неё
накопления и активы — это фон, не тема). Бывшую жену старшего сына и её
родителей не упоминать: внучка просто «живёт в Шымкенте». Названия
университетов и стартапа не давать. Реальные места и события — можно
(Дворец Республики, Зелёный базар, Тейде и т. п.); бренды, авиакомпании,
магазины — нет.

---

## 0. Решение хаба: одно приложение, два мира

Грамматика, правила, задания, интерфейс — общие. У каждого мира свои
канон, тексты «Из жизни» (Текст 1), диалоги (Текст 3), сцены Speaking,
Talk, рамки к Текстам 2 и 4, картинки. Мир выбирается при первом запуске.

**Правило:** мир мамы заполняет те же слоты, что мир Karolina, с той же
грамматической целью. Текст 1 темы *have got* набит *have got*, текст
темы *passive* — пассивом. Меняется жизнь, не грамматика. Длина и уровень
лексики — как у Текста 1 мира Karolina в той же теме (A1: 8–11
предложений, ~90–130 слов; диалог 5–8 реплик).

Для механики (решает хаб):

- признак мира у блоков (`data-world`) или наборы `SP_SCENES` / `TK_DATA`
  на мир;
- имена семьи — токены своего мира (раздел 7), не общие с миром Karolina
  (`{{son}}`, `{{daughter}}` там уже заняты);
- задания и «Почему так», которые цитируют Текст 1, — либо без цитат, либо
  в двух вариантах;
- Тексты 2 и 4 общие, у мира только своя рамка в одну строку (раздел 6).

---

## 1. Канон

Если текст спорит с каноном, правится текст. Канон меняется только явно,
сначала здесь.

### Героиня

- **Имя — переменная, по умолчанию пока нет** (решим позже). В текстах —
  токен `{{hero}}` (раздел 7).
- **Возраст в текстах не называем.** Для картинок — женщина под 60,
  ухоженная, энергичная.
- **Дом.** Квартира на **седьмом этаже**, почти в центре **Алматы**. Из
  окна — горы. До Дворца Республики — недалеко (в тексте «ten minutes by
  car», без адреса) [выдум. расстояние].
- **Чем живёт.** Не пенсионерка и не в офисе: живёт на накопления и
  активы (в тексте об этом ни слова). **Дизайн интерьеров для знакомых** —
  её дело и её «работа» в рабочих слотах курса (клиент, поставщик, бригада,
  бюджет). В A1: «I design interiors for my friends».
- **Язык.** Родной — русский. Английский — A1–A2, учит всерьёз с этой
  осени. **Зачем** (мотор сюжета): ездить по Европе к детям самой, без
  переводчика; внук растёт в Амстердаме и заговорит по-голландски и
  по-английски; внучка учит английский в школе и уже говорит лучше
  бабушки — это и смешно, и задевает [выдум.: «лучше бабушки»; уточнить,
  учит ли внучка английский].
- **Характер.** Активная, всё организует сама, решения принимает быстро.
  Смеётся над своими ошибками в английском [выдум.].
- **Тихие мечты** (не цели сюжета, а то, что прорастает по ходу)
  [выдум., хозяин может заменить реальными]:
  1. собрать всех детей за одним столом — они в четырёх странах;
  2. показать внучке мир;
  3. услышать Венский симфонический — в Вене;
  4. сделать проект интерьера за границей;
  5. справиться в поездке по-английски самой.

### Семья

Все члены семьи — **токены** (раздел 7): публичная версия подставляет
условные имена, семейная — настоящие. Ниже — условные имена.

| Кто | Токен | Публично | Что о нём | Где | Регистр |
|---|---|---|---|---|---|
| старший сын | `{{son1}}` | **Mark** / Марк | 40 лет; магистратура Business Intelligence в Лиссабоне (университет не называем); в A1 — «a student in Lisbon, he studies data»; отец внучки | Лиссабон | informal, «Mum» |
| второй сын | `{{son2}}` | **Anton** / Антон | 33 года; свой стартап в Амстердаме (название не даём); гражданин Нидерландов | Амстердам | informal, «Mum» |
| его жена | `{{dil}}` | **Polina** / Полина | из Петербурга, давно в Амстердаме, гражданка Нидерландов, говорит по-русски; её родители живут на Тенерифе | Амстердам | informal, тепло |
| внук | `{{gson}}` | **Leo** / Лео | сын второго сына; осенью — несколько месяцев, ещё не говорит; первый день рождения — летом (B2) [вывод из «~полгода» в декабре; уточнить месяц] | Амстердам | — |
| дочь | `{{dau}}` | **Sonya** / Соня | учится в Лёвене (Бельгия), что-то практическое про Information Systems (университет не называем); в A1 — «a student in Leuven, in Belgium» | Лёвен | informal, «Mum» |
| внучка | `{{gdau}}` | **Amira** / Амира | дочь старшего сына, 10 лет, живёт в Шымкенте; учит английский в школе [уточнить]; любопытная, всё спрашивает, командует бабушкой [выдум. характер] | Шымкент | informal, «Grandma» |
| родители невестки | — | без имён: «{{dil}}'s parents», «{{dil}}'s mum» | петербуржцы, живут на Тенерифе | Тенерифе | polite → informal |

**Внучка: только нейтральная территория** (решение хозяина 09.12). Мать
внучки в мире не существует: ни в текстах, ни в репликах, ни в конфликтах.
Дом внучки в Шымкенте и его порог не показываем. Встречи — в Алматы, в
аэропорту, в поездке: {{gdau}} (10 лет) летает сама, с сотрудником
авиакомпании; её встречают {{hero}} или {{son1}}. Документы ребёнка (паспорт,
визы) — без упоминания родителей и согласий.

Сноха из Петербурга говорит по-русски — в жизни с ней по-русски. В текстах
курса все диалоги на английском: это условность учебника, как в мире
Karolina с сёстрами. В русских переводах — как обычно.

**Обращения.** Дети зовут героиню **Mum**, внуки — **Grandma**, по
имени — подруги, соседи, клиенты. Так строк с `{{hero}}` меньше.

### Люди вокруг [выдум.]

| Кто | Что о нём | Где в курсе | Регистр |
|---|---|---|---|
| **Hannah** | новая соседка по площадке на 7-м этаже, ирландка, учит детей английскому в Алматы; первая, с кем героиня говорит по-английски каждый день | A1 to be; A2 present simple; Speaking meet | informal-polite → informal |
| **Vera** (Вера), в текстах `{{nb}}` | соседка и подруга, лет на десять старше героини — пожилая, бодрая; живёт в том же доме этажом ниже. Вместе ездят на ярмарку выходного дня за продуктами, подвозят друг друга по делам; иногда вместе в театр и на концерты; поливает цветы, когда героиня в Европе (возраст в текстах цифрой не называть) | A1 plurals (ярмарка), past of be; B1 so/such, question tags | informal |
| **Aigul** (Айгуль) | подруга со школы, заказчица: кухня и гостиная в старой квартире в центре; её сын работает во Дворце Республики — отсюда билеты на концерт | A1 articles, pronouns; Speaking client | neutral |
| **Bakhyt** (Бахыт) | прораб, надёжный, но вечно «завтра» | A2 past continuous; B2 modal perfects | neutral |
| **скрипач из Вены** | музыкант Венского симфонического, потерялся у Дворца Республики; героиня с внучкой показали дорогу; потом машет им со сцены. Имя — **Stefan** | A1 imperatives, can, past of be; B2 финал | polite |
| **Carmen** | хозяйка маленькой студии интерьеров на Тенерифе; видит кухню, которую героиня спроектировала для родителей невестки, и зовёт работать вместе | B2; Speaking star, questions | formal → neutral |
| сотрудница визового центра | собеседование и документы на визы | B1; Speaking recruiter | formal |

Эпизодические без имён: бариста, продавец на Зелёном базаре, кассир
Дворца Республики, гардеробщица, бортпроводница, пограничник в Лиссабоне,
кондуктор трамвая, строители на Тенерифе, курьер.

**Двоюродные сёстры в Шымкенте** (реальные, на вторых ролях; **съёмный
слот**: хозяин ещё решит, показывать ли их). Две сестры, токены
`{{cous1}}`, `{{cous2}}` (раздел 7). Героиня ездит к ним редко, примерно
раз в год на несколько дней; эту поездку удобно совместить с внучкой в
Шымкенте. Внешность не описывать, карточек и картинок для них нет. В
курсе они живут **только в одном месте** — A2 future simple, диалог
(раздел 4): видеозвонок про подарки к Новому году и весеннюю поездку в
Шымкент. Больше нигде не упоминать. Убрать = вернуть в этот диалог
запасной вариант ({{hero}} / {{son2}}) и удалить их строку в разделе 7.
Главная нить Шымкента — внучка.

### Места

- **Алматы [реал.]:** квартира на 7-м этаже (вид на горы, лифт, площадка
  с соседкой Hannah), **Дворец Республики** (концерт), **Зелёный базар**
  (апорт, сухофрукты), **ярмарка выходного дня** (продукты, ездят с Верой по
  субботам) [выдум. эпизоды], квартира Айгуль, строительный рынок, аэропорт.
- **Шымкент [реал.]:** дом внучки — «за краем карты»; поезд или самолёт
  туда, видеозвонки.
- **Лиссабон [реал.]:** холмы, жёлтый трамвай, океан, комната сына;
  университет не называем.
- **Тенерифе [реал.]:** дом родителей невестки, вулкан **Тейде**, океан.
- **Амстердам [реал.]:** квартира второго сына, каналы, велосипеды, парк,
  Лео в коляске.
- **Лёвен [реал.]:** старый город, площадь, велосипеды, комната дочери;
  поезд из Амстердама.

---

## 2. Год по уровням

| Уровень | Сезон | Что происходит |
|---|---|---|
| A1 (13 тем) | осень, сентябрь–ноябрь | Знакомство: 7-й этаж, четыре страны семьи. Билеты на **Венский симфонический во Дворце Республики**. Внучка приезжает на осенние каникулы. Концерт и скрипач. Рождается план: летом — Европа вдвоём с внучкой. |
| A2 (6 тем) | зима, декабрь–февраль | Новогодний сюрприз: старший сын прилетает без предупреждения. Паспорт для внучки и маршрут на холодильнике. |
| B1 (15 тем) | весна, март–май | Визовая эпопея (не хватает письма, курьер из Лиссабона). Кухня для родителей невестки на Тенерифе — первый проект по-английски. |
| B2 (10 тем) | лето, июнь–август | Большое путешествие: Лиссабон → Тенерифе → Амстердам (первый день рождения Лео, вся семья за одним столом) → Лёвен. Открытый финал: «Вена?» |
| Speaking / Talk | параллельно | блок 1 «Я и моя жизнь» — осень, блок 2 «Работа» (дизайн) — зима–весна, блок 3 «Собеседование» (визы, граница, студия Carmen) — весна–лето |

**Плотность.** Ученица мира — на A1–A2, и завтра семья смотрит A1.
Поэтому A1 — законченная история с кульминацией (концерт) и крючком на
весь год (план поездки).

---

## 3. Сюжетные арки и события

Сквозные нити: **внучка и большой план** (главная), **дети в четырёх
странах**, **дизайн** (Айгуль → Тенерифе → студия Carmen), **английский
героини** (от «внучка переводит» к «справилась сама»), **музыка** (концерт
→ Вена в финале), тихие мечты (раздел 1).

### A1 · осень. «Два билета»

1. **Концерт Венского симфонического во Дворце Республики** [реал.:
   событие названо хозяином; дату не называем]. Билеты — подарок Айгуль
   за проект кухни [выдум.]. Героиня берёт с собой внучку, которая
   приезжает на осенние каникулы [выдум.]. Накладки: телефон с билетами
   теряется перед выходом (он в сумке с образцами плитки); внучка выдаёт
   бабушке правила этикета («не хлопай между частями!»). Маленькая победа:
   у Дворца потерялся скрипач из Вены — героиня объясняет дорогу
   по-английски, внучка только подсказывает одно слово. Со сцены он им
   машет [выдум.].
2. **Рождение плана** [выдум.]: после концерта внучка спрашивает: «Grandma,
   can I come to Europe with you?» Крючок A1: у внучки нет паспорта, у
   бабушки — английского. Но есть восемь месяцев.

### A2 · зима. «Звонок в дверь»

1. **Новогодний сюрприз** [выдум.]: 31 декабря героиня режет салат и
   говорит по видео с дочерью из Лёвена — звонок в дверь. На пороге
   старший сын из Лиссабона, «прилетел на три дня». Дочь всё знала.
2. **Паспорт и маршрут** [выдум.]: фото на паспорт для внучки — с пятой
   попытки («не улыбайся!» — «я не могу не улыбаться»). На холодильнике —
   карта и маршрут: Lisbon → Tenerife → Amsterdam → Leuven. Крючок:
   «This time in July we'll be flying to Lisbon» — если дадут визы.

### B1 · весна. «Письмо из Лиссабона»

1. **Визовая эпопея** [выдум.]: документы почти готовы, но в визовом
   центре говорят: согласие отца на поездку ребёнка нужно с переводом.
   Старший сын в Лиссабоне делает новое письмо, курьер везёт его через
   полмира, посылка «застряла» (*must be / can't be* — modals deduction),
   приходит за день до записи. «The visas have been issued» — победа.
   Мать внучки не упоминается: документ — «a letter from her dad».
2. **Кухня на Тенерифе** [выдум.]: родители невестки делают ремонт и
   просят героиню спроектировать кухню по видео. Строители говорят только
   по-испански и по-английски — первый проект героини по-английски
   (passive, relative clauses). Мечта «проект за границей» тихо сбывается
   наполовину.
- Фон: сравнения четырёх городов для маршрута (comparatives), детство
  героини и маленькие дети (used to), Hannah и первый Наурыз [реал.
  праздник; выдум. эпизод], театр с Верой (so/such).

### B2 · лето. «Четыре страны, два чемодана»

1. **Большое путешествие** [выдум.; места реал.]: Лиссабон — старший сын,
  трамвай, океан; внучка переводит, а потом бабушка впервые справляется
  без неё. Тенерифе — кухня готова, но плитку привезли не ту (modal
  perfects), подъём к Тейде. Лёвен — дочь показывает свой город, внучка
  решает, что будет учиться «здесь».
2. **Первый день рождения Лео в Амстердаме** [выдум.; возраст из реал.]:
   впервые вся семья за одним столом — мечта №1. Лео делает первый шаг —
   к бабушке (cleft: «It was to Grandma that Leo walked»).
- Студия Carmen на Тенерифе зовёт работать вместе — блок «Собеседование».
- **Открытый финал:** в самолёте домой внучка листает программку того
  осеннего концерта: «Grandma, next summer — Vienna?» Героиня смотрит на
  горы за окном: «Why not?»

---

## 4. Слоты курса по темам

Темы и порядок — как в `index.html` (`data-topic="a1-…"`). Регистр в
скобках. Имена — только токенами (раздел 7). Английский — только из
лексики уровня; если слово выше уровня, его меняют, а не событие.

### A1 · осень — подробно (для партии завтра)

Общая рамка A1: сентябрь — знакомство и билеты; октябрь — подготовка и
приезд внучки; начало ноября (осенние каникулы) — концерт; конец — итоги
и план. Каждый Текст 1 — от лица героини, заканчивается крючком к
следующей теме.

**1. to be** · `a1-tobe` · сентябрь
- **Текст 1.** Знакомство. Имя, Алматы, 7-й этаж, вид на горы. «I am not a
  teacher, I am not a doctor. I am an interior designer — for my friends.»
  Семья по странам: {{son1}} is in Lisbon, he is a student; {{son2}} is in
  Amsterdam, his wife {{dil}} is from St Petersburg; {{dau}} is in Leuven,
  in Belgium; {{gdau}} is ten, she is in Shymkent; {{gson}} is a baby. «My
  family is in four countries. My English is not very good — but I am
  ready.»
- **Грамматика:** am / is / are, отрицания (*I am not*, *it isn't*),
  один-два вопроса (*Are you ready?*).
- **Крючок:** «Ready for what? That is a secret — for now.»
- **Диалог (Текст 3):** {{hero}} / **Hannah** в лифте — новая соседка.
  «Are you new here?» — «Yes, I am. I'm Hannah.» — «Are you from England?»
  — «No, I'm from Ireland.» (informal-polite)
- **Не писать:** возраст героини, профессии детей подробно, *retired*.

**2. have got** · `a1-havegot` · сентябрь
- **Текст 1.** Кто что «имеет». «I have got three children and two
  grandchildren.» {{son1}} has got a lot of books and a small room in
  Lisbon. {{son2}} has got his own company and a baby son. {{dau}} has got
  a bike. {{gdau}} has got a big smile and a lot of questions. «I haven't
  got a car in Europe, I haven't got good English… but I have got a plan.»
- **Грамматика:** have got / has got, haven't / hasn't got, *Have you got…?*
- **Крючок:** «And {{gdau}} hasn't got a passport. Not yet.»
- **Диалог:** {{gdau}} / {{hero}} по видео — домашнее задание по
  английскому «интервью с бабушкой»: «Have you got a pet?» — «No, I
  haven't. I've got a cactus.» — «Has it got a name?» (informal, смешно)

**3. articles** · `a1-articles` · сентябрь
- **Текст 1.** Проект для Айгуль. «Aigul is a friend from school. She has
  an old flat in the centre. The flat is small, but the windows are big. I
  have an idea: a white kitchen and a green sofa. The sofa is from a shop
  near the market.» Работа закончена. «Aigul is happy. And she has a
  present for me — an envelope.»
- **Грамматика:** a / an / the, первое и повторное упоминание, *the
  centre*, *the market*.
- **Крючок:** «In the envelope there are two tickets… for a concert!»
  (раскрывается в теме 7)
- **Диалог:** бариста / {{hero}}: «A cappuccino and an apple pie, please.»
  — «The pie is warm, is that OK?» (polite, без имён, как в мире Karolina)

**4. plurals** · `a1-plurals` · октябрь
- **Текст 1.** Готовит комнату к приезду внучки и заканчивает мелочи у
  Айгуль: shelves, boxes, lamps, two pillows, books, pencils, puzzles,
  apples. Неправильные множественные: children, people, feet («my feet
  are tired after the building market»).
- **Грамматика:** -s / -es / -ies, неправильные формы.
- **Крючок:** «{{gdau}}'s autumn holidays are in two weeks!»
- **Диалог:** {{hero}} / **{{nb}}** на ярмарке выходного дня ({{nb.и}} за рулём,
  в следующий раз — героиня): «We need two kilos of potatoes and three
  boxes of apples.» — «And tomatoes for {{gdau}}?» (informal). Полки и
  коробки для Айгуль — в Тексте 1.

**5. pronouns** · `a1-pronouns` · октябрь
- **Текст 1.** Кабинет героини становится комнатой внучки. «This is my
  study. It is small, but it is mine. Next week it is hers.» Ставит на
  полку фото: {{son1}} and his daughter — «they are far from each other,
  but they talk every day»; {{dau}} — «she sends me photos»; {{gson}} —
  «his smile is my favourite».
- **Грамматика:** I/me/my/mine, she/her/hers, they/them/their, it/its.
- **Крючок:** «The concert is on {{gdau}}'s first Saturday here. She
  doesn't know about it. It is our secret — mine and Aigul's.» (на A1
  *doesn't know* — допустимо как готовая фраза; если нет — «She has no
  idea»)
- **Диалог:** {{hero}} / **Aigul**: «Is this sample yours or mine?» — «It's
  yours. Mine is green.» (neutral)

**6. demonstratives** · `a1-demonstratives` · октябрь–ноябрь
- **Текст 1.** Внучка приехала [героиня привезла её из Шымкента — одна
  фраза, без подробностей]. Первый день — Зелёный базар. «This is the
  Green Bazaar. These apples are from Almaty — they are big and sweet.
  That man has the best dried apricots. Those mountains? That is Kok-Tobe
  — no, that is the Alatau.» Внучка всё фотографирует.
- **Грамматика:** this / that / these / those, *this is*, *those are*.
- **Крючок:** «In the evening I show her the tickets. She screams.»
- **Диалог:** {{hero}} / продавец, тенге: «How much are these apples?» —
  «These? One thousand tenge.» — «And those?» (polite; {{gdau}} может
  вставить одну реплику) [цены — по смыслу, без точности]

**7. there is / there are** · `a1-thereis` · ноябрь
- **Текст 1.** Билеты раскрыты. «There is a concert at the Palace of the
  Republic on Saturday. There is an orchestra from Vienna! There are
  about a hundred musicians. There are two tickets in my phone: row seven,
  seats seven and eight — like my floor!» Внучка: «Is there a dress code?»
- **Грамматика:** there is / there are, *there isn't*, *Is there…?*
- **Крючок:** «There is one problem. There isn't a dress for {{gdau}} in
  her bag.» (решается одной фразой в следующей теме)
- **Диалог:** {{hero}} / кассир Дворца Республики: «Is there a cloakroom?»
  — «Yes, there is.» — «Are there programmes in English?» (formal)

**8. prepositions** · `a1-prepositions` · ноябрь, день концерта
- **Текст 1.** Утро концерта: платье нашлось у {{nb.р}} (у её внучки) — оно
  на стуле *in* the room; туфли *under* the bed; программа *on* the table.
  «My building is near the Palace — ten minutes by car. We are on the
  seventh floor, the lift is next to the stairs.» Выход в 18:00.
- **Грамматика:** in / on / under / next to / near / between / at.
- **Крючок:** «At six we are at the door. And my phone? Where is my phone?
  The tickets are in it!»
- **Диалог:** {{hero}} / {{gdau}}: «Where is my phone?» — «Is it on the
  sofa?» — «No.» — «Under the bag?» — «It's in your bag with the tiles,
  Grandma!» (informal, смешно)

**9. question words** · `a1-questionwords` · по дороге и у Дворца
- **Текст 1.** Внучка задаёт вопросы без остановки — героиня их
  перечисляет: «Who is the man with the stick? Why are the violins so
  small? How long is the concert? When is the break? Where is Vienna?» И
  её вопросы о семье: «What time is it in Lisbon? Why is my dad in
  Lisbon and not here?» Героиня отвечает коротко и честно: «Because he is
  a student. And because he loves you — he calls every day.»
- **Грамматика:** who / what / where / when / why / how / how long / what
  time.
- **Крючок:** у служебного входа стоит человек со скрипкой и растерянно
  смотрит в телефон.
- **Диалог:** {{hero}} / {{son1}} по видео перед концертом: «Where are you?
  What is that noise?» — «I'm on a tram!» — «What time is it there?»
  (informal)
- **Тон:** вопрос «почему папа не здесь» — тёплый, без драмы, одна
  строка.

**10. imperatives** · `a1-imperatives` · у Дворца
- **Текст 1.** Две части. (1) Правила внучки для бабушки: «Grandma, don't
  be late. Turn off your phone. Don't clap between the parts! Sit still.»
  (2) Скрипач спрашивает дорогу к служебному входу — героиня отвечает
  сама: «Go straight. Turn left. Go past the big doors. Don't take the
  stairs — take the lift.» Внучка подсказала только одно слово: *left*.
- **Грамматика:** утвердительный и отрицательный императив, *please*,
  *let's*.
- **Крючок:** «He says: "Thank you! Look for me — second violin!"»
- **Диалог:** **Stefan** / {{hero}}: «Excuse me, where is the artists'
  door?» — «Go straight and turn left.» — «Thank you so much!» (polite)

**11. can** · `a1-can` · в зале, антракт
- **Текст 1.** Что кто умеет. «{{gdau}} can speak English — better than me!
  She can read the programme. I can't, not yet. I can drive in Almaty
  traffic, I can design a kitchen in one day, I can cook for ten
  people.» Про внука: «{{gson}} can smile, but he can't talk.» Про
  скрипача: «Look! He can see us — he can wave with his bow!»
- **Грамматика:** can / can't, *Can you…?*, умения и разрешения.
- **Крючок:** в антракте внучка тихо: «Grandma, can I come to Europe with
  you?»
- **Диалог:** {{hero}} / гардеробщица: «Can I take my coat now?» — «Sorry,
  you can't. You can take it after the concert.» (formal) — или {{gdau}} /
  {{hero}}: тот самый вопрос (informal) — выбирает партия.

**12. some / any** · `a1-someany` · вечер и неделя после
- **Текст 1.** Ночью на кухне: «Is there any soup? We've got some bread
  and some cheese.» Ответ на вопрос внучки: «I haven't got any tickets to
  Europe for you — yet. You haven't got a passport. I haven't got much
  English. But we've got some time.» Сборы внучки домой: some books, some
  Almaty apples, some photos from the concert for her dad.
- **Грамматика:** some / any, *Is there any…?*, *I haven't got any…*.
- **Крючок:** «Have I got any doubts? No. Summer. Europe. Me and {{gdau}}.»
- **Диалог:** {{hero}} / {{son1}} по видео: «Mum, have you got any plans
  for the summer?» — «I've got some plans. Big ones.» — «Any for me?» —
  «All of them start in Lisbon.» (informal)

**13. past of be** · `a1-pastbe` · конец ноября, итоги
- **Текст 1.** «Last week was wonderful. {{gdau}} was here for six days.
  The concert was on Saturday. The orchestra was from Vienna, and our
  violinist was in the second row. We were in row seven. The music was
  beautiful, and {{gdau}} was very quiet — for two hours! I wasn't tired,
  I was happy. Now her room is my study again.»
- **Грамматика:** was / were, wasn't / weren't, *Was it…?*
- **Крючок A1 → A2:** «Yesterday I was at the bookshop. Now there is a new
  book on my table: "English for travellers".» (без бренда)
- **Диалог:** **{{nb}}** / {{hero}}: «Where were you all week?» — «I was at
  home with {{gdau}}. We were at the concert!» — «Was she happy?» — «She
  was the happiest girl in the Palace.» (informal; последнее — упростить
  до «She was very happy», если superlative не по уровню)

**Чек-лист партии A1:** возраста героини нет; мужа нет; *retired* нет;
сдачи квартир нет; университет и стартап без названий; бывшая жена сына
не упоминается; все имена семьи токенами; концерт — Дворец Республики,
оркестр — из Вены (реал.), скрипач Stefan — выдуман.

### A2 · зима

| Тема | Текст 1 · Из жизни | Диалог (Текст 3) | Крючок |
|---|---|---|---|
| past simple | Новый год: «On 31 December I cooked all day. At ten the doorbell rang. I opened the door — and there was {{son1}}!» | {{hero}} / **{{nb}}**: «Did you know?» — «No! {{dau}} knew!» | «He stayed three days. Then he said: "Mum, about the summer…"» |
| past continuous | «I was cutting the salad and talking to {{dau}} on video when the doorbell rang. She was smiling — she knew!» | «Алиби»-сцена → **Bakhyt** / {{hero}}: «What were you doing when the water came through the ceiling?» (neutral, у Айгуль) | — |
| present simple | Обычная зимняя неделя: урок английского с Hannah по вторникам, проекты, звонок Лео по воскресеньям. | {{hero}} / **Hannah**: кто что делает по утрам (informal) | «On Fridays {{gdau}} calls me — in English» |
| present continuous | Фото на паспорт: «{{gdau}} is sitting in the photo booth. She is smiling again. The man is shaking his head.» Лео по видео: «he is laughing, his first tooth is coming». | {{dau}} / {{hero}}: «Are you studying?» — «I'm writing an exam tomorrow!» (informal) | «Fifth photo. She isn't smiling. Her eyes are.» |
| future simple | Маршрут на холодильнике: «We'll fly to Lisbon first. Then we'll go to Tenerife. In Amsterdam we'll see Leo's first birthday.» | **Съёмный слот сестёр:** {{hero}} / {{cous1}} и {{cous2}} по видео: «Will you send the parcel before New Year?» — «I'll send it on Monday. And in spring I'll come for three days — and I'll take {{gdau}} back with me.» — «We'll cook plov!» (informal). Запасной вариант без сестёр: {{hero}} / {{son2}}: «Will you stay with us?» — «Of course we will!» | «If the visas come…» |
| future continuous | «This time in July we'll be walking in Lisbon. {{son1}} will be waiting at the airport.» | {{hero}} / {{gdau}}: «Will you be speaking English all the time?» (informal) | на рамке A2 → B1: письмо из визового центра |

### B1 · весна

| Тема | Текст 1 · Из жизни | Диалог (Текст 3) |
|---|---|---|
| present perfect | «I've booked the appointment. I've collected all the papers. I've never applied for a visa for a child.» | {{hero}} / сотрудница визового центра: «Have you brought the letter?» (formal) |
| past perfect | «By the time I got to the visa centre, I had checked everything three times — but the letter hadn't been translated.» | {{hero}} / {{son1}}: «Had you sent it already?» (informal) |
| perfect continuous | «I've been learning English since September. I've been practising with Hannah every Tuesday.» | **Hannah** / {{hero}}: урок (informal) |
| comparatives | Четыре города маршрута: «Tenerife is warmer than Amsterdam. Lisbon is hillier than Leuven. Almaty has the most beautiful mountains.» | {{dau}} / {{hero}}: где лучше жить студенту (informal) |
| gerund / infinitive | «I enjoy designing kitchens. I decided to learn English properly. I hate asking people to repeat.» | {{hero}} / **Hannah** (informal) |
| modals: obligation | Визы: «A child must have a letter from her parent. You have to bring the original. You don't have to print the tickets.» | {{hero}} / **{{nb}}**: что нельзя в ручную кладь (informal) |
| modals: deduction | Посылка с письмом: «It must be in Almaty already. It can't be lost. It might be at the airport.» | сказка про медведей — бонус, как в мире Karolina |
| passive | Кухня на Тенерифе: «The old cupboards were removed. The new tiles were ordered from Madrid. The plan was sent on Monday.» | {{hero}} / **{{dil}}'s mum** по видео: планёрка (polite) |
| conditionals | «If the letter comes on Friday, we'll get the visas. If I lived in Lisbon, I would walk by the ocean every day.» | {{hero}} / {{son1}} (informal) |
| quantifiers | Чемодан: «There's too little space and too many gifts. I have a few euros and a lot of plans.» | {{hero}} / {{gdau}}: что брать (informal) |
| relative clauses | «{{dil}}'s parents, who live in Tenerife, need a new kitchen. The builders, who speak only Spanish and English, send me photos.» | {{hero}} / {{dil}}: «the man who brought the tiles» (informal) |
| reported speech | «The visa officer said that everything was fine. {{gdau}}'s teacher told me she was the best in English.» | **{{nb}}** / {{hero}}: что сказали в визовом центре (informal) |
| used to | Детство в Алматы и маленькие дети: «{{son1}} used to read under the blanket. {{dau}} used to draw on the walls.» | {{hero}} / {{son2}}: воспоминания (informal) |
| question tags | «You've got the passports, haven't you? The flight isn't at six, is it?» | {{hero}} / **{{nb}}** перед отъездом (informal) |
| so / such | «It was such a good day! The visas were so beautiful — I took a photo of them.» Наурыз с Hannah [реал. праздник]. | {{hero}} / **Hannah**: первый Наурыз (informal) |

### B2 · лето

| Тема | Текст 1 · Из жизни | Диалог (Текст 3) |
|---|---|---|
| third conditional | «If {{gdau}} hadn't asked "Can I come?", I would never have planned this trip.» | {{hero}} / {{son1}} в Лиссабоне (informal) |
| modal perfects | Тенерифе: «The builders must have mixed up the tiles. They should have checked the colour.» | **{{dil}}'s mum** / {{hero}} (polite → informal) |
| causative | «We had the tiles changed in two days. I had the kitchen photographed for my portfolio.» | {{hero}} / **Carmen** (formal) |
| linking words | Лиссабон: «Although {{gdau}} speaks better English, this time I bought the tickets myself. However, she checked them twice.» | {{hero}} / {{gdau}} (informal) |
| wish | «I wish all my children lived in one city. I wish I had started English years ago.» | {{hero}} / {{dau}} в Лёвене (informal) |
| inversion | Амстердам: «Never have I seen so many bikes. Not only did Leo smile at me, he walked to me.» | {{hero}} / {{son2}} (informal) |
| cleft | «It was to Grandma that Leo took his first steps. What I loved most was the table — all of us, together.» | без канона или {{dil}} / {{hero}} |
| participle clauses (3-е лицо) | «Having finished the kitchen in Tenerife, she felt ready for more. Asked about her plans, she smiled.» — о героине и Carmen | {{hero}} / {{son1}} перед встречей с Carmen (informal) |
| future in the past | «I thought I would never travel alone. I was going to take a phrasebook — I didn't need it.» | {{hero}} / {{gdau}}: «You said you'd be scared!» (informal) |
| emphatic do | Лёвен: «I do understand the trains, {{dau}}!» — «You did get on the wrong one, Mum.» | {{hero}} / {{dau}}, лёгкий спор (informal) |

**Финал (B2, рамка последней темы):** самолёт домой, программка
осеннего концерта, «Grandma, next summer — Vienna?» — «Why not?»

**Не тянуть из мира Karolina:** муж и партнёр в любых формулировках;
офис, отчёты, склад; дети-школьники в Алматы.

---

## 5. Speaking и Talk

### Speaking (`SP_SCENES`, 13 сцен) — «ты» = героиня

| Сцена | Здесь | Регистр |
|---|---|---|
| meet | **Hannah** на площадке: имя, этаж, «my children live in Europe» | informal-polite |
| day | видеозвонок {{dau}}: что делала сегодня | informal |
| weekend | **{{nb}}**: ярмарка выходного дня, концерт, звонок Лео | informal |
| hotel | гостиница в Лёвене рядом с дочерью (B2) | formal |
| job | гость на дне рождения Лео: «What do you do?» — «I design interiors» | polite |
| calendar | {{son2}} / {{dil}}: когда прилетать, кто встречает | informal |
| client | **Aigul**: пожелания к кухне | neutral |
| call | звонок поставщику плитки, фамилия по буквам `{{spell}}` | formal |
| review | бюджет кухни на Тенерифе: «we spent ten per cent more» | neutral |
| complaint | не та плитка на Тенерифе: «we ordered white, we got grey» | formal |
| recruiter | визовый центр: цель поездки, ребёнок, письмо отца | formal |
| star | **Carmen**: «Tell me about a project that went wrong» — история с плиткой | formal |
| questions | вопросы к Carmen: удалённо ли, на каком языке, сколько проектов | formal |

### Talk (`TK_DATA`, 12 тем)

| Тема | Здесь |
|---|---|
| TK1 About me | 7-й этаж, семья в четырёх странах, дизайн |
| TK2 My day | день в Алматы или день с внучкой |
| TK3 Weekends and plans | концерт, базар, видеозвонки |
| TK4 Travel and experience | Лиссабон, Тенерифе, Амстердам, Лёвен |
| TK5 My job | дизайн для знакомых; роль «вы — Hannah» |
| TK6 My working week | неделя одного ремонта |
| TK7 Meeting a client | родители невестки как заказчики (по видео) |
| TK8 Numbers and results | метры, сроки, бюджет |
| TK9 Problems and negotiations | не та плитка, сроки строителей |
| TK10 Tell me about yourself | визовый центр / Carmen |
| TK11 STAR stories | истории проектов |
| TK12 Mock interview | разговор с Carmen о совместной работе |

---

## 6. Тексты про мир, сказки, книга

Общие с миром Karolina; меняется только русская рамка в одну строку.

1. **Текст 2, A1** (рамки):
   - to be · Дубай — «Через Дубай многие летят в Европу. {{hero.и}} пока
     не выбрала маршрут.»
   - have got · переезд в Лиссабон — «Здесь учится {{son1.и}}.»
   - articles · энергетика Норвегии — без рамки.
   - plurals · музеи мира — «{{dau.и}} присылает фото из музеев Бельгии.»
   - pronouns · история стартапа — «{{son2.и}} тоже строит свой стартап.»
   - demonstratives · рынок в Марракеше — «А у {{hero.р}} есть свой
     базар — Зелёный.»
   - there is · Сахара — без рамки.
   - prepositions · день в Сингапуре — без рамки.
   - question words · интервью с биологом — «{{gdau.и}} задаёт такие же
     вопросы.»
   - imperatives · инструктаж перед полётом — «Это {{hero.и}} слышит в
     самолёте в Шымкент, когда летит за внучкой.»
   - can · осьминоги — «{{gdau.и}} читала это бабушке вслух.»
   - some/any · сборы в поход — «Такой же список {{hero.и}} пишет для
     лета.»
   - past of be · Венеция — «{{gdau.и}} спрашивает: а в Венецию можно?»
2. **Текст 4 (сказки).** Рамка A1: «{{hero.и}} и {{gdau.и}} читают это по
   очереди: фразу бабушка, фразу внучка.» С A2: «{{hero.и}} читает это
   {{gson.д}} по видео — он пока только слушает.»
3. **Книга «Around the World in 80 Days».** «Эту книгу {{hero.и}} читает
   в самолётах — у неё теперь много перелётов.»

---

## 7. Имена — токены

Механика уже есть (блок «ГЕРОИНЯ: имя — переменная» в `index.html`, мир
Karolina, `world/plan.md` §6). Мир мамы использует тот же синтаксис:
токен без падежа — латиница, русский — с падежом `.и .р .д .в .т .п`.
В брифе хаба героиня называлась `{{H}}`; в коде это **`{{hero}}`**.

### Токены мира мамы

| Кто | Токен (англ.) | Русские формы | Публично (англ. / рус. и–р–д–в–т–п) |
|---|---|---|---|
| героиня | `{{hero}}` | `{{hero.и}}` … `{{hero.п}}` | **нет по умолчанию** (вводит ученица) |
| фамилия | `{{surname}}`, `{{spell}}` | `{{surname.и}}` | нет по умолчанию | [уточнить] |
| старший сын | `{{son1}}` | `{{son1.и}}` … `{{son1.п}}` | Mark / Марк, Марка, Марку, Марка, Марком, Марке |
| второй сын | `{{son2}}` | `{{son2.и}}` … | Anton / Антон, Антона, Антону, Антона, Антоном, Антоне |
| невестка | `{{dil}}` | `{{dil.и}}` … | Polina / Полина, Полины, Полине, Полину, Полиной, Полине |
| дочь | `{{dau}}` | `{{dau.и}}` … | Sonya / Соня, Сони, Соне, Соню, Соней, Соне |
| внучка | `{{gdau}}` | `{{gdau.и}}` … | Amira / Амира, Амиры, Амире, Амиру, Амирой, Амире |
| внук | `{{gson}}` | `{{gson.и}}` … | Leo / Лео (не склоняется: все формы «Лео») |
| соседка | `{{nb}}` | `{{nb.и}}` … | Vera / Вера, Веры, Вере, Веру, Верой, Вере — в семейной ссылке можно «Имя Отчество»; токен стоит на экране мира и во всех текстах тем мира travel (с 08.12); «Vera / Вера» — только публичная подстановка |
| двоюродная сестра 1 (съёмный слот) | `{{cous1}}` | `{{cous1.и}}` … | Lyuba / Люба, Любы, Любе, Любу, Любой, Любе |
| двоюродная сестра 2 (съёмный слот) | `{{cous2}}` | `{{cous2.и}}` … | Nadya / Надя, Нади, Наде, Надю, Надей, Наде |

Настоящие имена семейной версии — вне git, у хозяина.

Почему не `{{son}}` / `{{daughter}}`: они заняты миром Karolina, а
подстановка идёт одним проходом по всей разметке.

### Правила для авторов партий

1. **Имена семьи руками не писать нигде**: тексты, переводы, «Почему так»,
   задания и `data-answer`, `speaker`, `alt`, поля Talk и сцен.
2. **Английский:** `{{son1}}`, притяжательный `{{son1}}'s`.
3. **Русский:** по возможности именительный (`{{dau.и}}`); косвенный —
   только токеном, на глаз не склонять.
4. **Не строить фразы на свойствах имени:** ни рифм, ни уменьшительных, ни шуток про имя, ни «Лео — лев». Имена меняются.
5. **Род постоянный:** героиня и дочь, внучка, невестка — женский; сыновья,
   внук — мужской. Пол в анкете не меняется.
6. **Обращения:** дети — *Mum* / «мама», внуки — *Grandma* / «бабушка».
   По имени героиню зовут Hannah, {{nb}}, Aigul, Carmen.
7. **Кто на «вы» в русских переводах:** визовый центр, аэропорт, кассир,
   гардероб, Stefan, Carmen, поставщики, родители невестки до B2.
8. **Сверка** ищет вне токенов: Mark, Марк, Anton, Антон, Polina, Полин,
   Sonya, Сон[яиеюй], Amira, Амир, Leo, Лео, Lyuba, Люб, Nadya, Над[яиеюй],
   husband, wife (кроме *his wife* о невестке),
   retired, rent, tenant, office, названия университетов. Настоящие
   имена здесь не перечисляем: их проверку хаб ведёт по локальному
   списку вне git.

**Выбор мира при первом запуске [предл. для механики]:** две карточки с
листом героини и строкой «кто она». Имя вводится после выбора мира; в мире
мамы поле пустое (имени по умолчанию нет).

---

## 8. Открытые вопросы

1. **Имя героини по умолчанию** для публичной версии: пустое поле, или
   условное имя?
2. **Семейная версия:** как подставлять настоящие имена, не храня их в
   публичном `index.html` (ссылка с параметрами, вставка JSON один раз,
   отдельная сборка)? Решает хаб.
3. **Невестка:** настоящее имя для семейной версии.
4. **Внучка учит английский в школе?** На этом стоит половина комизма A1.
5. **Месяц рождения внука** — чтобы первый день рождения пришёлся на лето.
6. **Магистратура старшего сына:** когда защита? Если летом — поставить
   её в Лиссабонскую часть B2.
7. **Мечты героини (раздел 1)** выдуманы — хозяин может заменить
   настоящими.
8. **Сёстры: светить или нет** (съёмный слот A2 future simple; настоящие
   имена — для семейной версии).
