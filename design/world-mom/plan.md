# Второй мир английского курса: героиня около 57, дети в Европе (K9-mom)

План от 07.12.2026. Образец формы и список слотов —
`design/world/plan.md` (мир Karolina), метод — `../storyline-method.md`.
`index.html` в этой сессии не менялся, коммита нет (коммитит хаб).

В файле: решение «два мира» (раздел 0), канон (1), год (2), сюжетные
арки (3), таблица слотов по темам (4), Speaking и Talk (5), тексты про
мир, сказки, книга (6), имя-переменная (7), вопросы хозяину (8).

**Пометки.** Всё, что задано хозяином в брифе, — без пометки. Всё
придуманное автором плана — **[предл.]**. Где факт может быть неточным —
**[уточнить]**.

**Запреты мира (от хозяина).** Не упоминать сдачу квартир в аренду. Мужа
или партнёра в сюжете нет совсем: не упоминать, не намекать, не
«вспоминать». Реальных брендов, названий театров, университетов,
авиакомпаний, магазинов нет. Названия городов и стран — можно.

---

## 0. Решение хаба: одно приложение, два мира

Грамматика, правила, задания, интерфейс — общие. У каждого мира свои
канон, тексты «Из жизни» (Текст 1), диалоги (Текст 3), сцены Speaking,
Talk (образцы, фразы, диалоги), рамки к Текстам 2 и 4, картинки. Мир
выбирается при первом запуске.

Отсюда правило для этого документа: **мир мамы заполняет те же слоты,
что и мир Karolina, с той же грамматической целью каждого текста.**
Текст 1 темы «have got» здесь тоже набит конструкцией *have got*, текст
темы «passive» — пассивом и так далее. Меняется жизнь, не грамматика.

Что из этого следует для механики (решает хаб, здесь только список):

- текстам и данным нужен признак мира (`data-world` у блоков или отдельные
  наборы данных `SP_SCENES`/`TK_DATA` на мир);
- `CAST` из ROADMAP §5 — на мир: свои имена детей, родни, клиентов;
- задания и «Почему так», которые цитируют фразы Текста 1, сейчас
  написаны под один мир. Либо задания перестают цитировать сюжетные
  тексты, либо у таких заданий тоже два варианта. Аудит первого мира
  (`world/plan.md`, раздел 1) это уже отмечал;
- Текст 2 (мир) и Текст 4 (сказки) — общие, у каждого мира только своя
  русская рамка в одну строку.

---

## 1. Канон

Если текст мира спорит с каноном, правится текст. Канон меняется только
явно, сначала здесь. Поля **(переменная)** — вводит ученица или позже
заменит анкета.

### Героиня

- **Имя (переменная).** Вводится при первом запуске. Временное имя по
  умолчанию — один из двух вариантов [предл.], выбирает хозяин:
  - **Tatiana Orlova** / Татьяна Орлова (спеллинг O-R-L-O-V-A);
  - **Svetlana Belova** / Светлана Белова (спеллинг B-E-L-O-V-A).
  Оба имени склоняются по правилу для -а/-я; фамилии короткие, их удобно
  диктовать по буквам в сцене звонка. Ниже в документе — `{{H}}`.
- **Возраст** — около 57. В тексте A1 to be: «I am fifty-seven»
  [предл.; если число не хочется — «I am in my fifties»]. **(переменная
  для анкеты)**.
- **Город.** Живёт в **Алматы**, родилась там же **[уточнить]**. Квартира
  в Алматы [предл.; уточнить: квартира или дом — важно для текстов
  prepositions и для картинок].
- **Машина.** Ездит сама, много: объекты клиентов, рынки стройматериалов,
  театр, аэропорт. Для картинок — небольшой кроссовер тёмно-вишнёвого
  цвета, без значков и номеров [предл.].
- **Язык.** Родной — русский. Английский учит урывками, уровень скорее
  A1–A2. **Зачем:** аэропорты и пересадки, разговоры с невесткой и
  внуком, которые не говорят по-русски [уточнить: внук говорит
  по-русски хоть немного?]. Это мотор сюжета: каждая тема A1–A2 — шаг к
  тому, чтобы справиться в поездке самой.
- **Характер.** Активная, инициативная, всё организует сама, решения
  принимает быстро. Чувство юмора, особенно к своим ошибкам в
  английском [предл.].
