// ===== Направления. Цифра после профессии: номер смежного направления (0–8) =====
const DIRECTIONS = [
  { name: 'IT и данные',
    p9: 'IT-колледж или техникум, свои проекты, затем при желании вуз.',
    p11: 'Вуз: программная инженерия, анализ данных или кибербезопасность.',
    list: 'Frontend-разработчик 4,Backend-разработчик 1,Мобильный разработчик 4,Разработчик игр 4,Тестировщик ПО 6,Аналитик данных 5,Дата-сайентист 5,Инженер машинного обучения 1,Специалист по кибербезопасности 6,Системный администратор 1,DevOps-инженер 1,Администратор баз данных 6,Системный аналитик 5,IT-менеджер 5,Архитектор программных систем 1,Биоинформатик 2,ГИС-специалист 7,Преподаватель программирования 3' },
  { name: 'Инженерия и производство',
    p9: 'Технический колледж: электроника, автоматика, мехатроника или стройка.',
    p11: 'Инженерный факультет; сделай упор на математику и физику.',
    list: 'Инженер-конструктор 4,Инженер-робототехник 0,Инженер-электронщик 0,Энергетик 7,Электрик 8,Инженер-строитель 5,Архитектор 4,Автомеханик 8,Авиационный инженер 0,Пилот 8,Машинист поезда 6,Инженер-технолог 5,Мехатроник 0,Сварщик 8,Оператор станков с ЧПУ 0,Нефтегазовый инженер 7,Горный инженер 7,Инженер связи 0,Инженер по охране труда 6,Геодезист 7,Инженер солнечной энергетики 7' },
  { name: 'Медицина и здоровье',
    p9: 'Медицинский колледж или лицей с углублённой биологией и химией.',
    p11: 'Медицинский или биологический вуз; готовь биологию и химию.',
    list: 'Терапевт 3,Хирург 1,Педиатр 3,Стоматолог 4,Медсестра или медбрат 3,Фельдшер 6,Фармацевт 5,Врач-лаборант 0,Генетик 0,Биотехнолог 1,Офтальмолог 1,Кардиолог 0,Психиатр 3,Реабилитолог 8,Эпидемиолог 7,Диетолог 8,Рентгенолог 1,Микробиолог 7' },
  { name: 'Психология и образование',
    p9: 'Педагогический колледж или гуманитарный лицей, затем вуз.',
    p11: 'Факультет психологии, педагогики или языков; попробуй волонтёрство.',
    list: 'Психолог 2,Учитель-предметник 4,Воспитатель 4,Учитель начальных классов 4,Логопед 2,Дефектолог 2,Социальный работник 6,Репетитор 5,HR-специалист 5,Карьерный консультант 5,Методист курсов 0,Бизнес-тренер 5,Переводчик 4,Лингвист 0,Социолог 5' },
  { name: 'Дизайн и медиа',
    p9: 'Колледж дизайна или искусств и сбор портфолио.',
    p11: 'Вуз по дизайну, журналистике или медиа; портфолио начни уже сейчас.',
    list: 'UX/UI-дизайнер 0,Графический дизайнер 5,Дизайнер интерьера 1,Дизайнер одежды 8,Промышленный дизайнер 1,Иллюстратор 3,Аниматор 0,3D-художник 0,Фотограф 8,Видеомонтажёр 0,Режиссёр 3,Видеооператор 1,Журналист 6,Копирайтер 5,Редактор 3,SMM-специалист 5,Продюсер контента 5,Звукорежиссёр 1,Музыкант 3,Актёр 3,Ландшафтный дизайнер 7' },
  { name: 'Экономика и бизнес',
    p9: 'Колледж экономики или торговли, первые учебные бизнес-проекты.',
    p11: 'Вуз по экономике, менеджменту или маркетингу; подтяни математику.',
    list: 'Экономист 0,Бухгалтер 6,Финансовый аналитик 0,Аудитор 6,Банковский специалист 3,Маркетолог 4,Менеджер по продажам 8,Предприниматель 4,Менеджер проектов 3,Продакт-менеджер 0,Логист 1,Специалист по ВЭД 6,Бизнес-аналитик 0,Финансовый консультант 3,Специалист по закупкам 6,PR-менеджер 4,Страховой специалист 6,Риелтор 8' },
  { name: 'Право и безопасность',
    p9: 'Юридический колледж или лицей с правом и историей.',
    p11: 'Юридический вуз или академия; подтяни историю и языки.',
    list: 'Юрист 5,Адвокат 3,Прокурор 3,Судья 3,Нотариус 5,Следователь 0,Криминалист 2,Таможенный инспектор 5,Налоговый инспектор 5,Дипломат 4,Спасатель 2,Пожарный 1,Офицер 8' },
  { name: 'Природа и экология',
    p9: 'Аграрный или лесной колледж с практикой в хозяйстве.',
    p11: 'Аграрный, ветеринарный, геологический или экологический вуз.',
    list: 'Эколог 6,Агроном 1,Ветеринар 2,Зоотехник 5,Биолог-исследователь 2,Лесовод 6,Геолог 1,Гидролог 1,Метеоролог 0,Садовод-флорист 4,Технолог пищевого производства 1,Кинолог 6' },
  { name: 'Сервис, туризм и спорт',
    p9: 'Колледж сервиса, туризма, кулинарии или спорта.',
    p11: 'Вуз по туризму, гостиничному делу или физической культуре.',
    list: 'Повар 4,Кондитер 4,Менеджер отеля 5,Менеджер по туризму 5,Гид-экскурсовод 3,Бортпроводник 2,Ресторатор 5,Бариста 4,Парикмахер-стилист 4,Визажист 4,Косметолог 2,Фитнес-тренер 2,Спортивный тренер 3,Организатор мероприятий 5' }
];
const PROFESSIONS = DIRECTIONS.flatMap((d, main) => d.list.split(',').map(s =>
  ({ name: s.slice(0, -2), main, extra: Number(s.slice(-1)) })));

