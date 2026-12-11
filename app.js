// Har bir matn: "o‘zbek|rus|ingliz"
let lang = 0;
const t = s => s.split('|')[lang];
const $ = s => document.querySelector(s);
const load = k => { try { return localStorage.getItem(k); } catch { return null; } };
const save = (k, v) => { try { localStorage.setItem(k, v); } catch {} };

const UI = {
 title:'Inson tanasi|Тело человека|The human body',
 intro:'Boshdan oyoqgacha anatomiyani o‘rganing.|Изучайте анатомию с головы до ног.|Learn anatomy from head to toe.',
 home:'Bosh sahifa|Главная|Home', anatomy:'Inson anatomiyasi|Анатомия человека|Human anatomy',
 organs:'Ichki organlar|Внутренние органы|Internal organs', muscles:'Mushaklar|Мышцы|Muscles', bones:'Suyaklar|Кости|Bones',
 systems:'Tana tizimlari|Системы организма|Body systems', tests:'Testlar|Тесты|Quiz',
 hint:'Aylantirish uchun torting, kattalashtirish uchun g‘ildirakni aylantiring.|Тяните для поворота, колесо меняет масштаб.|Drag to rotate, scroll the wheel to zoom.',
 note:'Ta’limiy loyiha. Tibbiy tashxis qo‘ymaydi.|Учебный проект. Не ставит диагнозы.|Educational project. Not for medical diagnosis.',
 search:'Qidirish: yurak, biceps, son suyagi|Поиск: сердце, бицепс, бедренная кость|Search: heart, biceps, femur',
 none:'Hech narsa topilmadi|Ничего не найдено|Nothing found', pick:'Modeldan qismni tanlang|Выберите часть на модели|Select a part on the model',
 where:'Joylashuvi|Расположение|Location', job:'Vazifasi|Функция|Function',
 score:'Natija|Результат|Score', next:'Keyingi|Далее|Next', again:'Qayta boshlash|Пройти снова|Try again'
};