- **Дизайн интерьеров.** Иногда делает для знакомых дизайн-проекты и
  контролирует ремонт: замеры, образцы плитки и ткани, поставщики,
  бригада. Это её «работа» в слотах курса, где у Karolina работа KAM
  (клиент, звонок поставщику, бюджет, жалоба, переговоры).
  [уточнить: делает ли за деньги, есть ли основная работа или она на
  пенсии — от этого зависят тексты «I work as…» в A1 to be и Talk «My
  job»]. По умолчанию план пишет: «I design interiors for friends and
  their friends» — без слова *retired* и без денег.
- **Театр.** Ходит в русский драматический театр в Алматы («a Russian
  drama theatre in Almaty», без названия) с соседкой-подругой Верой.
- **Виза.** Годовая шенгенская мультивиза. Получает в начале A1 (осень),
  продлевать — в конце года (B2, лето → сцена «визовый центр»).
- **Мечта и мягкая нить.** Видеть внука чаще; когда-нибудь, может быть,
  переехать ближе к детям. Нить тихая: сравнения городов (B1), «за и
  против» (B2), открытый финал. Решения в сюжете нет.

### Дети и внук

Русские имена у детей [предл.], голландские — у семьи сына [предл.].
**[уточнить: можно ли настоящие имена детей и внука, или оставляем
вымышленные; курс публичный]**.

| Кто | Что о нём | Где живёт | Регистр с героиней | Где впервые |
|---|---|---|---|---|
| сын **Maxim** (Максим, Max) [предл.] | старший; работает в Амстердаме, гражданин Нидерландов; спокойный, шутит над маминым английским | Амстердам | informal | A1 to be |
| невестка **Sanne** [предл.] | голландка, по-русски не говорит; дружелюбная, пунктуальная, всё планирует в календаре; с ней — только по-английски | Амстердам | informal, но первые разговоры осторожные, вежливые (A1: *Could you…*, *Thank you so much*) | A1 to be (упоминание), A1 question words (диалог) |
| внук **Lucas** [предл.], 4 года [предл.; уточнить возраст] | задаёт вопросы без конца, говорит с бабушкой по-английски (и чуть-чуть по-голландски); любит машины, собаку, сказки на ночь | Амстердам | informal | A1 can |
| собака **Pip** [предл.] | небольшой рыжий терьер, гуляет с внуком; лает на велосипеды | Амстердам | — | A1 have got |
| дочь **Anna** (Аня) [предл.] | учится [уточнить: училась?] в Бельгии; мама помогла поступить — собирала документы, переводила, летала с ней на первый семестр. Самостоятельная, иногда спорит с мамой | Бельгия, город [уточнить: Гент / Лёвен / Брюссель — университет не называем] | informal | A1 to be; B1 past perfect (история поступления) |
| младший сын **Artyom** (Артём, Tyoma) [предл.] | магистратура в Лиссабоне (университет не называем); снимает комнату с соседом, учится и подрабатывает [предл.]; присылает фото океана | Лиссабон | informal | A1 to be; B1 весной — поездка к нему |

**Квартира сына в Амстердаме.** Двухэтажная квартира в малоэтажном доме;
над ней — ещё одна двухэтажная квартира соседей; общий въезд для машин
и велосипедов. В A1 prepositions — «где что» в этой квартире
(*upstairs*, *downstairs*, *next to*, *in the shared entrance*), в
картинках — велосипеды у входа, лестница внутри квартиры.

### Люди вокруг [предл. по именам]