// ===== Вопросы: в каждом блоке по одному на направление, в том же порядке =====
const BLOCKS = [
  ['Характер и интересы', ['Мне нравится разбираться в программах и гаджетах', 'Мне интересно, как устроены машины и механизмы', 'Мне интересно, как работает тело человека и как лечат болезни', 'Друзья часто приходят ко мне за советом', 'Я люблю придумывать образы, истории или дизайн', 'Мне интересно, как бизнес зарабатывает деньги', 'Мне важно отстаивать справедливость', 'Мне хорошо рядом с животными и растениями', 'Мне нравится принимать гостей, путешествовать или заниматься спортом']],
  ['Склад ума и темп работы', ['Я могу долго искать ошибку, пока всё не заработает', 'Я люблю собирать и чинить вещи руками', 'Я сохраняю спокойствие, когда кому-то срочно нужна помощь', 'Я умею терпеливо объяснять сложное простыми словами', 'Я замечаю детали: цвет, звук, композицию', 'Мне нравится планировать, считать выгоду и организовывать людей', 'Мне комфортно работать по чётким правилам и проверять факты', 'Я хочу работать на свежем воздухе, а не только в офисе', 'Мне нравится подвижный ритм и новые люди каждый день']],
  ['Школьные предметы', ['Мне нравятся информатика и логические задачи', 'Мне интересны физика и черчение', 'Мне интересны биология и химия', 'Мне нравятся уроки, где обсуждают людей и их поступки', 'Мне нравятся рисование, музыка или создание видео', 'Мне нравится применять математику к деньгам и экономике', 'Мне нравятся история и право', 'Мне интересны география и экология', 'Мне нравятся физкультура или иностранные языки']]
];
const SCALE = ['Совсем не про меня', 'Скорее нет', 'Скорее да', 'Точно про меня'];
const QUESTIONS = BLOCKS.flatMap(([topic, list]) => list.map((title, dir) =>
  ({ topic, title, options: SCALE.map((text, value) => ({ text, points: { [dir]: value }, reason: title })) })));

const goal = (text, ids) => ({ text, reason: text, points: Object.fromEntries(ids.map(i => [i, 1])) });
QUESTIONS.push({ topic: 'Цель и ступень', title: 'Где ты сейчас и чего хочешь?', needsGrade: true, options: [
  goal('Быстрее начать зарабатывать', [1, 8]),
  goal('Стать сильным узким специалистом', [0, 2]),
  goal('Помогать людям и защищать их', [3, 6]),
  goal('Создавать что-то своё', [4, 5]),
  goal('Беречь природу и животных', [7])
] });

// ===== Состояние =====
const MARGIN = 1;   // соперник должен обойти лидера больше чем на 1 балл
const DELAY = 220;  // выход вопроса, мс
const MAX = 10;     // 3 утверждения по 3 балла + 1 за цель

let step, scores, answers, grade, leader, order;
let locked = false;
let previous = null; // ответ, к которому вернулись кнопкой «Назад»

function reset() {
  step = 0;
  scores = DIRECTIONS.map(() => 0);
  answers = [];
  grade = null;
  leader = null;
  order = DIRECTIONS.map((_, i) => i);
}

const quizSection = document.querySelector('#quiz');
const stepEl = document.querySelector('.quiz-step');
const progressFill = document.querySelector('.progress-fill');
const ratingList = document.querySelector('.rating-list');
const ratingNote = document.querySelector('.rating-note');

// ===== Тест =====
function renderQuestion() {
  const q = QUESTIONS[step];
  const grades = q.needsGrade ? `<div class="grades">${[9, 11].map(g =>
    `<button type="button" class="quiz-option-btn" data-grade="${g}" aria-pressed="false">После ${g} класса</button>`).join('')}</div>
    <p class="hint">Сначала выбери класс, затем цель.</p>` : '';

  stepEl.innerHTML = `
    <p class="counter">Вопрос ${step + 1} из ${QUESTIONS.length}. ${q.topic}</p>
    <h2 tabindex="-1">${q.title}</h2>
    ${grades}
    <div class="options">${q.options.map((o, i) =>
      `<button type="button" class="quiz-option-btn" data-option="${i}" ${q.needsGrade ? 'disabled' : ''}>${o.text}</button>`).join('')}</div>
    ${step ? '<button type="button" class="btn btn-ghost back" data-back>Назад</button>' : ''}`;

  if (previous) {
    if (q.needsGrade) stepEl.querySelector(`[data-grade="${grade}"]`)?.click();
    const i = q.options.indexOf(previous);
    stepEl.querySelector(`[data-option="${i}"]`)?.classList.add('is-selected');
    previous = null;
  }
}

function topProfessions() {
  const fit = p => scores[p.main] * 2 + scores[p.extra];
  const sorted = [...PROFESSIONS].sort((a, b) => fit(b) - fit(a) || order.indexOf(a.main) - order.indexOf(b.main));
  const picked = [sorted.find(p => p.main === leader)]; // первое место из направления-лидера
  for (const p of sorted) {
    if (picked.length === 5) break;
    // не больше трёх профессий из одного направления
    if (!picked.includes(p) && picked.filter(x => x.main === p.main).length < 3) picked.push(p);
  }
  return picked;
}

function renderResult() {
  const dir = DIRECTIONS[leader];
  const sorted = [...scores].sort((a, b) => b - a);
  const reasons = answers.filter(a => a.points[leader] >= 2).map(a => `«${a.reason}»`);

  stepEl.innerHTML = `
    <div class="result">
      <p>Твоё направление после ${grade} класса</p>
      <h2 tabindex="-1">${dir.name}</h2>
      ${sorted[0] - sorted[3] <= 1 ? '<p><b>Интересы пока почти равные</b>, поэтому считай результат предварительным.</p>' : ''}
      <h3>Топ-5 профессий для тебя</h3>
      <ol class="top5">${topProfessions().map(p =>
        `<li><b>${p.name}</b><span>${DIRECTIONS[p.main].name}</span></li>`).join('')}</ol>
      <p><b>Траектория:</b> ${dir['p' + grade]}</p>
      ${reasons.length ? `<p><b>Почему:</b> ты отмечаешь, что это про тебя: ${reasons.join(', ')}.</p>` : ''}
      <p><b>Присмотрись:</b> «${DIRECTIONS[order[1]].name}» ${scores[order[1]] >= scores[leader] ? 'идёт вплотную' : 'на втором месте'}.</p>
      <p>Это подсказка, а не приговор. Обсуди результат с родителями и учителем.</p>
    </div>
    <button type="button" class="btn" data-restart>Пройти ещё раз</button>`;
}

function render() {
  step < QUESTIONS.length ? renderQuestion() : renderResult();
  progressFill.style.width = `${step / QUESTIONS.length * 100}%`;
}