// [tur, hudud, shakl(cx,cy,rx,ry), juft, orqada, nom, joylashuv, vazifa]
const D = [
['o',0,[100,28,17,15],0,0,'Miya|Головной мозг|Brain','Kalla bo‘shlig‘ida|В полости черепа|Inside the skull','Fikrlash, xotira va harakatni boshqaradi|Управляет мышлением, памятью и движением|Controls thought, memory and movement'],
['o',2,[80,122,13,27],1,0,'O‘pka|Лёгкие|Lungs','Ko‘krak qafasida|В грудной клетке|In the chest','Kislorod olib, karbonat angidridni chiqaradi|Обеспечивают газообмен|Exchange oxygen and carbon dioxide'],
['o',2,[106,128,11,13],0,0,'Yurak|Сердце|Heart','O‘pkalar orasida, biroz chapda|Между лёгкими, чуть левее|Between the lungs, slightly left','To‘rt kamerasi bilan qonni haydaydi|Четырьмя камерами перекачивает кровь|Pumps blood with its four chambers'],
['o',3,[86,164,20,11],0,0,'Jigar|Печень|Liver','Qorinning o‘ng yuqori qismida|В правой верхней части живота|Upper right abdomen','Moddalar almashinuvi, o‘t ishlab chiqarish, zararsizlantirish|Обмен веществ, желчь, обезвреживание|Metabolism, bile production, detoxification'],
['o',3,[114,170,11,9],0,0,'Oshqozon|Желудок|Stomach','Qorinning chap yuqori qismida|В левой верхней части живота|Upper left abdomen','Ovqatni aralashtirib, oqsil parchalanishini boshlaydi|Перемешивает пищу, начинает расщеплять белки|Mixes food and starts protein digestion'],
['o',3,[86,184,6,10],1,1,'Buyraklar|Почки|Kidneys','Umurtqaning ikki yonida, orqada|По бокам позвоночника, сзади|Beside the spine, at the back','Qonni filtrlab, siydik hosil qiladi|Фильтруют кровь, образуют мочу|Filter blood and make urine'],
['o',3,[100,202,18,15],0,0,'Ichaklar|Кишечник|Intestines','Qorin bo‘shlig‘ida|В брюшной полости|In the abdomen','Ingichka ichak oziqani, yo‘g‘on ichak asosan suvni so‘radi|Тонкая всасывает питательные вещества, толстая в основном воду|Small intestine absorbs nutrients, large mostly water'],
['m',1,[100,88,24,20],0,1,'Trapetsiyasimon mushak|Трапециевидная мышца|Trapezius','Bo‘yin va orqaning yuqorisi; ensa, umurtqa, kurakka birikadi|Шея и верх спины; затылок, позвонки, лопатка|Neck and upper back; skull, vertebrae, scapula','Kurakni ko‘taradi va yaqinlashtiradi|Поднимает и сводит лопатки|Raises and retracts the scapula'],
['m',5,[53,106,10,15],1,0,'Deltoid mushak|Дельтовидная мышца|Deltoid','Yelka ustida; o‘mrov, kurak, yelka suyagi|Плечо; ключица, лопатка, плечевая кость|Shoulder; clavicle, scapula, humerus','Qo‘lni yon tomonga ko‘taradi|Отводит руку в сторону|Lifts the arm sideways'],
['m',2,[82,110,17,11],1,0,'Ko‘krak mushaklari|Грудные мышцы|Pectorals','Ko‘krakning old qismi; o‘mrov, to‘sh, yelka suyagi|Передняя грудь; ключица, грудина, плечо|Front chest; clavicle, sternum, humerus','Qo‘lni tanaga yaqinlashtiradi, itarish|Приведение руки, жим|Brings the arm inward, pushing'],
['m',5,[46,136,7,19],1,0,'Biceps (ikki boshli yelka mushagi)|Бицепс|Biceps brachii','Yelka oldi; kurak va bilak suyagi|Спереди плеча; лопатка и лучевая кость|Front of arm; scapula and radius','Tirsakni bukadi, kaftni yuqoriga buradi|Сгибает локоть, супинирует|Flexes the elbow, supinates'],
['m',5,[46,136,7,20],1,1,'Triceps (uch boshli yelka mushagi)|Трицепс|Triceps brachii','Yelka orqasi; kurak, yelka va tirsak suyagi|Сзади плеча; лопатка, плечевая и локтевая кости|Back of arm; scapula, humerus, ulna','Tirsakni yozadi|Разгибает локоть|Extends the elbow'],
['m',3,[100,180,14,32],0,0,'Qorin mushaklari|Мышцы живота|Abdominals','Qorin devori; qovurg‘a va qov suyagi|Стенка живота; рёбра и лобковая кость|Abdominal wall; ribs and pubis','Gavdani bukadi, organlarni himoya qiladi|Сгибают туловище, защищают органы|Bend the trunk, protect organs'],
['m',4,[86,230,13,16],1,1,'Dumba mushaklari|Ягодичные мышцы|Gluteal muscles','Tos orqasi; chanoq va son suyagi|Сзади таза; тазовая и бедренная кости|Back of pelvis; hip bone and femur','Sonni yozadi va uzoqlashtiradi|Разгибают и отводят бедро|Extend and abduct the hip'],
['m',6,[83,282,11,38],1,0,'To‘rt boshli son mushagi|Четырёхглавая мышца бедра|Quadriceps','Son oldi; chanoq, son, katta boldir suyagi|Спереди бедра; таз, бедро, большеберцовая|Front of thigh; pelvis, femur, tibia','Tizzani yozadi: yurish, sakrash|Разгибает колено: ходьба, прыжки|Extends the knee: walking, jumping'],
['b',0,[100,30,21,23],0,0,'Bosh suyagi|Череп|Skull','Boshda; birinchi bo‘yin umurtqasi bilan birikadi|Голова; соединён с первым шейным позвонком|Head; joins the first neck vertebra','Miyani himoya qiladi|Защищает мозг|Protects the brain'],
['b',2,[82,88,18,3],1,0,'O‘mrov suyagi|Ключица|Clavicle','To‘sh va kurak orasida|Между грудиной и лопаткой|Between sternum and scapula','Yelkani gavdadan uzoqda tutadi|Удерживает плечо на расстоянии от туловища|Holds the shoulder away from the trunk'],
['b',2,[100,118,5,26],0,0,'To‘sh suyagi|Грудина|Sternum','Ko‘krak o‘rtasi; o‘mrov va qovurg‘alar bilan|Середина груди; ключицы и рёбра|Mid chest; clavicles and ribs','Yurak va o‘pkani himoya qiladi|Защищает сердце и лёгкие|Protects heart and lungs'],
['b',3,[100,150,4,76],0,1,'Umurtqa pog‘onasi|Позвоночник|Vertebral column','Orqada; kalla, qovurg‘a va chanoq bilan|Спина; череп, рёбра, таз|Back; skull, ribs, pelvis','Gavdani tutadi, orqa miyani himoya qiladi|Опора, защита спинного мозга|Support, protects the spinal cord'],
['b',5,[46,134,4,32],1,0,'Yelka suyagi|Плечевая кость|Humerus','Yelkada; kurak, bilak va tirsak suyaklari bilan|Плечо; лопатка, лучевая и локтевая|Upper arm; scapula, radius, ulna','Qo‘l harakati uchun richag|Рычаг движений руки|Lever for arm movement'],
['b',4,[100,222,30,13],0,0,'Chanoq suyaklari|Тазовые кости|Hip bones','Tosda; dumg‘aza va son suyagi bilan|Таз; крестец и бедренная кость|Pelvis; sacrum and femur','Og‘irlikni oyoqlarga uzatadi|Передают вес на ноги|Transfer weight to the legs'],
['b',6,[83,282,5,50],1,0,'Son suyagi|Бедренная кость|Femur','Sonda; chanoq, tizza qopqog‘i, katta boldir bilan|Бедро; таз, надколенник, большеберцовая|Thigh; pelvis, patella, tibia','Eng uzun suyak, tana og‘irligini ko‘taradi|Самая длинная кость, несёт вес тела|Longest bone, bears body weight'],
['b',6,[84,376,4,40],1,0,'Katta boldir suyagi|Большеберцовая кость|Tibia','Boldirda; son, kichik boldir, oshiq suyagi bilan|Голень; бедро, малоберцовая, таранная|Shin; femur, fibula, talus','Og‘irlikni oyoq panjasiga uzatadi|Передаёт вес на стопу|Passes weight to the foot']
];