| Кто | Что о нём | Где в курсе | Регистр |
|---|---|---|---|
| **Vera** (Вера) | соседка и подруга, ровесница; театр, рынок, поливает цветы, когда героиня в Европе | A1 past of be, A2 present simple, B1 so/such, question tags; Speaking weekend; Talk TK3 | informal |
| сёстры в Шымкенте: **Lyuba** и **Nadya** (Люба, Надя) | двоюродная и троюродная [уточнить, кто есть кто]; героиня шлёт им подарки (из поездок, к праздникам), видеозвонки на троих | A1 some/any, A2 future simple, B2 causative | informal |
| **Aigul** (Айгуль) | знакомая, первый клиент в сюжете: кухня и гостиная в её квартире в Алматы | A1 articles, imperatives; Speaking client; Talk TK7 | neutral (знакомая, но заказчица) |
| **Bakhyt** (Бахыт) | прораб бригады, надёжный, но вечно «завтра» | A1 imperatives, B1 modals deduction, B2 modal perfects | neutral |
| **Mr Omarov** | менеджер мебельной мастерской / поставщика плитки | Speaking call, complaint; Talk TK9 | formal |
| соседи сверху в Амстердаме **Pieter и Els** | голландская пара за шестьдесят; знакомятся в общем въезде; в B1 просят героиню помочь с интерьером — первый проект на английском | A1 there is (упоминание), B1 passive, relative clauses; Talk TK5–8 | polite → informal к B2 |
| **Inês** | владелица маленькой студии интерьеров в Лиссабоне; знакомится через Артёма; в B2 зовёт поговорить о совместной работе | B2 participle clauses, Speaking star / questions; Talk TK10–12 | formal |
| сотрудница визового центра | продление визы | Speaking recruiter | formal |
| **Kate** | онлайн-преподавательница английского раз в неделю (когда получается) | B1 perfect continuous, gerund | informal |

Эпизодические (без имён): пограничник в Амстердаме, сотрудница
стойки регистрации, бортпроводница, сосед по креслу в самолёте, сотрудник
службы розыска багажа, таксист, ресепшен гостиницы в Бельгии, бариста,
продавец на рынке в Лиссабоне, почта (посылки в Шымкент).

### Регистр, сводно

- **informal** (*Hi*, сокращения, *Can you…*): дети, внук, Вера, сёстры,
  Кейт; невестка — informal, но вежливо (*Could you…*, *Would you
  like…*) в A1–A2, свободнее с B1.
- **neutral**: Айгуль и другие заказчики-знакомые, прораб Бахыт.
- **formal** (*Good morning*, *Could I…*, *I'm afraid…*, *I'd like
  to…*): пограничники, аэропорт, авиакомпания, визовый центр, гостиница,
  поставщики, Inês, соседи сверху до B1.

### Места

**Алматы:** квартира героини [уточнить], подъезд и двор, соседка Вера
этажом ниже [предл.], квартиры клиентов (объекты ремонта), рынок
стройматериалов, театр, почта, аэропорт, горы (вид из окна, поездки на
машине). **Шымкент** — сёстры, за краем карты (посылки, видеозвонки,
одна поездка летом [предл.]). **Амстердам:** квартира сына в два этажа,
общий въезд, каналы, велосипеды, детская площадка, аэропорт с длинными
переходами. **Бельгия:** город дочери [уточнить], её общежитие или
квартира, поезд. **Лиссабон:** холмы, трамвай, океан, комната Артёма,
студия Inês. **Пересадки** — большие европейские аэропорты без названий
(«a big airport in Germany» [предл.]).

---

## 2. Год по уровням

| Уровень | Сезон | Что происходит |
|---|---|---|
| A1 (13 тем) | осень, сентябрь–ноябрь | Знакомство: Алматы, дети в Европе, дизайн для Айгуль, театр с Верой. Получена годовая виза. Сборы и **первая самостоятельная поездка в Амстердам** с пересадкой (ноябрь). Финал A1 — «Last week I was in Amsterdam». |
| A2 (6 тем) | зима, декабрь–февраль | Воспоминания о поездке; Новый год: Аня прилетает домой [предл.]; подарки в Шымкент; видеозвонки с внуком; план — Лиссабон в марте. |
| B1 (15 тем) | весна, март–май | Лиссабон у Артёма; история поступления Ани; Бельгия; потерянный чемодан; соседи сверху просят помочь с интерьером — первый проект на английском, по видео; сравнения городов. |
| B2 (10 тем) | лето, июнь–август | Долгое лето в Амстердаме с внуком; проект соседей готов; Inês зовёт поговорить; продление визы; взгляд назад; открытый финал «maybe one day…». |
| Speaking / Talk | параллельно | блок 1 «Я и моя жизнь» — осень, блок 2 «Работа» (дизайн-проекты) — зима–весна, блок 3 «Собеседование» — весна–лето |

**Плотность.** Ученица мира — на A1–A2, поэтому главные события
(виза → первая поездка → внук → Новый год) уложены в 19 тем A1–A2.
B1–B2 — продолжение арки, ученица дойдёт туда позже.