// ===== Живой рейтинг и каталог =====
function createLists() {
  ratingList.innerHTML = DIRECTIONS.map((d, i) => `
    <li class="rating-item" data-id="${i}" style="--pos:${i}">
      <span class="rank">–</span>
      <span class="name">${d.name}</span>
      <span class="score">0 б.</span>
      <div class="rating-track"><div class="rating-fill"></div></div>
    </li>`).join('');

  document.querySelector('.subtabs').innerHTML = DIRECTIONS.map((d, i) =>
    `<a href="#professions-${i}">${d.name}</a>`).join('');
}

function showDirection(i) {
  const d = DIRECTIONS[i];
  const names = PROFESSIONS.filter(p => p.main === i).map(p => p.name);
  document.querySelector('.panel').innerHTML = `
    <h2>${d.name} (${names.length})</h2>
    <p><b>После 9 класса:</b> ${d.p9}</p>
    <p><b>После 11 класса:</b> ${d.p11}</p>
    <ul>${names.map(n => `<li>${n}</li>`).join('')}</ul>`;
  document.querySelectorAll('.subtabs a').forEach((a, n) =>
    n === i ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
}

// ===== Вкладки: адрес после # решает, что показать =====
let current = null;
function route() {
  const hash = location.hash.slice(1);
  const sub = hash.match(/^professions-([0-8])$/);
  const page = sub ? 'professions' : ['test', 'professions', 'contacts'].includes(hash) ? hash : 'home';
  if (current === 'home' && page !== 'home') document.body.classList.add('seen');
  document.querySelectorAll('.page').forEach(el => el.hidden = el.dataset.page !== page);
  document.querySelectorAll('.nav a').forEach(a =>
    a.hash === '#' + page ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  if (page === 'professions') showDirection(sub ? Number(sub[1]) : 0);
  if (hash === 'how') document.querySelector('#how').scrollIntoView();
  else window.scrollTo({ top: 0, behavior: 'instant' });
  current = page;
}
window.addEventListener('hashchange', route);

function updateRating() {
  const best = Math.max(...scores);
  const top = order.find(id => scores[id] === best);
  if (best === 0) leader = null;
  else if (leader === null || best - scores[leader] > MARGIN) leader = top;

  // Лидер первый, остальные по баллам; при равенстве порядок не меняется
  order.sort((a, b) => (b === leader) - (a === leader) || scores[b] - scores[a]);

  order.forEach((id, pos) => {
    const item = ratingList.querySelector(`[data-id="${id}"]`);
    item.style.setProperty('--pos', pos);
    item.classList.toggle('is-leader', id === leader);
    item.querySelector('.rank').textContent = leader === null ? '–' : pos + 1;
    item.querySelector('.score').textContent = `${scores[id]} б.`;
    item.querySelector('.rating-fill').style.width = `${scores[id] / MAX * 100}%`;
  });

  ratingNote.textContent = leader !== null && best > scores[leader]
    ? `«${DIRECTIONS[top].name}» впереди всего на 1 балл, поэтому «${DIRECTIONS[leader].name}» пока удерживает 1-е место.`
    : 'Отвечай на вопросы и смотри, как меняются баллы.';
}

// ===== Переходы и клики =====
function transition(change) {
  locked = true;
  stepEl.classList.add('is-leaving');
  setTimeout(() => {
    change();
    updateRating();
    render();
    stepEl.classList.replace('is-leaving', 'is-entering');
    void stepEl.offsetWidth; // запускаем анимацию входа
    stepEl.classList.remove('is-entering');
    stepEl.querySelector('h2').focus({ preventScroll: true });
    if (step === QUESTIONS.length && quizSection.getBoundingClientRect().top < 0) {
      quizSection.scrollIntoView({ behavior: 'smooth' });
    }
    locked = false;
  }, DELAY);
}

const addPoints = (answer, sign) =>
  Object.entries(answer.points).forEach(([id, p]) => scores[id] += sign * p);

stepEl.addEventListener('click', event => {
  const button = event.target.closest('button');
  if (!button || (locked && !button.dataset.grade)) return;

  if (button.dataset.grade) {
    grade = Number(button.dataset.grade);
    stepEl.querySelectorAll('[data-grade]').forEach(b => {
      b.classList.toggle('is-selected', b === button);
      b.setAttribute('aria-pressed', b === button);
    });
    stepEl.querySelectorAll('[data-option]').forEach(b => b.disabled = false);
  } else if (button.dataset.option) {
    const answer = QUESTIONS[step].options[button.dataset.option];
    button.classList.add('is-selected');
    transition(() => { answers.push(answer); addPoints(answer, 1); step++; });
  } else if ('back' in button.dataset) {
    transition(() => { previous = answers.pop(); addPoints(previous, -1); step--; });
  } else if ('restart' in button.dataset) {
    transition(reset);
  }
});

document.querySelectorAll('.js-start-quiz').forEach(button =>
  button.addEventListener('click', () => {
    if (step === QUESTIONS.length && !locked) transition(reset);
    location.hash = 'test';
  }));

reset();
createLists();
render();
route();

// Узбекские названия направлений и профессий
if (localStorage.getItem('lang') === '"uz"') {
  const P = [
  'Frontend-dasturchi|Backend-dasturchi|Mobil dasturchi|O‘yin dasturchisi|Dasturiy ta’minot testchisi|Ma’lumotlar tahlilchisi|Ma’lumotshunos (data scientist)|Mashinali o‘qitish muhandisi|Kiberxavfsizlik mutaxassisi|Tizim administratori|DevOps-muhandis|Ma’lumotlar bazasi administratori|Tizim tahlilchisi|IT-menejer|Dasturiy tizimlar arxitektori|Bioinformatik|GIS-mutaxassisi|Dasturlash o‘qituvchisi',
  'Konstruktor muhandis|Robototexnika muhandisi|Elektronika muhandisi|Energetik|Elektrik|Qurilish muhandisi|Arxitektor|Avtomexanik|Aviatsiya muhandisi|Uchuvchi|Poyezd mashinisti|Muhandis-texnolog|Mexatronik|Payvandchi|Dasturli boshqariladigan stanok operatori|Neft-gaz muhandisi|Kon muhandisi|Aloqa muhandisi|Mehnat muhofazasi muhandisi|Geodezist|Quyosh energetikasi muhandisi',
  'Terapevt|Jarroh|Pediatr|Stomatolog|Hamshira|Feldsher|Farmatsevt|Laboratoriya shifokori|Genetik|Biotexnolog|Oftalmolog|Kardiolog|Psixiatr|Reabilitolog|Epidemiolog|Diyetolog|Rentgenolog|Mikrobiolog',
  'Psixolog|Fan o‘qituvchisi|Tarbiyachi|Boshlang‘ich sinf o‘qituvchisi|Logoped|Defektolog|Ijtimoiy xodim|Repetitor|HR-mutaxassis|Karyera maslahatchisi|Kurslar metodisti|Biznes-trener|Tarjimon|Tilshunos|Sotsiolog',
  'UX/UI-dizayner|Grafik dizayner|Interyer dizayneri|Kiyim dizayneri|Sanoat dizayneri|Illyustrator|Animator|3D-rassom|Fotograf|Videomontajchi|Rejissyor|Videooperator|Jurnalist|Kopirayter|Muharrir|SMM-mutaxassis|Kontent prodyuseri|Ovoz rejissyori|Musiqachi|Aktyor|Landshaft dizayneri',
  'Iqtisodchi|Buxgalter|Moliyaviy tahlilchi|Auditor|Bank mutaxassisi|Marketolog|Savdo menejeri|Tadbirkor|Loyiha menejeri|Mahsulot menejeri|Logist|Tashqi iqtisodiy faoliyat mutaxassisi|Biznes-tahlilchi|Moliyaviy maslahatchi|Xaridlar mutaxassisi|PR-menejer|Sug‘urta mutaxassisi|Rieltor',
  'Yurist|Advokat|Prokuror|Sudya|Notarius|Tergovchi|Kriminalist|Bojxona inspektori|Soliq inspektori|Diplomat|Qutqaruvchi|O‘t o‘chiruvchi|Ofitser',
  'Ekolog|Agronom|Veterinar|Zootexnik|Biolog-tadqiqotchi|O‘rmonchi|Geolog|Gidrolog|Meteorolog|Bog‘bon-florist|Oziq-ovqat texnologi|Kinolog',
  'Oshpaz|Qandolatchi|Mehmonxona menejeri|Turizm menejeri|Gid-ekskursovod|Bort kuzatuvchisi|Restorator|Barista|Sartarosh-stilist|Vizajist|Kosmetolog|Fitnes-trener|Sport murabbiyi|Tadbirlar tashkilotchisi'];
  const D = [
  ['IT va ma’lumotlar','IT-kollej yoki texnikum, o‘z loyihalaring, keyin xohlasang OTM.','OTM: dasturiy injiniring, ma’lumotlar tahlili yoki kiberxavfsizlik.'],
  ['Muhandislik va ishlab chiqarish','Texnik kollej: elektronika, avtomatika, mexatronika yoki qurilish.','Muhandislik fakulteti; matematika va fizikaga urg‘u ber.'],
  ['Tibbiyot va salomatlik','Tibbiyot kolleji yoki biologiya va kimyo chuqur o‘qitiladigan litsey.','Tibbiyot yoki biologiya OTMi; biologiya va kimyoga tayyorlan.'],
  ['Psixologiya va ta’lim','Pedagogika kolleji yoki gumanitar litsey, keyin OTM.','Psixologiya, pedagogika yoki tillar fakulteti; volontyorlikni sinab ko‘r.'],
  ['Dizayn va media','Dizayn yoki san’at kolleji va portfolio yig‘ish.','Dizayn, jurnalistika yoki media OTMi; portfolioni hozirdan boshla.'],
  ['Iqtisodiyot va biznes','Iqtisod yoki savdo kolleji, ilk o‘quv biznes loyihalari.','Iqtisod, menejment yoki marketing OTMi; matematikani kuchaytir.'],
  ['Huquq va xavfsizlik','Yuridik kollej yoki huquq va tarixga ixtisoslashgan litsey.','Yuridik OTM yoki akademiya; tarix va tillarni kuchaytir.'],
  ['Tabiat va ekologiya','Qishloq yoki o‘rmon xo‘jaligi kolleji, xo‘jalikda amaliyot.','Agrar, veterinariya, geologiya yoki ekologiya OTMi.'],
  ['Servis, turizm va sport','Servis, turizm, pazandalik yoki sport kolleji.','Turizm, mehmonxona ishi yoki jismoniy tarbiya OTMi.']];
  D.forEach(([name, p9, p11], i) => Object.assign(DIRECTIONS[i], { name, p9, p11 }));
  const names = P.flatMap(x => x.split('|'));
  if (names.length === PROFESSIONS.length) names.forEach((n, i) => PROFESSIONS[i].name = n);
  else console.error('names', names.length);
  createLists(); updateRating(); render(); route();
}

document.querySelector('.hero').insertAdjacentHTML('beforeend', '<p class="note">Тут нет оценок. Отвечай честно!</p><ul class="tree">' +
  DIRECTIONS.map((d, i) => `<li><a href="#professions-${i}">${d.name}</a></li>`).join('') + '</ul>');

// ===== Дополнительные функции =====
const $ = s => document.querySelector(s);
const store = { get: k => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } },
  set: (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} } };