const REGIONS = ['Bosh va yuz|Голова и лицо|Head and face','Bo‘yin|Шея|Neck','Ko‘krak qafasi|Грудная клетка|Chest','Qorin sohasi|Живот|Abdomen','Bel va tos|Поясница и таз|Lower back and pelvis','Qo‘llar|Руки|Arms','Oyoqlar|Ноги|Legs'];

const SYS = [
['Skelet|Скелетная|Skeletal','Suyak va bo‘g‘imlar tayanch beradi, ko‘mik qon hujayralarini yaratadi|Кости и суставы дают опору, костный мозг создаёт клетки крови|Bones and joints support; marrow makes blood cells'],
['Mushak|Мышечная|Muscular','Mushaklar qisqarib harakat va issiqlik hosil qiladi|Сокращаясь, мышцы создают движение и тепло|Muscles contract to create movement and heat'],
['Asab|Нервная|Nervous','Miya, orqa miya va nervlar signal uzatadi|Мозг, спинной мозг и нервы передают сигналы|Brain, spinal cord and nerves carry signals'],
['Qon aylanish|Кровеносная|Circulatory','Yurak va tomirlar kislorod hamda oziqa tashiydi|Сердце и сосуды переносят кислород и питание|Heart and vessels carry oxygen and nutrients'],
['Nafas olish|Дыхательная|Respiratory','Havo traxeya orqali o‘pkaga boradi, alveolalarda gaz almashadi|Воздух идёт по трахее в лёгкие, газообмен в альвеолах|Air passes the trachea to the lungs; gas exchange in alveoli'],
['Ovqat hazm qilish|Пищеварительная|Digestive','Og‘iz, qizilo‘ngach, oshqozon, ichaklar ovqatni parchalab so‘radi|Рот, пищевод, желудок, кишечник переваривают и всасывают|Mouth, oesophagus, stomach, intestines digest and absorb'],
['Siydik ajratish|Мочевыделительная|Urinary','Buyraklar qonni filtrlaydi, siydik pufagida yig‘iladi|Почки фильтруют кровь, моча копится в пузыре|Kidneys filter blood; the bladder stores urine'],
['Endokrin|Эндокринная|Endocrine','Bezlar gormonlar orqali organlarni boshqaradi|Железы регулируют органы гормонами|Glands regulate organs with hormones'],
['Limfa|Лимфатическая|Lymphatic','Ortiqcha to‘qima suyuqligini qonga qaytaradi|Возвращает тканевую жидкость в кровь|Returns tissue fluid to the blood'],
['Immun|Иммунная|Immune','Leykotsitlar va antitelolar infeksiyadan himoya qiladi|Лейкоциты и антитела защищают от инфекций|White cells and antibodies fight infection'],
['Teri qoplami|Покровная|Integumentary','Teri, soch, tirnoq himoya qiladi va haroratni boshqaradi|Кожа, волосы, ногти защищают и регулируют тепло|Skin, hair, nails protect and regulate temperature'],
['Reproduktiv|Репродуктивная|Reproductive','Tuxumdon va bachadon yoki urug‘don nasl qoldirishni ta’minlaydi|Яичники и матка либо яички обеспечивают размножение|Ovaries and uterus, or testes, enable reproduction']
];