---

## 3. Сюжетные арки по уровням

Сквозные нити: **внук и семья сына** (главная), **поездки и аэропорты**,
**дизайн-проекты**, **театр с Верой**, **сёстры в Шымкенте**, **Аня и
Артём**, **«может быть, когда-нибудь…»** (тихая, с B1).

**A1 · осень. «Я и мой первый перелёт».** Героиня знакомится с
ученицей (to be): Алматы, трое детей в трёх странах, внук. Делает кухню
для Айгуль: образцы, «этот кафель, те шторы» (demonstratives), команды
бригаде перед отъездом (imperatives). Звонок с невесткой (question
words) — первый настоящий разговор по-английски. Собирает чемодан и
подарки (some/any). Объявлена поездка (there is), описана квартира сына
(prepositions). Внук что умеет (can). Финал A1 (past of be): «Last week
I was in Amsterdam. The airport was huge, but I wasn't lost!»

**A2 · зима. «Я справилась».** Рассказ о поездке: пересадка, паспортный
контроль, первая прогулка с внуком (past simple). Вечер в театре, когда
позвонил внук (past continuous). Её обычная неделя в Алматы (present
simple). Прямо сейчас: видеозвонок, внук рисует, Аня пишет экзамен
(present continuous). Планы: подарки в Шымкент, Новый год с Аней
(future simple). «This time next month I'll be flying to Lisbon» (future
continuous).

**B1 · весна. «Европа становится ближе».**
- Лиссабон: «I've been to Amsterdam three times, but I've never been to
  Lisbon» (present perfect); город глазами сына; сравнения Алматы,
  Амстердама, Лиссабона — тепло, цены, горы против океана (comparatives).
- Аня: как поступала — «By the time the letter came, we had already sent
  all the documents» (past perfect); диалог мамы и дочери о планах.
- Потерянный чемодан на пересадке: «It must be in Lisbon / it can't be
  lost» (modals deduction); правила визы и багажа (modals obligation:
  *must have insurance*, *have to declare*).
- Соседи сверху Pieter и Els просят идею для гостиной: проект по видео,
  на английском (passive: «the old floor was removed», relative
  clauses: «the neighbours who live upstairs»).
- Вера и театр (so/such, question tags). Детство в Алматы, лето у
  родни в Шымкенте (used to). Пересказ слов внука и невестки (reported
  speech). Кейт и английский (perfect continuous: «I've been learning
  English since…»; gerund: «I enjoy learning, but I hate making
  mistakes»).
- Первая мысль о переезде — в conditionals: «If I lived in Lisbon, I would
  see Artyom every week». Без решения.

**B2 · лето. «Моё лето в Европе».**
- Лето в Амстердаме с внуком: сады, велосипеды, сказки на ночь
  (inversion: «Never have I seen so many bikes»; cleft: «It was Lucas who
  taught me to say *please* in Dutch»).
- Проект соседей закончен — она руководит ремонтом из Алматы и на
  месте (causative: «We had the walls painted…»; modal perfects: «The
  workers must have ordered the wrong tiles»).
- Inês в Лиссабоне зовёт обсудить совместные проекты (participle
  clauses, Speaking star и questions). Продление визы (Speaking
  recruiter-слот).
- Взгляд назад: «If I hadn't helped Anna with her application, she
  wouldn't have gone to Belgium» (third conditional); «I wish I had
  started English earlier» (wish); «I thought I would never fly alone»
  (future in the past). Без сожалений о прошлом и без тем брака.
- **Финал [предл.]: открытый.** Героиня летит домой в Алматы; в
  телефоне — фото маленьких квартир в Лиссабоне и Амстердаме, которые
  ей прислали дети «просто посмотреть». В окне — горы Алатау. «Maybe one
  day… But first — my next trip.»

---

## 4. Слоты курса по темам: что здесь в мире мамы

Номера и состав тем — как в `world/plan.md`, раздел 1.3 (44 темы:
A1 13, A2 6, B1 15, B2 10). Колонка «Текст 1» — что рассказывает
героиня от первого лица (грамматика темы та же); «Диалог (Текст 3)» —
кто, где, регистр. Все строки [предл.].

### A1 · осень