// По направлениям: предметы, учёба в вузе, вузы Ташкента, первые шаги
const INFO = [
 ['математика, информатика, английский','4 года','ТУИТ им. аль-Хоразми; Национальный университет Узбекистана','Пройди вводный урок по Python','Сделай маленький сайт или бота','Найди IT-кружок'],
 ['математика, физика','обычно 4 года','Ташкентский государственный технический университет','Повтори алгебру и механику','Собери простую схему или модель','Найди кружок робототехники'],
 ['биология, химия','от 4 лет, врачи учатся дольше','Ташкентский государственный медицинский университет','Составь график по биологии и химии','Пройди курс первой помощи','Поговори с медиком о его работе'],
 ['родной язык и литература, история, иностранный язык','4 года','Национальный педагогический университет им. Низами; Национальный университет Узбекистана','Объясни тему младшему ученику','Попробуй волонтёрство','Прочитай книгу по психологии'],
 ['литература, иностранный язык, рисунок (творческий экзамен)','4 года','Национальный институт художеств и дизайна им. К. Бехзода','Сделай три работы для портфолио','Освой один редактор','Покажи работы и собери отзывы'],
 ['математика, английский','4 года','Ташкентский государственный экономический университет','Веди учёт своих расходов','Придумай мини-бизнес и посчитай его','Подтяни проценты и графики'],
 ['история, право, иностранный язык','4 года','Ташкентский государственный юридический университет','Прочитай разделы Конституции','Сходи в дебатный клуб','Узнай требования академии или вуза'],
 ['биология, химия, география','4–5 лет','Ташкентский государственный аграрный университет; Национальный университет Узбекистана','Понаблюдай за растениями и веди дневник','Участвуй в экологической акции','Посети хозяйство или ветклинику'],
 ['иностранный язык, история, физкультура','обычно 4 года','Узбекский государственный университет физической культуры и спорта (спорт)','Помоги провести мероприятие','Учи 10 новых слов в день','Запишись в секцию или на мастер-класс']
];
if (localStorage.getItem('lang') === '"uz"') [
 ['matematika, informatika, ingliz tili','4 yil','al-Xorazmiy nomidagi TATU; O‘zbekiston Milliy universiteti','Python bo‘yicha kirish darsini o‘t','Kichik sayt yoki bot yasa','IT to‘garagini top'],
 ['matematika, fizika','odatda 4 yil','Toshkent davlat texnika universiteti','Algebra va mexanikani takrorla','Oddiy sxema yoki model yig‘','Robototexnika to‘garagini top'],
 ['biologiya, kimyo','4 yildan boshlab, shifokorlar uzoqroq o‘qiydi','Toshkent davlat tibbiyot universiteti','Biologiya va kimyo jadvalini tuz','Birinchi yordam kursini o‘t','Tibbiyot xodimi bilan ishi haqida gaplash'],
 ['ona tili va adabiyot, tarix, chet tili','4 yil','Nizomiy nomidagi Milliy pedagogika universiteti; O‘zbekiston Milliy universiteti','Kichik o‘quvchiga mavzu tushuntir','Volontyorlikni sinab ko‘r','Psixologiya bo‘yicha kitob o‘qi'],
 ['adabiyot, chet tili, rasm (ijodiy imtihon)','4 yil','K. Behzod nomidagi Milliy rassomlik va dizayn instituti','Portfolio uchun uchta ish qil','Bitta muharrirni o‘rgan','Ishlaringni ko‘rsatib, fikr yig‘'],
 ['matematika, ingliz tili','4 yil','Toshkent davlat iqtisodiyot universiteti','Xarajatlaringni hisobga ol','Mini-biznes o‘ylab top va hisobla','Foiz va grafiklarni kuchaytir'],
 ['tarix, huquq, chet tili','4 yil','Toshkent davlat yuridik universiteti','Konstitutsiya bo‘limlarini o‘qi','Debat klubiga bor','Akademiya yoki OTM talablarini bil'],
 ['biologiya, kimyo, geografiya','4–5 yil','Toshkent davlat agrar universiteti; O‘zbekiston Milliy universiteti','O‘simliklarni kuzatib, kundalik yurit','Ekologik aksiyada qatnash','Xo‘jalik yoki veterinariya klinikasiga bor'],
 ['chet tili, tarix, jismoniy tarbiya','odatda 4 yil','O‘zbekiston davlat jismoniy tarbiya va sport universiteti (sport)','Tadbir o‘tkazishga yordam ber','Kuniga 10 ta yangi so‘z yodla','Seksiya yoki master-klassga yozil']
].forEach((row, i) => INFO[i] = row);
const list = a => `<ol class="top5">${a.map(x => `<li>${x}</li>`).join('')}</ol>`;
const info = i => { const [sub, years, uni, ...plan] = INFO[i];
  return `<p><b>Готовить предметы:</b> ${sub}</p><p><b>Учёба в вузе:</b> ${years}</p><p><b>Где учиться в Ташкенте:</b> ${uni}</p><p>Проходные баллы, экзамены и названия вузов проверь на <a href="https://uzbmb.uz" target="_blank" rel="noopener">uzbmb.uz</a>.</p><h3>План на месяц</h3>${list(plan)}`; };