// Savol va javoblar; birinchi javob to‘g‘ri (ekranda aralashtiriladi). D dagi vazifalardan ham tuziladi.
const Q = D.map((d, i) => ({q:d[7], a:[d, D[(i+3)%D.length], D[(i+8)%D.length], D[(i+13)%D.length]].map(x => x[5])}));

const BODY = 'M100 6c34 0 28 52 10 62v10c20 6 50 4 57 26l12 100c4 22-14 26-17 4l-26-90-7 62 9 48-8 70-4 60 4 62c10 14-18 18-20 4l-8-126h-4l-8 126c-2 14-30 10-20-4l4-62-4-60-8-70 9-48-7-62-26 90c-3 22-21 18-17-4l12-100c7-22 37-20 57-26V68C72 58 66 6 100 6Z';
const shape = (d, i) => {
  const [x,y,rx,ry] = d[2];
  return (d[3] ? [x, 200-x] : [x]).map(cx => `<ellipse class="part ${d[0]}" data-i="${i}" cx="${cx}" cy="${y}" rx="${rx}" ry="${ry}"><title>${t(d[5])}</title></ellipse>`).join('');
};
const picture = parts => `<svg viewBox="0 0 200 440"><path class="skin" d="${BODY}"/>${parts}</svg>`;
const card = i => `<button class="card" data-open="${i}">${picture(shape(D[i], i))}<h3>${t(D[i][5])}</h3><p>${t(D[i][7])}</p></button>`;
const detail = i => `${picture(shape(D[i], i))}<h2>${t(D[i][5])}</h2><p><b>${t(UI.where)}:</b> ${t(D[i][6])}</p><p><b>${t(UI.job)}:</b> ${t(D[i][7])}</p>`;
const openModal = html => { $('#modalBody').innerHTML = html; if (!$('#modal').open) $('#modal').showModal(); };

/* 3D model: qatlam, burchak va masshtab */
let layer = 'o', angle = 0, zoom = 1, selected = null, dragX = null, moved = false;
const isBack = () => Math.cos(angle * Math.PI / 180) < 0;
let shownBack = false;
function turn() { $('#model').style.transform = `scale(${zoom}) rotateY(${angle}deg)`; if (isBack() !== shownBack) drawModel(); }
function drawModel() {
  shownBack = isBack();
  // Orqa mushaklar faqat orqadan, old tomondagilar faqat olddan ko‘rinadi
  $('#model').innerHTML = picture(D.map((d,i) => d[0] === layer && (layer !== 'm' || !!d[4] === shownBack) ? shape(d,i) : '').join(''));
  $('#model').querySelectorAll(`[data-i="${selected}"]`).forEach(e => e.classList.add('on'));
  $('#info').innerHTML = selected === null ? `<p>${t(UI.pick)}</p>` : detail(selected);
}