| Тема | Текст 1 · Из жизни | Диалог (Текст 3) |
|---|---|---|
| to be | «My name is {{H}}. I am fifty-seven, and I am from Almaty. My children are not here — they are in Europe.» Трое детей, внук, дизайн. | {{H}} / сосед по креслу в самолёте (meet) — informal-polite |
| have got | «I have got three children and one grandson. Max has got a dog, Pip. I haven't got much English yet…» | {{H}} / сотрудница почты: посылка в Шымкент — polite |
| articles | Дизайн: «I am a designer for friends. A friend, Aigul, has a new flat. The flat is old, but the view is beautiful.» | Бариста / {{H}} — без имён, как было |
| plurals | Образцы: tiles, boxes, shelves, curtains; подарки внуку — toys, books. | {{H}} / Вера в строительном магазине: «we need two shelves» — informal |
| pronouns | «We all have our own lives: Max has his job, Anna has her studies, Artyom has his lectures, and Lucas has his own schedule — sleep at one!» | {{H}} / Айгуль: «Is this sample yours or mine?» — neutral |
| demonstratives | Объект Айгуль: «This tile is for the kitchen. Those curtains over there are too dark. These samples are new.» | {{H}} / продавец на рынке, тенге — polite |
| there is | «There is a big trip next month. There are two flights and one transfer. There isn't a direct flight.» | Гость / ресепшен гостиницы → {{H}} и стойка регистрации в аэропорту — formal |
| prepositions | Квартира сына: «The kitchen is downstairs. Lucas's room is upstairs, next to the bathroom. The bikes are in the shared entrance, under the neighbours' flat.» | {{H}} / Макс по видео: «Where is the key?» — informal |
| question words | Вопросы перед поездкой: «Where do I go after passport control? How long is the transfer? What do I say?» | {{H}} / Sanne по видео: «When does your flight land? Who is meeting you?» — informal-polite |
| imperatives | Перед отъездом бригаде и Вере: «Please start with the kitchen. Don't paint the wall without me. Water my plants on Fridays.» | Прохожий / {{H}}: дорога к выходу в аэропорту — polite, без имён |
| can | «Lucas can count to twenty in English. He can't read yet. I can drive, I can speak Russian, and I can speak a little English.» | Сотрудник стойки / {{H}}: «Can I take this bag on board?» — formal |
| some/any | Сборы: «I've got some gifts for Lucas, but I haven't got any space for my shoes! Is there any room for chocolate?» | {{H}} / Артём по телефону: «Do you need any warm socks?» — informal |
| past of be | «Last week I was in Amsterdam. The airport was huge, but I wasn't lost. Lucas was shy for one minute — then he was on my lap.» | Вера / {{H}}: «Where were you all week?» — informal |

### A2 · зима

| Тема | Текст 1 · Из жизни | Диалог (Текст 3) |
|---|---|---|
| past simple | Поездка: «I changed planes in Germany, I found my gate, I showed my passport. Lucas and I fed the ducks.» | {{H}} / Вера: вчерашний спектакль (было кино) — informal |
| past continuous | «Yesterday at 8 pm I was sitting in the theatre when my phone rang. Lucas was calling — he was eating breakfast in his pyjamas.» | «Алиби» → Бахыт / {{H}}: «What were you doing when the pipe broke?» — neutral |
| present simple | Неделя в Алматы: объект по понедельникам, рынок по средам, театр раз в месяц, звонок внуку по воскресеньям. | Две соседки → {{H}} / Вера: кто что делает по утрам — informal |
| present continuous | «Right now I'm talking to Lucas on video. He's drawing a plane. Anna is writing an exam today.» Зима: снег в Алматы, дождь в Амстердаме. | Аня / {{H}} по видео: «Are you eating properly?» — informal |
| future simple | «I'll send the parcel to Lyuba and Nadya on Monday. Anna will come home for New Year. I think I'll cook her favourite cake.» | сёстры Люба / Надя, видеозвонок про Новый год — informal |
| future continuous | «This time next month I'll be flying to Lisbon. Artyom will be waiting for me at the airport.» | {{H}} / Артём: планы встречи — informal |

### B1 · весна