// Поиск, карточка, сравнение
const prof = $('[data-page="professions"]');
prof.querySelector('h1').insertAdjacentHTML('afterend', '<input id="search" type="search" placeholder="Поиск профессии, например дизайнер" aria-label="Поиск профессии"><div id="found"></div>');
prof.insertAdjacentHTML('beforeend', '<div id="card"></div><div id="compare"></div>');
const chosen = [];
const chip = p => `<button type="button" class="chip" data-p="${PROFESSIONS.indexOf(p)}">${p.name}</button>`;
function chips() { $('.panel ul') && document.querySelectorAll('.panel li').forEach(li => {
  const p = PROFESSIONS.find(x => x.name === li.textContent); if (p && !li.firstElementChild) li.innerHTML = chip(p); }); }
$('#search').oninput = e => { const q = e.target.value.trim().toLowerCase();
  const r = PROFESSIONS.filter(p => p.name.toLowerCase().includes(q));
  $('#found').innerHTML = q ? (r.map(chip).join('') || 'Ничего не нашлось. Попробуй другое слово.') : ''; };
function card(i) { const p = PROFESSIONS[i];
  $('#card').innerHTML = `<div class="panel"><h2>${p.name}</h2><p>Направление: ${DIRECTIONS[p.main].name}. Смежное: ${DIRECTIONS[p.extra].name}.</p>${info(p.main)}<button type="button" class="btn" data-add="${i}">Добавить к сравнению</button></div>`;
  $('#card').scrollIntoView({ behavior: 'smooth' }); }
function compare() {
  const rows = [['Профессия', p => p.name], ['Направление', p => DIRECTIONS[p.main].name], ['Смежное', p => DIRECTIONS[p.extra].name], ['Предметы', p => INFO[p.main][0]], ['Учёба', p => INFO[p.main][1]], ['Вузы', p => INFO[p.main][2]]];
  $('#compare').innerHTML = chosen.length ? `<h2>Сравнение</h2><div class="scroll"><table>${rows.map(([n, f]) => `<tr><th>${n}</th>${chosen.map(i => `<td>${f(PROFESSIONS[i])}</td>`).join('')}</tr>`).join('')}</table></div><button type="button" class="btn btn-ghost" data-clear>Очистить</button>` : ''; }