/* Qidiruv: apostroflarni hisobga olmaydi, uchala tilda izlaydi */
const clean = s => s.toLowerCase().replace(/['‘’ʻ`]/g, '');
function search() {
  const q = clean($('#search').value.trim());
  const found = D.map((d,i) => clean(d[5]).includes(q) ? card(i) : '').join('');
  $('#results').innerHTML = q ? found || `<p>${t(UI.none)}</p>` : '';
}

/* Test */
let n = 0, score = 0, answered = false, order = [];
function quiz() {
  if (n >= Q.length) {
    $('#quiz').innerHTML = `<h3>${t(UI.score)}: ${Math.round(score/Q.length*100)}% (${score}/${Q.length})</h3><button data-act="again">${t(UI.again)}</button>`;
    return;
  }
  $('#quiz').innerHTML = `<small>${n+1}/${Q.length} | ${t(UI.score)}: <span id="pts">${score}</span></small><h3>${t('Qaysi tuzilma|Какая структура|Which structure')}: «${t(Q[n].q)}»?</h3>` +
    order.map(k => `<button class="answer" data-a="${k}">${t(Q[n].a[k])}</button>`).join('') + `<p><button data-act="next" hidden>${t(UI.next)}</button></p>`;
}
function newQuestion() { answered = false; order = [0,1,2,3].sort(() => Math.random() - .5); quiz(); }
function answer(k) {
  const first = !answered;
  answered = true;
  if (first && k === 0) { score++; }
  $('#pts').textContent = score;
  document.querySelectorAll('[data-a]').forEach(b => {
    b.disabled = true;
    if (b.dataset.a === '0') b.classList.add('good'); else if (+b.dataset.a === k) b.classList.add('bad');
  });
  $('[data-act="next"]').hidden = false;
}

/* Butun sahifani tanlangan tilda chizish */
function render() {
  document.documentElement.lang = ['uz','ru','en'][lang];
  document.querySelectorAll('[data-t]').forEach(e => e.textContent = t(UI[e.dataset.t]));
  $('#nav').innerHTML = ['home','anatomy','organs','muscles','bones','systems','tests'].map(k => `<a href="#${k}">${t(UI[k])}</a>`).join('');
  $('#search').placeholder = t(UI.search);
  document.querySelectorAll('[data-list]').forEach(g => g.innerHTML = D.map((d,i) => d[0] === g.dataset.list ? card(i) : '').join(''));
  $('#regions').innerHTML = REGIONS.map((r,i) => `<button class="card" data-region="${i}"><h3>${i+1}. ${t(r)}</h3></button>`).join('');
  $('#sys').innerHTML = SYS.map(s => `<article class="card"><h3>${t(s[0])}</h3><p>${t(s[1])}</p></article>`).join('');
  $('#layers').innerHTML = [['o','organs'],['m','muscles'],['b','bones']].map(([k,u]) => `<button data-layer="${k}" class="${k===layer?'on':''}">${t(UI[u])}</button>`).join('');
  drawModel(); search(); quiz();
}

/* Hodisalar */
document.addEventListener('click', e => {
  const el = e.target.closest('[data-open],[data-region],[data-layer],[data-act],[data-a],#model .part');
  if (!el) return;
  const x = el.dataset;
  if (x.open) openModal(detail(+x.open));
  else if (x.region) openModal(`<h2>${t(REGIONS[x.region])}</h2>` + (D.some(d => d[1] === +x.region) ? D.map((d,i) => d[1] === +x.region ? card(i) : '').join('') : card(7)));
  else if (x.layer) { layer = x.layer; selected = null; render(); }
  else if (x.a) answer(+x.a);
  else if (x.act === 'next') { n++; newQuestion(); }
  else if (x.act === 'again') { n = score = 0; newQuestion(); }
  else if (x.act === 'turn') { angle += 180; turn(); }
  else if (x.act === 'in' || x.act === 'out') { zoom = Math.min(2.5, Math.max(.6, zoom + (x.act === 'in' ? .2 : -.2))); turn(); }
  else if (el.closest('#model') && !moved) { selected = +x.i; drawModel(); }
});
$('#stage').addEventListener('pointerdown', e => { dragX = e.clientX; moved = false; });
addEventListener('pointermove', e => {
  if (dragX === null || Math.abs(e.clientX - dragX) < 3) return;
  angle += e.clientX - dragX; dragX = e.clientX; moved = true; turn();
});
['pointerup','pointercancel'].forEach(v => addEventListener(v, () => dragX = null));
$('#stage').addEventListener('wheel', e => { e.preventDefault(); zoom = Math.min(2.5, Math.max(.6, zoom - e.deltaY * .001)); turn(); }, {passive:false});
$('#search').addEventListener('input', search);
$('#close').onclick = () => $('#modal').close();
$('#modal').addEventListener('click', e => { if (e.target === $('#modal')) $('#modal').close(); });
$('#lang').onchange = e => { lang = +e.target.value; save('lang', lang); render(); };

function setTheme(light) {
  document.documentElement.classList.toggle('light', light);
  $('#theme').textContent = light ? '🌙' : '☀️';
  save('light', light ? 1 : 0);
}
$('#theme').onclick = () => setTheme(!document.documentElement.classList.contains('light'));

// Orqa fondagi yurak scrollga qarab harakatlanadi
addEventListener('scroll', () => {
  $('#bgHeart').style.transform = `translateY(${Math.sin(scrollY/500)*80}px) rotate(${scrollY/25 % 360}deg)`;
}, {passive:true});

lang = [0,1,2].includes(+load('lang')) ? +load('lang') : 0;
$('#lang').value = lang;
setTheme(load('light') === '1');
newQuestion();
render();

// Scroll Reveal
const seen = new IntersectionObserver(list => list.forEach(x => { if (x.isIntersecting) { x.target.classList.remove('hide'); seen.unobserve(x.target); } }));
document.querySelectorAll('main h2, #quiz, .lab').forEach(e => { e.classList.add('hide'); e.style.transition = '.7s'; seen.observe(e); });