| Тема | Текст 1 · Из жизни | Диалог (Текст 3) |
|---|---|---|
| present perfect | «I've been to Amsterdam three times, but I've never been to Lisbon. I've already bought my ticket.» | {{H}} / Mr Omarov: «Have you delivered the tiles yet?» — formal |
| past perfect | Поступление Ани: «By the time the letter came, we had already sent all the documents twice.» | Аня / {{H}}: вспоминают первый день в Бельгии — informal |
| perfect continuous | «I've been learning English since September. I've been practising with Lucas every Sunday.» | Кейт / {{H}}: урок — informal |
| comparatives | Алматы, Амстердам, Лиссабон: «Lisbon is warmer than Amsterdam, but Almaty has the most beautiful mountains.» | Артём / {{H}}: где жить студенту — informal (тихая нить переезда) |
| gerund / infinitive | «I enjoy designing kitchens. I decided to learn English properly. I hate asking people to repeat.» | Кейт / {{H}} — informal |
| modals: obligation | Виза и багаж: «You must have travel insurance. I have to be at the airport two hours early. You don't have to print the ticket.» | {{H}} / Вера: что нельзя везти в самолёте — informal |
| modals: deduction | Потерянный чемодан: «My suitcase must be in Lisbon. It can't be lost — it might be on the next flight.» | сказка про медведей — бонус, как было |
| passive | Проект соседей сверху: «The old floor was removed. New lights were installed. The sofa is being made now.» | {{H}} / Pieter: планёрка по видео — polite |
| conditionals | «If the flight is on time, I'll see Lucas before bedtime. If I lived in Lisbon, I would walk by the ocean every day.» | Аня / {{H}}: «If you come in May…» — informal |
| quantifiers | Чемодан: «There's too little space and too many gifts. I have a few euros left.» | {{H}} / Аня: сборы в Бельгию — informal |
| relative clauses | «Pieter and Els are the neighbours who live upstairs. This is the café where Artyom works on Saturdays.» | {{H}} / Sanne: «the man who sold us the sofa» — informal |
| reported speech | «Lucas said that I was his best grandma. Sanne told me she had booked a table.» | Вера / {{H}}: что сказал режиссёр после спектакля — informal |
| used to | Детство в Алматы: «I used to walk to school past the poplars. Every summer we would go to Shymkent to our cousins.» | {{H}} / Люба: школьные воспоминания — informal |
| question tags | «You've packed the gifts, haven't you? The flight isn't cancelled, is it?» | {{H}} / Вера перед спектаклем — informal |
| so / such | «It was such a good play that we stayed for coffee after. The actors were so funny.» | {{H}} / Вера: примерка платья к премьере — informal |

### B2 · лето

| Тема | Текст 1 · Из жизни | Диалог (Текст 3) |
|---|---|---|
| third conditional | «If I hadn't helped Anna with her application, she wouldn't have gone to Belgium. If I hadn't started English, I wouldn't have met Pieter and Els.» | {{H}} / Макс: развилки, «if you hadn't moved…» — informal |
| modal perfects | Ремонт без неё: «The workers must have ordered the wrong tiles. Bakhyt should have called me.» | Бахыт / {{H}}: «Who could have taken the keys?» — neutral |
| causative | «I had the neighbours' living room painted, and I'm getting new curtains made. I had a parcel sent to Shymkent.» | сёстры Люба / Надя: готовят юбилей родни — informal |
| linking words | Переезд — за и против: «Although I love Almaty, I miss Lucas. However, my friends and my theatre are here.» | {{H}} / Аня: «стоит ли переезжать» — informal (без решения) |
| wish | «I wish I had started English earlier. I wish Lucas lived closer.» | {{H}} / Вера: «I wish you were here» — informal |
| inversion | «Never have I seen so many bikes. Not only did Lucas show me his park, but he also introduced me to all the ducks.» | {{H}} / Pieter: проект соседей готов — polite → informal |
| cleft | «It was Lucas who taught me to say *dank je*. What surprised me most was how quiet the city is.» | без канона (как было) |
| participle clauses (3-е лицо) | «Having finished her first project in English, she felt ready. Asked about her ideas, she showed her sketches.» — о героине и встрече с Inês | {{H}} / Артём перед встречей с Inês — informal |
| future in the past | «I thought I would never fly alone. I was going to buy a phrasebook, but I decided to learn the language instead.» | без канона или {{H}} / Макс: «you said you'd never…» |
| emphatic do | Спор с Максом: «I do understand the bikes have priority!» — «You did cross on red, Mum.» | {{H}} / Макс — informal, лёгкий спор |