prof.addEventListener('click', e => { const d = e.target.dataset;
  if (d.p) card(+d.p);
  if (d.add) { if (!chosen.includes(+d.add)) { chosen.push(+d.add); if (chosen.length > 3) chosen.shift(); } compare(); $('#compare').scrollIntoView({ behavior: 'smooth' }); }
  if ('clear' in d) { chosen.length = 0; compare(); } });
new MutationObserver(chips).observe($('[data-page="professions"] > .panel'), { childList: true });
chips();

// Древо групп и отдельная страница группы
document.querySelectorAll('.subtabs a').forEach((a, i) =>
  a.insertAdjacentHTML('beforeend', `<small>${PROFESSIONS.filter(p => p.main === i).length}</small>`));
// Рисунок дерева: крона, ствол с корнями, по ветке на каждую группу
const spots = [[50, 55], [23, 150], [77, 150], [23, 250], [77, 250], [23, 350], [77, 350], [23, 450], [77, 450]];
const crown = [[50,110,34,105],[27,210,27,115],[73,210,27,115],[30,370,29,125],[70,370,29,125],[50,270,34,170]];
const apples = [[38,105],[64,98],[50,200],[42,300],[60,395],[8,300],[92,300]];
const branches = spots.slice(1).map(([x, y]) =>
  `<path d="M50 ${y + 75} Q${x < 50 ? 47 : 53} ${y + 10} ${x} ${y}" vector-effect="non-scaling-stroke"/>`).join('');
$('.subtabs').insertAdjacentHTML('afterbegin', `<svg viewBox="0 0 100 660" preserveAspectRatio="none" aria-hidden="true">
  <g fill="var(--leaf-soft)">${crown.map(([x, y, rx, ry]) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}"/>`).join('')}</g>
  <path fill="var(--ink)" d="M49.3 55 H50.7 C51 300 52 500 55 600 Q59 635 72 652 Q58 645 53 650 L50 638 L47 650 Q42 645 28 652 Q41 635 45 600 C48 500 49 300 49.3 55Z"/>
  <g fill="none" stroke="var(--ink)" stroke-width="5" stroke-linecap="round">${branches}</g>
  <g fill="var(--red)">${apples.map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="1.3" ry="7"/>`).join('')}</g>
  <path d="M5 654 H95" stroke="var(--red)" stroke-width="3" vector-effect="non-scaling-stroke"/></svg>`);
document.querySelectorAll('.subtabs a').forEach((a, i) => {
  a.style.left = spots[i][0] + '%'; a.style.top = spots[i][1] + 'px'; });

function treeView() {
  const inGroup = /^#professions-[0-8]$/.test(location.hash);
  ['.subtabs', '#search', '#found', '[data-page="professions"] h1'].forEach(q => $(q).hidden = inGroup);
  $('[data-page="professions"] > .panel').hidden = !inGroup;
  $('.to-tree').hidden = !inGroup;
  $('#card').innerHTML = '';
}
window.addEventListener('hashchange', treeView);
treeView();

// Поделиться и план на странице результата
const shareText = () => [`После звонка: ${DIRECTIONS[leader].name}`, ...topProfessions().map((p, i) => `${i + 1}. ${p.name}`)].map(tr);
function savePicture() {
  const c = document.createElement('canvas'), x = c.getContext('2d'); c.width = 1000; c.height = 600;
  x.fillStyle = '#fdfdfb'; x.fillRect(0, 0, 1000, 600); x.fillStyle = '#1c2250';
  shareText().forEach((t, i) => { x.font = `${i ? 34 : 'bold 40'}px system-ui`; x.fillText(t, 60, 100 + i * 75, 880); });
  const a = document.createElement('a'); a.download = 'posle-zvonka.png'; a.href = c.toDataURL(); a.click(); }
function extras() {
  if (step === QUESTIONS.length && !stepEl.querySelector('.extras')) stepEl.insertAdjacentHTML('beforeend',
    `<div class="extras"><p><button type="button" class="btn" data-copy>Скопировать текст</button> <button type="button" class="btn btn-ghost" data-png>Скачать картинку</button></p>${info(leader)}</div>`);
}
stepEl.addEventListener('click', e => { const b = e.target;
  if ('png' in b.dataset) savePicture();
  if ('copy' in b.dataset) navigator.clipboard.writeText(shareText().join('\n'))
    .then(() => b.textContent = tr('Скопировано'), () => prompt(tr('Скопируй текст'), shareText().join('; '))); });

