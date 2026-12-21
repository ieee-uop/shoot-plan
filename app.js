{
const P = window.PLAN, MAP = window.MAP;
const UI = {
 ar: {plan: 'خطة التصوير', cams: 'الكاميرات', tasks: 'مهامي', map: 'اللحظات الكبيرة', reels: 'الريلز', rules: 'القواعد',
  heroT: 'فريقين، كل فريق 3 كاميرات', heroS: 'اختار فريقك وكاميرتك. بتشوف مهمة وحدة، وكل ما تخلص بتطلعلك اللي بعدها.', shotW: 'الشوت اللي بدنا إياه', whyW: 'وين توقف وليش', flex: 'لقيت مكان أحسن؟ روح عليه. المهم الشوت يطلع زي الصورة.', rulesH: 'قبل ما تبلش', home: 'كل الكاميرات',
  in: 'فريق 2 · تحت بالملعب', inS: 'المتسابقين بس: الطاولات والمسرح', up: 'فريق 1 · فوق', upS: 'الطلاب، الرعاة، الفعاليات والتسجيل', fUp: 'فوق', fDown: 'تحت', camW: 'كاميرا',
  camera: 'كاميرا', of: 'من', next: 'خلصت، التالي', last: 'خلصت آخر مهمة', back: 'رجوع', later: 'كل مهامك',
  where: 'وين توقف', big: 'لحظة ما بتتكرر', with: 'مع كاميرا', onStory: 'اكتب على الستوري:', ask: 'السؤال',
  fin: 'خلصت كل مهامك', finS: 'ارفع آخر المقاطع لمسؤول الميديا. يعطيك العافية.', reset: 'ابدأ من جديد',
  reelsT: '4 ريلز من نفس اليوم', reelsS: 'كل ريل مبني من لقطات كاميرات معيّنة. هيك بتعرف ليش مهمتك مهمة.', from: 'بيتصوّر من',
  momT: '3 لحظات ما بتتكرر', momS: 'بنبّهك على الووكي قبلها بـ5 دقائق. كون بمكانك وابدأ قبلها بـ30 ثانية.',
  rulesT: '7 قواعد لكل الكاميرات', approx: 'الأوقات تقريبية لحد ما تنزل الأجندة الرسمية. مكان الباب والتسجيل والقهوة وزاوية المقابلات ونزلة الملعب تقريبي.',
  mapNote: 'إنت داخل من المدرج: المسرح قدّامك، والملعب بالعرض. 60 طاولة مدوّرة، 6 أقسام (A B C D E F)، كل قسم 10 طاولات.', ai: 'الصور توضيحية معمولة بالذكاء الاصطناعي. المكان الحقيقي هو المرجع.',
  tasksN: 'مهام', yourReels: 'لقطاتك بتروح على', help: 'شرح',
  hMap: 'هون بتبلش كل كاميرا الصبح.', hCams: 'اكبس على كاميرتك.',
  hSteps: 'الشرطات = وين وصلت بمهامك.', hTime: 'فوق: الساعة التقريبية. تحت: رقم المهمة.', hBig: 'لحظة ما بتتكرر: كون بمكانك قبلها بشوي.',
  hChips: 'هاي طريقة التصوير. كل أيقونة = شغلة تعملها.', hTip: 'المثلث = نصيحة أو تنبيه مهم.', hWhere: 'النقطة على الخريطة = وين توقف.',
  hNext: 'لما تخلص اكبس هون، وبتطلعلك المهمة اللي بعدها.', hList: 'كل مهامك بالترتيب. اكبس على أي وحدة لتفتحها.',
  hSeg: 'اكبس على الوقت، وبتشوف وين كل كاميرا بهاللحظة.', hReel: 'كل لون = كاميرا. هيك بتعرف لقطتك وين رح تروح.', hRules: 'هاي بتمشي على الكل، طول اليوم.'},
 en: {plan: 'Shoot plan', cams: 'Cameras', tasks: 'My tasks', map: 'Big moments', reels: 'Reels', rules: 'Rules',
  heroT: 'Two teams, 3 cameras each', heroS: 'Pick your team and camera. You see one task, and the next one appears when you finish.', shotW: 'The shot we want', whyW: 'Where to stand and why', flex: 'Found a better spot? Go for it. What matters is the shot looks like the picture.', rulesH: 'Before you start', home: 'All cameras',
  in: 'Team 2 · down on the court', inS: 'Competitors only: tables and stage', up: 'Team 1 · upstairs', upS: 'Students, sponsors, events, registration', fUp: 'Upstairs', fDown: 'Downstairs', camW: 'Camera',
  camera: 'Camera', of: 'of', next: 'Done, next', last: 'Finish the last task', back: 'Back', later: 'All your tasks',
  where: 'Where to stand', big: "Can't be repeated", with: 'With Camera', onStory: 'Write on the story:', ask: 'The question',
  fin: 'All your tasks are done', finS: 'Upload your last clips to the media lead. Thank you.', reset: 'Start again',
  reelsT: '4 reels from one day', reelsS: 'Each reel is cut from certain cameras, so you know why your task matters.', from: 'Filmed by',
  momT: "3 moments that can't be repeated", momS: 'You get a walkie alert 5 minutes before. Be in place and start 30 seconds early.',
  rulesT: '7 rules for every camera', approx: 'Times are approximate until the official agenda is out. The door, registration, coffee, interview corner and court steps are approximate.',
  mapNote: 'You enter from the stands: the stage faces you, the court runs across. 60 round tables in 6 sections, A to F, 10 tables each.', ai: 'Pictures are AI-generated illustrations. The real place is the reference.',
  tasksN: 'tasks', yourReels: 'Your clips go into', help: 'Help',
  hMap: 'Where each camera starts in the morning.', hCams: 'Tap your camera.',
  hSteps: 'The bars show how far you are.', hTime: 'Top: the approximate time. Bottom: the task number.', hBig: "A moment that can't be repeated: be in place a bit early.",
  hChips: 'How to film it. Each icon is one thing to do.', hTip: 'The triangle means a tip or an important warning.', hWhere: 'The dot on the map is where you stand.',
  hNext: 'When you finish, tap here and the next task appears.', hList: 'All your tasks in order. Tap any one to open it.',
  hSeg: 'Tap a time to see where every camera is at that moment.', hReel: 'Each colour is a camera, so you know where your shot goes.', hRules: 'These apply to everyone, all day.'},
};
const I = {
 phone: '<rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/>',
 slow: '<circle cx="12" cy="13" r="8"/><path d="M12 13 9 10M12 2v3"/>',
 walk: '<circle cx="13" cy="4" r="2"/><path d="M10 22l2-6 3 3v3M8 11l3-3 3 3 3 1M12 16l-1-5"/>',
 still: '<rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/>',
 wide: '<path d="M3 8V3h5M21 8V3h-5M3 16v5h5M21 16v5h-5"/>',
 close: '<circle cx="11" cy="11" r="7"/><path d="M21 21l-5-5M11 8v6M8 11h6"/>',
 low: '<path d="M12 20V5M6 11l6-6 6 6"/>',
 hands: '<path d="M7 11V5a1.5 1.5 0 0 1 3 0v5M10 10V4a1.5 1.5 0 0 1 3 0v6M13 10V5a1.5 1.5 0 0 1 3 0v7M16 12V8a1.5 1.5 0 0 1 3 0v6a7 7 0 0 1-7 7h-1a6 6 0 0 1-5-3l-3-5a1.5 1.5 0 0 1 2.5-1.6L7 13"/>',
 noscr: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M3 3l18 18"/>',
 noface: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0M3 3l18 18"/>',
 story: '<circle cx="12" cy="12" r="9" stroke-dasharray="4 3"/><circle cx="12" cy="12" r="4"/>',
 live: '<circle cx="12" cy="12" r="2"/><path d="M8 8a6 6 0 0 0 0 8M16 8a6 6 0 0 1 0 8M5 5a10 10 0 0 0 0 14M19 5a10 10 0 0 1 0 14"/>',
 ask: '<path d="M21 12a8 8 0 0 1-12 7l-5 1 1-4a8 8 0 1 1 16-4z"/>',
 early: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2 2M9 2h6"/>',
 tripod: '<rect x="8" y="2" width="8" height="6" rx="1"/><path d="M12 8v4M12 12 6 22M12 12l6 10M12 12v10"/>',
 x5: '<circle cx="9" cy="8" r="3"/><path d="M3 20a6 6 0 0 1 12 0"/><circle cx="17" cy="9" r="2.5"/><path d="M16 14a5 5 0 0 1 6 5"/>',
 same: '<rect x="3" y="3" width="13" height="13" rx="2"/><rect x="8" y="8" width="13" height="13" rx="2"/>',
 vertical: '<rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/>',
 timer: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2 2M9 2h6"/>',
 screen: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M3 3l18 18"/>',
 hand: '<circle cx="10" cy="8" r="4"/><path d="M2 21a8 8 0 0 1 16 0M16 11l2 2 4-4"/>',
 upload: '<path d="M12 16V4M7 9l5-5 5 5M4 20h16"/>',
 mic: '<rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v4M8 22h8"/>',
 walkie: '<rect x="7" y="7" width="10" height="15" rx="2"/><path d="M10 7V2M10 12h4M10 15h4"/>',
 warn: '<path d="M12 3 22 21H2z"/><path d="M12 10v4M12 17v.5"/>',
};
const svg = k => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[k] || ''}</svg>`;
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const HOME = {1: 'B', 2: 'M', 3: 'D', 4: 'F', 5: 'A', 6: 'E'};
const NUM = {4: 1, 5: 2, 6: 3, 1: 1, 2: 2, 3: 3};
const up = c => c.zone === 'up';
const TEAM = c => up(c) ? 1 : 2;
const tag = c => S.lang === 'ar' ? `فريق ${TEAM(c)}\nكاميرا ${NUM[c.id]}` : `Team ${TEAM(c)}\nCam ${NUM[c.id]}`;
const camName = c => S.lang === 'ar' ? `فريق ${TEAM(c)} · كاميرا ${NUM[c.id]}` : `Team ${TEAM(c)} · Camera ${NUM[c.id]}`;
const camById = id => P.cams.find(c => c.id === +id);

let S = {lang: 'ar', done: {}, cur: {}};
try { Object.assign(S, JSON.parse(localStorage.getItem('sp23') || '{}')); } catch (e) {}
const save = () => { try { localStorage.setItem('sp23', JSON.stringify(S)); } catch (e) {} };
const L = o => o ? (o[S.lang] ?? o.ar) : '';
const U = k => UI[S.lang][k];
const app = document.getElementById('app');

function pins(list) {
 // list: [{spot, color, label, dim}] ; stack pins that share a spot
 const seen = {};
 return list.map(p => {
  const xy = MAP.p[p.spot]; if (!xy) return '';
  const k = seen[p.spot] = (seen[p.spot] || 0) + 1;
  const off = [0, 0.075, -0.075, 0.15, -0.15, 0.225][k - 1];
  const ex = xy[0] + off;
  return `<span class="pin${p.dim ? ' dim' : ''}${xy[1] < 0.25 ? ' down' : ''}${ex > 0.82 ? ' er' : ex < 0.18 ? ' el' : ''}${p.label === '' ? ' nol' : ''}" style="--c:${p.color};left:${(xy[0] + off) * 100}%;top:${xy[1] * 100}%"><b>${esc(p.label)}</b><i></i><u></u></span>`;
 }).join('');
}
const secs = () => Object.entries(MAP.s || {}).map(([k, [x, y]]) => `<span class="sec" style="left:${x * 100}%;top:${y * 100}%">${k}</span>`).join('');
const mapBox = (list, cls = '') => `<div class="map ${cls}"><img src="${MAP.img}" alt="">${secs()}${pins(list)}</div>`;

const showHints = () => S.hints === 'on' || (S.hints !== 'off' && Object.values(S.done).flat().length < 2);
const hint = (k, cls = '') => showHints() ? `<p class="hint ${cls}"><i aria-hidden="true">؟</i><span>${esc(U(k))}</span></p>` : '';

function navRow(items, cur) {
 return `<nav class="wrap" aria-label="Sections">${items.map(([h, t]) => `<button data-go="${h}" ${h === cur ? 'aria-current="true"' : ''}>${esc(t)}</button>`).join('')}</nav>`;
}

function prog(c) { return (S.done[c.id] || []).length; }

function viewHome() {
 const card = c => `<button class="cam" style="--c:${c.color}" data-go="cam-${c.id}">
   <span class="n">${NUM[c.id]}</span><strong>${esc(L(c.name))}</strong><span>${esc(camName(c))}</span>
   <span class="bar"><i style="width:${prog(c) / c.tasks.length * 100}%"></i></span></button>`;
 const group = z => P.cams.filter(c => c.zone === z).map(card).join('');
 return `<section class="hero"><div class="wrap">
   <h1>${esc(U('heroT'))}</h1><p>${esc(U('heroS'))}</p>
   ${mapBox(P.cams.map(c => ({spot: HOME[c.id], color: c.color, label: tag(c)})))}
   ${hint('hMap', 'lt')}<p class="note">${esc(U('mapNote'))}</p></div></section>
  <div class="wrap">${hint('hCams')}
   <h2 class="zone">${esc(U('up'))} <small>${esc(U('upS'))}</small></h2><div class="cams">${group('up')}</div>
   <h2 class="zone">${esc(U('in'))} <small>${esc(U('inS'))}</small></h2><div class="cams">${group('in')}</div>
   <section class="quick"><h2>${esc(U('rulesH'))}</h2><ul>${P.rules.slice(0, 5).map(r => `<li>${svg(r.i)}<span>${esc(L(r))}</span></li>`).join('')}</ul></section>
  </div>`;
}

function taskCard(c, i) {
 const t = c.tasks[i], n = c.tasks.length, mo = t.big && P.moments.find(m => m.id === t.big);
 const pair = t.pair && camById(t.pair);
 return `<article class="task" style="--c:${c.color}">
  <div class="shot"><img src="img/${t.img}.jpg" alt="">
   <span class="time"><bdi dir="ltr">~${esc(t.time)}</bdi></span>${mo ? `<span class="big">${esc(U('big'))}</span>` : ''}
   <span class="idx">${i + 1} ${esc(U('of'))} ${n}</span></div>
  <div class="body">
   <small class="lbl">${esc(U('shotW'))}</small>
   <h3>${esc(L(t.t))}</h3>
   ${t.d ? `<p class="d">${esc(L(t.d))}</p>` : ''}
   ${t.q ? `<p class="q">${esc(L(t.q))}</p>` : ''}
   ${t.on ? `<div class="onw"><small>${esc(U('onStory'))}</small><span class="on" dir="ltr">${esc(t.on)}</span></div>` : ''}
   ${pair ? `<div class="pair" style="--p:${pair.color}"><i>${NUM[pair.id]}</i>${S.lang === 'ar' ? 'مع' : 'With'} ${esc(camName(pair))}</div>` : ''}
   <div class="chips">${['phone', ...t.chips].map(k => `<span>${svg(k)}${esc(k === 'phone' ? (S.lang === 'ar' ? 'عمودي' : 'Vertical') : L(P.chips[k]))}</span>`).join('')}</div>
   ${t.tip ? `<p class="tip">${svg('warn')}<span>${esc(L(t.tip))}</span></p>` : ''}
   <small class="lbl">${esc(U('whyW'))}</small>
   <div class="where">${mapBox([{spot: t.spot, color: c.color, label: ''}])}<div><strong>${esc(L(P.spots[t.spot]))}</strong><span class="why">${esc(S.lang === 'ar' ? P.spots[t.spot].war || '' : P.spots[t.spot].wen || '')}</span></div></div>
   <p class="flex">${esc(U('flex'))}</p>
  </div>
  <div class="act">${i > 0 ? `<button class="back" data-prev>${esc(U('back'))}</button>` : ''}<button class="next" data-next>${esc(i === n - 1 ? U('last') : U('next'))}</button></div>
 </article>`;
}

function viewCam(c, tab) {
 const n = c.tasks.length, done = S.done[c.id] || [], cur = Math.min(S.cur[c.id] ?? 0, n);
 const head = `<section class="ch" style="--c:${c.color}"><div class="wrap">
   <div class="row"><span class="n">${NUM[c.id]}</span><div><small class="team">${esc(U(up(c) ? 'up' : 'in'))}</small><h1>${esc(camName(c))} · ${esc(L(c.name))}</h1></div></div>
   <p>${esc(L(c.role))}</p>
   <div class="steps" aria-hidden="true">${c.tasks.map((_, k) => `<i class="${done.includes(k) ? 'done' : ''} ${k === cur ? 'now' : ''}"></i>`).join('')}</div>
  </div></section>`;
 const nav = navRow([[`cam-${c.id}`, U('tasks')], ['moments', U('map')], ['reels', U('reels')], ['rules', U('rules')]], `cam-${c.id}`);
 const main = cur >= n
  ? `<div class="fin"><h3>${esc(U('fin'))}</h3><p>${esc(U('finS'))}</p><button class="back" data-reset style="padding:0 18px">${esc(U('reset'))}</button></div>`
  : taskCard(c, cur);
 const reels = c.reel.length ? `<p class="note">${esc(U('yourReels'))}: ${c.reel.map(r => esc(L(P.reels[r - 1].t))).join(' · ')}</p>` : '';
 const list = `<section class="later"><h2>${esc(U('later'))}</h2><ol>${c.tasks.map((t, k) => `<li class="${done.includes(k) ? 'done' : ''}"><button data-jump="${k}" style="--c:${c.color}"><span class="t"><bdi dir="ltr">~${esc(t.time)}</bdi></span><span>${esc(L(t.t))}</span><span class="ok">${done.includes(k) ? '✓' : (t.big ? `<em class="mini">${esc(U('big'))}</em>` : '')}</span></button></li>`).join('')}</ol></section>`;
 return head + `<div class="wrap">${main}${list}<footer>${esc(U('approx'))}<br>${esc(U('ai'))}</footer></div>`;
}

function viewReels(back) {
 return `${back}<div class="wrap"><h2>${esc(U('reelsT'))}</h2><p class="note" style="margin-bottom:12px">${esc(U('reelsS'))}</p>${hint('hReel')}
  ${P.reels.map(r => `<article class="reel"><img src="img/${r.img}.jpg" alt=""><div>
   <h3>${esc(L(r.t))}</h3><p>${esc(L(r.d))}</p>
   <div class="beats">${r.beats.map(b => `<span style="--c:${camById(b.c).color}">${esc(L(b))}</span>`).join('')}</div>
   <p class="from">${esc(U('from'))} ${r.cams.map(id => `<i style="background:${camById(id).color}">${tag(camById(id))}</i>`).join('')}</p>
  </div></article>`).join('')}<footer>${esc(U('ai'))}</footer></div>`;
}

let mom = 'm1';
function viewMoments(back) {
 const m = P.moments.find(x => x.id === mom);
 const rows = P.cams.filter(c => m.pos[c.id]).map(c => {
  const t = c.tasks.find(x => x.big === m.id);
  return {c, spot: m.pos[c.id], t};
 });
 if (S.last) rows.sort((x, y) => (y.c.id === +S.last) - (x.c.id === +S.last));
 return `${back}<div class="wrap"><h2>${esc(U('momT'))}</h2><p class="note" style="margin-bottom:12px">${esc(U('momS'))}</p>${hint('hSeg')}
  <div class="seg">${P.moments.map(x => `<button data-mom="${x.id}" aria-pressed="${x.id === mom}"><bdi dir="ltr">~${esc(x.time)}</bdi> · ${esc(L(x.t))}</button>`).join('')}</div>
  ${mapBox(rows.map(r => ({spot: r.spot, color: r.c.color, label: tag(r.c), dim: S.last && r.c.id !== +S.last})))}
  <div class="who">${rows.map(r => `<div><i style="background:${r.c.color}">${tag(r.c)}</i><span><strong>${esc(camName(r.c))} · ${esc(L(P.spots[r.spot]))}</strong><br>${esc(r.t ? L(r.t.t) : L(r.c.name))}</span></div>`).join('')}</div>
  <footer>${esc(U('approx'))}</footer></div>`;
}

function viewRules(back) {
 return `${back}<div class="wrap"><h2>${esc(U('rulesT'))}</h2>${hint('hRules')}<div class="rules">${P.rules.map(r => `<div class="rule">${svg(r.i)}<strong>${esc(L(r))}</strong><span>${esc(L(r.s))}</span></div>`).join('')}</div><footer>${esc(U('approx'))}</footer></div>`;
}

function render() {
 const h = location.hash.slice(1);
 const root = document.documentElement;
 root.lang = S.lang; root.dir = S.lang === 'ar' ? 'rtl' : 'ltr';
 document.getElementById('lAr').setAttribute('aria-pressed', S.lang === 'ar');
 document.getElementById('lEn').setAttribute('aria-pressed', S.lang === 'en');
 document.getElementById('brand').innerHTML = `${esc(U('plan'))}<small>${S.lang === 'ar' ? 'يوم النهائي' : 'Final day'} · ${P.date}</small>`;
 const hb = document.getElementById('helpBtn'); hb.setAttribute('aria-pressed', showHints()); hb.setAttribute('aria-label', U('help'));
 const homeBtn = document.getElementById('homeBtn'); homeBtn.textContent = U('home'); homeBtn.hidden = !h;
 const c = h.startsWith('cam-') && camById(h.slice(4));
 const last = S.last && camById(S.last);
 const back = last
  ? navRow([[`cam-${last.id}`, U('tasks')], ['moments', U('map')], ['reels', U('reels')], ['rules', U('rules')]], h)
  : navRow([['', U('cams')], ['reels', U('reels')], ['moments', U('map')], ['rules', U('rules')]], h);
 if (c) { S.last = c.id; save(); app.innerHTML = viewCam(c); }
 else if (h === 'reels') app.innerHTML = viewReels(back);
 else if (h === 'moments') app.innerHTML = viewMoments(back);
 else if (h === 'rules') app.innerHTML = viewRules(back);
 else app.innerHTML = viewHome();
 reveal();
}
const io = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), {rootMargin: '0px 0px -12% 0px'}) : null;
function reveal() { document.querySelectorAll('.hint:not(.in)').forEach(el => io ? io.observe(el) : el.classList.add('in')); }

function go(h) { if (location.hash.slice(1) === h) render(); else location.hash = h; scrollTo(0, 0); }

document.addEventListener('click', e => {
 const b = e.target.closest('button'); if (!b) return;
 const h = location.hash.slice(1), c = h.startsWith('cam-') && camById(h.slice(4));
 if (b.id === 'lAr' || b.id === 'lEn') { S.lang = b.id === 'lAr' ? 'ar' : 'en'; save(); render(); return; }
 if (b.id === 'helpBtn') { S.hints = showHints() ? 'off' : 'on'; save(); render(); return; }
 if (b.id === 'homeBtn') { S.last = null; save(); go(''); return; }
 if (b.dataset.go !== undefined) { if (b.dataset.go === '') { S.last = null; save(); } go(b.dataset.go); return; }
 if (b.dataset.mom) { mom = b.dataset.mom; render(); return; }
 if (!c) return;
 const n = c.tasks.length, cur = S.cur[c.id] ?? 0, d = S.done[c.id] = S.done[c.id] || [];
 if (b.hasAttribute('data-next')) { if (!d.includes(cur)) d.push(cur); let k = cur + 1; while (k < n && d.includes(k)) k++; S.cur[c.id] = k; }
 else if (b.hasAttribute('data-prev')) S.cur[c.id] = Math.max(0, cur - 1);
 else if (b.dataset.jump !== undefined) { const k = +b.dataset.jump; S.cur[c.id] = k; const at = d.indexOf(k); if (at > -1 && k === cur) d.splice(at, 1); }
 else if (b.hasAttribute('data-reset')) { S.done[c.id] = []; S.cur[c.id] = 0; }
 else return;
 save(); render();
 document.querySelector('.task,.fin')?.scrollIntoView({block: 'start', behavior: 'smooth'});
});
history.scrollRestoration = 'manual';
addEventListener('hashchange', () => { render(); scrollTo(0, 0); });
addEventListener('claude:export', e => e.detail.setRows('#app', P.cams.flatMap(c => c.tasks.map(t => ({[U('camera')]: `${c.id} ${L(c.name)}`, time: t.time, task: L(t.t), what: L(t.d || t.q), where: L(P.spots[t.spot]), tip: L(t.tip)})))));
if (!location.hash && S.last) location.hash = 'cam-' + S.last;
render();
}