**Что не тянуть в мир мамы из мира Karolina:** муж и партнёр в любых
формулировках (A1 have got, A1 pronouns, A2 future continuous, B2 third
conditional — там у Karolina уже были замены); аренда квартир; офис,
отчёты по пятницам, склад — у героини нет работы в компании.

---

## 5. Speaking и Talk

### Speaking (`SP_SCENES`, 13 сцен) — «ты» = героиня

| Сцена | В мире Karolina | Здесь [предл.] | Регистр |
|---|---|---|---|
| meet | коллега на конференции | сосед по креслу в самолёте: имя, Алматы, «my son lives in Amsterdam», внук | polite-informal |
| day | близкий по телефону | видеозвонок Ане: что делала сегодня (объект, рынок, театр) | informal |
| weekend | подруга | Вера: театр, посылка в Шымкент, звонок внуку | informal |
| hotel | ресепшен | гостиница в Бельгии рядом с Аней | formal |
| job | гость на вечеринке | соседи в Амстердаме на дне рождения Лукаса: «What do you do?» — «I design interiors for friends» | polite |
| calendar | коллега | Sanne: когда прилетать, кто забирает Лукаса из садика | informal-polite |
| client | закупщик сети | Айгуль (или новая заказчица): пожелания к кухне | neutral-formal |
| call | ассистент закупщика, спеллинг фамилии | звонок в мебельную мастерскую, Mr Omarov: заказ, «My surname is {{surname}}, {{spell}}» | formal |
| review | руководитель, квартал −10% | бюджет с заказчицей: «we spent ten per cent more than planned» | neutral |
| complaint | недовольный закупщик, 500/300 коробок | служба розыска багажа: «I had two bags, only one arrived» [альтернатива: плитка, 50/30 коробок] | formal |
| recruiter | HR международной компании | визовый центр: продление годовой визы, цель поездок, к кому | formal |
| star | интервьюер | Inês: «Tell me about a project that went wrong» — история ремонта по STAR | formal |
| questions | вопросы работодателю | вопросы к Inês: сколько проектов, удалённо ли, на каком языке | formal |

### Talk (`TK_DATA`, 12 тем)

| Тема | Здесь [предл.] |
|---|---|
| TK1 About me | Алматы, трое детей в трёх странах, внук, дизайн, театр; образец — «{{H}} рассказывает о себе» |
| TK2 My day | день на объекте или день в Амстердаме с внуком; собака Pip вместо собаки Karolina |
| TK3 Weekends and plans | театр с Верой, посылки, видеозвонки; диалог «Mia / Jack» → {{H}} / Вера |
| TK4 Travel and experience | Амстердам, Бельгия, Лиссабон, пересадки, потерянный чемодан |
| TK5 My job | дизайн для знакомых; роль «вы коллега из Польши» → «вы сосед сверху в Амстердаме» |
| TK6 My working week | неделя одного ремонта: замер, рынок, бригада, поставщик |
| TK7 Meeting a client | первая встреча с Pieter и Els как с заказчиками |
| TK8 Numbers and results | метры, сроки, бюджет, «на 10% дешевле» |
| TK9 Problems and negotiations | не та плитка, задержка дивана; скидка у Mr Omarov |
| TK10 Tell me about yourself | разговор с Inês (или визовый центр) |
| TK11 STAR stories | истории ремонтов |
| TK12 Mock interview | разговор с Inês о совместной работе |

Блок 3 «Собеседование» в этом мире — не найм, а **разговор о
совместных проектах со студией** и **визовый центр**. Если хозяин
против линии со студией — вариант Б в разделе 8.

---

## 6. Тексты про мир, сказки, книга

Общие с миром Karolina; меняется только русская рамка в одну строку.

1. **Текст 2 (мир).** Рамки [предл.]: Лиссабон (A1 have got, «двоюродная
   сестра в Лиссабоне») — «Здесь учится Артём»; инструктаж перед
   полётом (A1 imperatives) — «рейс в Амстердам»; сборы (A1 some/any) —
   «чемодан к внуку»; новогодняя ночь (A2 future continuous) — «Новый
   год с Аней в Алматы»; Дубай (A1 to be) — «пересадка, которую
   героиня так и не выбрала» или без рамки. Научные — без рамки.