// Узбекский язык: переводятся меню, главная, тест и названия направлений
const lang = store.get('lang') || 'ru';
const UZ = Object.fromEntries(`Тут нет оценок. Отвечай честно!=Bu yerda baho yo‘q. Rostini ayt!|Выбери ветку=Shoxni tanla|← Все группы=← Barcha guruhlar|После звонка=Qo‘ng‘iroqdan so‘ng|Контакты:=Aloqa:|Вопросы и предложения о тесте присылай на почту:=Test bo‘yicha savol va takliflarni pochtaga yubor:|Ничего не нашлось. Попробуй другое слово.=Hech narsa topilmadi. Boshqa so‘z yozib ko‘r.|Добавить к сравнению=Taqqoslashga qo‘shish|Готовить предметы:=Tayyorlanadigan fanlar:|Учёба в вузе:=OTMda o‘qish:|Где учиться в Ташкенте:=Toshkentda qayerda o‘qish mumkin:|Проходные баллы, экзамены и названия вузов проверь на=O‘tish ballari, imtihonlar va OTM nomlarini shu saytdan tekshir:|План на месяц=Bir oylik reja|Сравнение=Taqqoslash|Профессия=Kasb|Направление=Yo‘nalish|Смежное=Turdosh yo‘nalish|Предметы=Fanlar|Учёба=O‘qish|Вузы=OTMlar|Очистить=Tozalash|Интересы пока почти равные=Qiziqishlar hozircha deyarli teng|, поэтому считай результат предварительным.=, shuning uchun natijani dastlabki deb hisobla.|Траектория:=Yo‘l:|Почему:=Nega:|Присмотрись:=E’tibor ber:|Это подсказка, а не приговор. Обсуди результат с родителями и учителем.=Bu maslahat, hukm emas. Natijani ota-onang va o‘qituvching bilan muhokama qil.|Скопируй текст=Matnni nusxala|Главная=Bosh sahifa|Тест=Test|Профессии=Kasblar|Контакты=Aloqa|Пройти тест=Testdan o‘tish|Для учеников 9 и 11 классов=9 va 11-sinf o‘quvchilari uchun|Древо вопросов, которое подскажет, на кого поступать=Kim bo‘lib o‘qishni aytadigan savollar daraxti|После 9 или 11 класса направлений так много, что легко выбрать наугад. Начни с того, что уже знаешь о себе.=9 yoki 11-sinfdan keyin yo‘nalishlar juda ko‘p. O‘zing haqingda bilganlaringdan boshla.|Начать 28 вопросов=28 savolni boshlash|Как это работает=Bu qanday ishlaydi|Ты и твой характер=Sen va xaraktering|28 вопросов о характере, складе ума, темпе, предметах и цели.=Xarakter, fikrlash, sur’at, fanlar va maqsad haqida 28 savol.|Любимые предметы=Sevimli fanlar|Видно, к каким направлениям и профессиям ведут твои школьные интересы.=Qiziqishlaring qaysi yo‘nalish va kasblarga olib borishi ko‘rinadi.|9 или 11 класс=9 yoki 11-sinf|Результат показывает путь именно с твоей ступени: колледж, лицей или вуз.=Natija sening bosqichingdan yo‘lni ko‘rsatadi: kollej, litsey yoki OTM.|Живой рейтинг направлений=Yo‘nalishlarning jonli reytingi|Отвечай на вопросы и смотри, как меняются баллы.=Savollarga javob ber va ballarni kuzat.|Характер и интересы=Xarakter va qiziqishlar|Склад ума и темп работы=Fikrlash va ish sur’ati|Школьные предметы=Maktab fanlari|Цель и ступень=Maqsad va bosqich|Совсем не про меня=Umuman menga xos emas|Скорее нет=Ko‘proq yo‘q|Скорее да=Ko‘proq ha|Точно про меня=Aynan men haqimda|Назад=Orqaga|Где ты сейчас и чего хочешь?=Hozir qayerdasan va nimani xohlaysan?|Сначала выбери класс, затем цель.=Avval sinfni, keyin maqsadni tanla.|После 9 класса=9-sinfdan keyin|После 11 класса=11-sinfdan keyin|Быстрее начать зарабатывать=Tezroq pul topishni boshlash|Стать сильным узким специалистом=Kuchli tor mutaxassis bo‘lish|Помогать людям и защищать их=Odamlarga yordam berish va himoya qilish|Создавать что-то своё=O‘zimnikini yaratish|Беречь природу и животных=Tabiat va hayvonlarni asrash|Топ-5 профессий для тебя=Sen uchun 5 ta kasb|Пройти ещё раз=Qayta o‘tish|Скопировать текст=Matnni nusxalash|Скачать картинку=Rasmni yuklab olish|Скопировано=Nusxalandi|IT и данные=IT va ma’lumotlar|Инженерия и производство=Muhandislik va ishlab chiqarish|Медицина и здоровье=Tibbiyot va salomatlik|Психология и образование=Psixologiya va ta’lim|Дизайн и медиа=Dizayn va media|Экономика и бизнес=Iqtisodiyot va biznes|Право и безопасность=Huquq va xavfsizlik|Природа и экология=Tabiat va ekologiya|Сервис, туризм и спорт=Servis, turizm va sport|Мне нравится разбираться в программах и гаджетах=Dastur va gadjetlarni o‘rganishni yoqtiraman|Мне интересно, как устроены машины и механизмы=Mashina va mexanizmlar tuzilishi qiziq|Мне интересно, как работает тело человека и как лечат болезни=Inson tanasi va davolash qiziq|Друзья часто приходят ко мне за советом=Do‘stlarim mendan tez-tez maslahat so‘raydi|Я люблю придумывать образы, истории или дизайн=Obraz, hikoya yoki dizayn o‘ylab topishni yaxshi ko‘raman|Мне интересно, как бизнес зарабатывает деньги=Biznes qanday pul topishi qiziq|Мне важно отстаивать справедливость=Adolatni himoya qilish men uchun muhim|Мне хорошо рядом с животными и растениями=Hayvon va o‘simliklar orasida o‘zimni yaxshi his qilaman|Мне нравится принимать гостей, путешествовать или заниматься спортом=Mehmon kutish, sayohat yoki sportni yoqtiraman|Я могу долго искать ошибку, пока всё не заработает=Hammasi ishlaguncha xatoni uzoq izlay olaman|Я люблю собирать и чинить вещи руками=Qo‘lda yig‘ish va ta’mirlashni yaxshi ko‘raman|Я сохраняю спокойствие, когда кому-то срочно нужна помощь=Shoshilinch yordam kerak bo‘lsa, xotirjam qolaman|Я умею терпеливо объяснять сложное простыми словами=Murakkabni sabr bilan sodda tushuntiraman|Я замечаю детали: цвет, звук, композицию=Tafsilotlarni sezaman: rang, tovush, kompozitsiya|Мне нравится планировать, считать выгоду и организовывать людей=Rejalash, foydani hisoblash va odamlarni uyushtirishni yoqtiraman|Мне комфортно работать по чётким правилам и проверять факты=Aniq qoidalar bilan ishlash va faktlarni tekshirish qulay|Я хочу работать на свежем воздухе, а не только в офисе=Faqat ofisda emas, ochiq havoda ishlashni xohlayman|Мне нравится подвижный ритм и новые люди каждый день=Tez sur’at va har kuni yangi odamlar yoqadi|Мне нравятся информатика и логические задачи=Informatika va mantiqiy masalalar yoqadi|Мне интересны физика и черчение=Fizika va chizmachilik qiziq|Мне интересны биология и химия=Biologiya va kimyo qiziq|Мне нравятся уроки, где обсуждают людей и их поступки=Odamlar va ularning ishlari muhokama qilinadigan darslar yoqadi|Мне нравятся рисование, музыка или создание видео=Rasm, musiqa yoki video yaratish yoqadi|Мне нравится применять математику к деньгам и экономике=Matematikani pul va iqtisodga qo‘llash yoqadi|Мне нравятся история и право=Tarix va huquq yoqadi|Мне интересны география и экология=Geografiya va ekologiya qiziq|Мне нравятся физкультура или иностранные языки=Jismoniy tarbiya yoki chet tillari yoqadi`.split('|').map(s => s.split('=')));
const q = x => `«${UZ[x] || x}»`;
const RULES = [
  [/^Вопрос (\d+) из (\d+)\. (.+)$/, (m, a, b, c) => `${a}/${b}-savol. ${UZ[c] || c}`],
  [/^После (\d+) класса(:?)$/, '$1-sinfdan keyin$2'],
  [/^Твоё направление после (\d+) класса$/, '$1-sinfdan keyingi yo‘nalishing'],
  [/^Направление: (.+)\. Смежное: (.+)\.$/, 'Yo‘nalish: $1. Turdosh: $2.'],
  [/^(\d+) б\.$/, '$1 ball'],
  [/^«(.+)» впереди всего на 1 балл, поэтому «(.+)» пока удерживает 1-е место\.$/, '«$1» atigi 1 ballga oldinda, shuning uchun «$2» hozircha 1-o‘rinda.'],
  [/^ты отмечаешь, что это про тебя: (.+)\.$/, (m, a) => 'bular senga xos deb belgilading: ' + a.replace(/«([^»]+)»/g, (n, x) => q(x)) + '.'],
  [/^«(.+)» идёт вплотную\.$/, '«$1» juda yaqin kelyapti.'],
  [/^«(.+)» на втором месте\.$/, '«$1» ikkinchi o‘rinda.'],
  [/^(\d+\. |После звонка: )(.+)$/, (m, a, b) => a.replace('После звонка', 'Qo‘ng‘iroqdan so‘ng') + (UZ[b] || b)]
];
const tr = t => { if (lang !== 'uz') return t; const k = t.trim();
  if (UZ[k]) return UZ[k];
  const rule = RULES.find(([re]) => re.test(k));
  return rule ? k.replace(...rule) : k; };
function translate(root) { if (lang !== 'uz') return;
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT); let n;
  while ((n = w.nextNode())) { const t = n.textContent.trim(); if (t && !n.parentElement.closest('script,style')) { const u = tr(t); if (u !== t) n.textContent = n.textContent.replace(t, u); } } }
$('.header').insertAdjacentHTML('beforeend', `<button type="button" id="lang" role="switch" aria-checked="${lang === 'uz'}" aria-label="O‘zbek tili">RU<i></i>UZ</button>`);
$('#lang').onclick = () => { store.set('lang', lang === 'uz' ? 'ru' : 'uz'); location.reload(); };
document.documentElement.lang = lang;

// Сохранение прогресса
const saved = store.get('progress');
if (saved) try {
  grade = saved.g;
  saved.a.forEach(k => { const o = QUESTIONS[step].options[k]; answers.push(o); addPoints(o, 1); step++; updateRating(); });
  render();
} catch { reset(); updateRating(); render(); }
function after() { extras(); translate(stepEl);
  store.set('progress', { g: grade, a: answers.map((o, i) => QUESTIONS[i].options.indexOf(o)) }); }
new MutationObserver(after).observe(stepEl, { childList: true });
after(); translate(document.body);
if (lang === 'uz') {
  new MutationObserver(records => records.forEach(r => translate(r.target))).observe(document.body, { childList: true, subtree: true });
  translate(document.body);
  document.title = 'Qo‘ng‘iroqdan so‘ng: 9 yoki 11-sinfdan keyin kim bo‘lib o‘qish';
  $('#search').placeholder = 'Kasb qidirish, masalan dizayner';
  $('#search').setAttribute('aria-label', 'Kasb qidirish');
}

// Мотивационная фраза в конце каждой страницы: [русский, узбекский]
const MOTTO = {
  home: ['Большое дерево начинается с маленького семени. Твой путь тоже начинается с первого шага.', 'Katta daraxt kichik urug‘dan o‘sadi. Sening yo‘ling ham birinchi qadamdan boshlanadi.'],
  test: ['Здесь нет неправильных ответов. Каждый честный ответ помогает лучше узнать себя.', 'Bu yerda noto‘g‘ri javob yo‘q. Har bir rost javob o‘zingni yaxshiroq bilishga yordam beradi.'],
  professions: ['У дерева много веток. Изучай их смело и ищи свою.', 'Daraxtning shoxlari ko‘p. Ularni dadil o‘rgan va o‘zingnikini top.'],
  contacts: ['Спрашивать не стыдно. С хорошего вопроса часто начинается верное решение.', 'So‘rash uyat emas. To‘g‘ri qaror ko‘pincha yaxshi savoldan boshlanadi.'],
  0: ['Ошибка в коде это не провал, а подсказка. Пробуй снова.', 'Koddagi xato mag‘lubiyat emas, balki ishora. Yana urinib ko‘r.'],
  1: ['Всё большое когда-то было чертежом. Придумывай и строй.', 'Har bir ulkan narsa bir paytlar chizma bo‘lgan. O‘ylab top va qur.'],
  2: ['Знания, которые ты копишь сегодня, однажды помогут спасти чьё-то здоровье.', 'Bugun yig‘gan biliming bir kun kimningdir salomatligini saqlab qoladi.'],
  3: ['Умение слушать и объяснять меняет чужие жизни. Развивай его.', 'Tinglash va tushuntira olish boshqalar hayotini o‘zgartiradi. Uni rivojlantir.'],
  4: ['Первая работа редко идеальна. Сделай её, а потом сделай лучше.', 'Birinchi ish kamdan-kam mukammal chiqadi. Avval qil, keyin yaxshiroq qil.'],
  5: ['Крупное дело начинается с маленькой идеи и умения считать.', 'Katta ish kichik g‘oya va hisob-kitobni bilishdan boshlanadi.'],
  6: ['Справедливость начинается с тех, кому не всё равно.', 'Adolat befarq bo‘lmagan insonlardan boshlanadi.'],
  7: ['Береги то, что растёт. Природе нужны знающие защитники.', 'O‘sayotgan narsani asra. Tabiatga bilimli himoyachilar kerak.'],
  8: ['Улыбка и мастерство открывают многие двери. Тренируй и то и другое.', 'Tabassum va mahorat ko‘p eshiklarni ochadi. Ikkalasini ham mashq qil.']
};
document.querySelector('main').insertAdjacentHTML('beforeend', '<p class="motto"></p>');
function motto() {
  const h = location.hash.slice(1), group = h.match(/^professions-([0-8])$/);
  const key = group ? group[1] : MOTTO[h] ? h : 'home';
  document.querySelector('.motto').textContent = MOTTO[key][lang === 'uz' ? 1 : 0];
}
window.addEventListener('hashchange', motto);
motto();