2. **Текст 4 (сказки).** Рамка одна на все: «{{H}} читает Лукасу на
   ночь — по видео или в Амстердаме». Внуку 4 — естественно.
3. **Книга «Around the World in 80 Days».** Рамка: «Эту книгу {{H}}
   читает в самолётах — у неё теперь много перелётов». Ложится на мир
   почти буквально.

---

## 7. Имя-переменная

Механика общая для двух миров — ROADMAP §5 (`HERO`, токены `{{H}}`,
`{{H:g}}`…, подстановка при запуске). В мире Karolina в
`world/plan.md` §6 те же токены названы `{{hero}}`; синтаксис выберет
сессия шага 4, здесь `{{H}}` по ROADMAP.

Правила для авторов партий мира мамы:

1. **Английский** — только `{{H}}`, `{{H}}'s`, `{{surname}}`,
   `{{spell}}`. Имена детей и внука — тоже токенами из `CAST` мира
   (`{{son}}`, `{{daughter}}`, `{{son2}}`, `{{grandson}}`,
   `{{dil}}` — невестка), чтобы анкета потом заменила одну запись.
   Вера, Айгуль, Бахыт, соседи, Inês — обычным текстом.
2. **Русский** — по возможности именительный падеж и местоимения;
   косвенные — только токенами `{{H:g}}`, `{{H:d}}`… Не склонять на глаз.
3. **Не строить фразы на свойствах имени** (рифмы, уменьшительные,
   шутки). Уменьшительное «Таня/Света» в репликах родни не использовать:
   имя переменное.
4. **Род постоянный** — женский. **Возраст** в тексте встречается один
   раз (A1 to be) и в Speaking meet — пометить как будущее поле анкеты.
5. **Обращение к героине по имени** — только у тех, кто зовёт её по
   имени: Вера, сёстры, Айгуль, соседи, Inês. Дети и внук зовут её
   **Mum** и **Grandma** [предл.; уточнить, как внук зовёт бабушку —
   *Grandma*, *Baba*, *Oma*?]. Это сокращает число строк с токеном.
6. **Кто на «вы» в русских переводах**: пограничники, аэропорт,
   визовый центр, поставщики, Inês, Pieter и Els (до B2), заказчики.
7. **Сверка** ищет вне токенов: имя по умолчанию, «husband», «wife» (кроме
   невестки — *Max's wife*), «rent», «tenant», «landlord», «office»,
   «manager» в Тексте 1, бренды.

**Выбор мира при первом запуске [предл., для механики]:** два
крупных экрана-карточки с листом героини, строка «кто она» и кнопка; в
подвале — «Сменить мир» (прогресс общий, меняются только тексты).
Имя вводится после выбора мира, по умолчанию — имя героини этого мира.

---

## 8. Вопросы хозяину

1. **Временное имя:** Tatiana Orlova или Svetlana Belova (или своё)?
2. **Работа:** у героини есть основная работа, или дизайн — главное
   занятие? Можно ли писать *retired*? (Меняет A1 to be, Talk TK5.)
3. **Дом в Алматы:** квартира или частный дом? Родилась в Алматы — верно?
4. **Имена детей, невестки, внука, собаки:** вымышленные (как в плане)
   или настоящие? Курс публичный.
5. **Внук:** сколько лет, говорит ли по-русски, как зовёт бабушку?
6. **Дочь:** учится или уже закончила? Город в Бельгии?
7. **Блок «Собеседование»:** вариант А — студия Inês в Лиссабоне
   (совместные проекты, мягкая нить переезда) + визовый центр; вариант
   Б — только визовый центр и паспортный контроль (без «работы»
   за границей). План написан по А.
8. **Сёстры в Шымкенте:** имена и кто двоюродная, кто троюродная;
   ездит ли она к ним (одна поездка летом в B2?).
9. **Возраст в тексте:** «I am fifty-seven» или «in my fifties»?
10. **Обращение интерфейса и целей сцен** («Назови своё имя») в этом
    мире — на «ты», как сейчас, или на «вы»?
11. **Фото:** папки `images/mom/` нет. Пока карточка героини — по
    словесному описанию (`design/illustrations/gemini-cards-mom.md`).
    Пришлёшь фото — опишу внешность и обновлю промпт.
