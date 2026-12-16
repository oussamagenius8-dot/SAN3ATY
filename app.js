'use strict';

/* ===== إعدادات التطبيق: عدّلها بحرية ===== */
const APP = {
  whatsapp: '212600000000',   // رقم احتياطي لاستقبال الطلبات (بالصيغة الدولية بدون +)
  currency: 'د.م',
  depositPercent: 30,         // نسبة العربون
  bank: 'البنك: ........  RIB: 000 000 0000000000000000 00'  // بيانات التحويل البنكي
};
const SLOTS = ['صباحاً (من 8 إلى 12)', 'بعد الظهر (من 12 إلى 4)', 'مساءً (من 4 إلى 8)'];
const CITIES = ['الدار البيضاء', 'الرباط', 'مراكش', 'فاس', 'طنجة', 'أكادير', 'مكناس', 'وجدة'];
const PAY = [
  { id: 'cash', n: 'نقداً بعد إنجاز الخدمة', pct: 0 },
  { id: 'dep', n: `عربون ${APP.depositPercent}% الآن والباقي بعد الخدمة`, pct: APP.depositPercent },
  { id: 'full', n: 'الدفع كاملاً مسبقاً بتحويل بنكي', pct: 100 }
];

/* ===== المهن وخدماتها (الأسعار الأساسية بالدرهم، تُضرب في معامل كل حرفي) ===== */
const TRADES = [
  { id: 'plumb', n: 'سباكة', i: '🚿', svc: [['إصلاح تسرب مياه', 150], ['تركيب سخان', 250], ['تسليك مجاري', 200]] },
  { id: 'elec', n: 'كهرباء', i: '⚡', svc: [['إصلاح عطل كهربائي', 150], ['تركيب إنارة', 120], ['صيانة لوحة الكهرباء', 300]] },
  { id: 'paint', n: 'صباغة', i: '🎨', svc: [['صباغة غرفة', 600], ['صباغة شقة كاملة', 2500], ['ترميم جدران', 400]] },
  { id: 'wood', n: 'نجارة', i: '🔨', svc: [['تركيب وإصلاح أبواب', 200], ['خزانة حسب الطلب', 1500], ['إصلاح أثاث', 180]] },
  { id: 'clean', n: 'تنظيف', i: '🧹', svc: [['تنظيف منزل', 300], ['تنظيف بعد البناء', 700], ['تنظيف أريكة وسجاد', 250]] },
  { id: 'ac', n: 'تكييف وتبريد', i: '❄️', svc: [['صيانة مكيف', 200], ['تركيب مكيف', 450], ['إصلاح ثلاجة', 250]] },
  { id: 'car', n: 'ميكانيك', i: '🔧', svc: [['فحص وتشخيص', 150], ['تغيير زيت وفلاتر', 200], ['إصلاح فرامل', 350]] },
  { id: 'garden', n: 'بستنة', i: '🌿', svc: [['قص وتشذيب', 200], ['تنسيق حديقة', 800], ['تركيب نظام ري', 500]] }
];

/* ===== الحرفيون (بيانات تجريبية: استبدلها ببياناتك) =====
   phone: رقم واتساب الحرفي بالصيغة الدولية بدون +
   photo: صورة شخصية اختيارية مثل 'images/youssef.jpg'
   works: صور أعمال اختيارية مثل ['images/w1.jpg', 'images/w2.jpg']
   rate: معامل السعر (1 = السعر الأساسي) */
const PHONE = '212600000000';
const PRO = [
  { id: 1, name: 'يوسف الإدريسي', trade: 'plumb', city: 'الدار البيضاء', area: 'كل أحياء المدينة', exp: 12, rating: 4.9, reviews: 128, ok: true, rate: 1.2, days: 'من السبت إلى الخميس', resp: 'خلال ساعة', phone: PHONE, bio: 'سباك محترف في الإصلاحات الطارئة وتركيب السخانات والتمديدات الجديدة.' },
  { id: 2, name: 'حسن بنعلي', trade: 'plumb', city: 'الرباط', area: 'الرباط وسلا', exp: 8, rating: 4.7, reviews: 64, ok: false, rate: 1, days: 'كل أيام الأسبوع', resp: 'خلال ساعتين', phone: PHONE, bio: 'تسليك المجاري وإصلاح التسربات بأدوات حديثة وضمان على العمل.' },
  { id: 3, name: 'سعيد المرابط', trade: 'elec', city: 'الدار البيضاء', area: 'الدار البيضاء والمحمدية', exp: 15, rating: 4.8, reviews: 210, ok: true, rate: 1.3, days: 'من الاثنين إلى السبت', resp: 'خلال 30 دقيقة', phone: PHONE, bio: 'كهربائي معتمد: تمديدات المنازل والمحلات وإصلاح الأعطال بسرعة.' },
  { id: 4, name: 'عمر الحسني', trade: 'elec', city: 'مراكش', area: 'مراكش', exp: 6, rating: 4.5, reviews: 37, ok: false, rate: 0.9, days: 'من السبت إلى الخميس', resp: 'خلال ساعتين', phone: PHONE, bio: 'تركيب الإنارة الحديثة وإصلاح الأعطال المنزلية الصغيرة.' },
  { id: 5, name: 'كريم الشرقاوي', trade: 'paint', city: 'فاس', area: 'فاس ومكناس', exp: 10, rating: 4.6, reviews: 82, ok: true, rate: 1, days: 'من الاثنين إلى السبت', resp: 'خلال 3 ساعات', phone: PHONE, bio: 'صباغة داخلية وخارجية بألوان مختارة ونظافة تامة بعد العمل.' },
  { id: 6, name: 'أيوب التازي', trade: 'wood', city: 'الرباط', area: 'الرباط وتمارة', exp: 14, rating: 4.9, reviews: 96, ok: true, rate: 1.3, days: 'من الاثنين إلى الجمعة', resp: 'خلال يوم', phone: PHONE, bio: 'نجار متخصص في المطابخ والخزانات حسب القياس وإصلاح الأبواب.' },
  { id: 7, name: 'رشيدة المودن', trade: 'clean', city: 'الدار البيضاء', area: 'كل أحياء المدينة', exp: 7, rating: 4.8, reviews: 154, ok: true, rate: 1, days: 'كل أيام الأسبوع', resp: 'خلال ساعة', phone: PHONE, bio: 'فريق تنظيف للمنازل والشقق بمواد آمنة وحجز مرن حسب وقتك.' },
  { id: 8, name: 'نادية العمراني', trade: 'clean', city: 'طنجة', area: 'طنجة', exp: 5, rating: 4.6, reviews: 59, ok: false, rate: 0.9, days: 'من السبت إلى الخميس', resp: 'خلال ساعتين', phone: PHONE, bio: 'تنظيف عميق للمنازل وتنظيف ما بعد الأشغال بأسعار مناسبة.' },
  { id: 9, name: 'مراد الكتاني', trade: 'ac', city: 'أكادير', area: 'أكادير وإنزكان', exp: 9, rating: 4.7, reviews: 71, ok: true, rate: 1.1, days: 'كل أيام الأسبوع', resp: 'خلال ساعتين', phone: PHONE, bio: 'تركيب وصيانة المكيفات والثلاجات مع قطع غيار أصلية.' },
  { id: 10, name: 'إلياس بوزيان', trade: 'car', city: 'الدار البيضاء', area: 'الدار البيضاء', exp: 11, rating: 4.8, reviews: 143, ok: true, rate: 1.2, days: 'من الاثنين إلى السبت', resp: 'خلال ساعة', phone: PHONE, bio: 'ميكانيكي يصل إلى مكان سيارتك: فحص وتشخيص وإصلاحات أساسية.' },
  { id: 11, name: 'حمزة السباعي', trade: 'garden', city: 'مراكش', area: 'مراكش', exp: 8, rating: 4.5, reviews: 41, ok: false, rate: 1, days: 'من الاثنين إلى السبت', resp: 'خلال يوم', phone: PHONE, bio: 'تنسيق الحدائق وتقليم الأشجار وتركيب الري بالتنقيط.' },
  { id: 12, name: 'فاطمة الزهراء بنجلون', trade: 'paint', city: 'الدار البيضاء', area: 'الدار البيضاء', exp: 9, rating: 4.8, reviews: 77, ok: true, rate: 1.1, days: 'من الاثنين إلى الجمعة', resp: 'خلال 3 ساعات', phone: PHONE, bio: 'ديكور وصباغة داخلية بتشطيب دقيق واستشارة مجانية في الألوان.' }
];
const COLS = ['#0e6b73', '#b5651d', '#5b4b8a', '#2f7d4f', '#a23b5a', '#3a5a9b'];

/* ===== أدوات ===== */
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const money = n => n + ' ' + APP.currency;
const byId = id => PRO.find(p => p.id === id);
const T = id => TRADES.find(t => t.id === id);
const sp = (p, i) => Math.round(T(p.trade).svc[i][1] * p.rate / 10) * 10;
const from = p => Math.min(...T(p.trade).svc.map((_, i) => sp(p, i)));
const ini = n => n.trim().split(/\s+/).slice(0, 2).map(w => w[0]).join(' ');
const av = (p, cls = '') => `<span class="av ${cls}" style="--c:${COLS[p.id % COLS.length]}">${p.photo ? `<img src="${esc(p.photo)}" alt="">` : esc(ini(p.name))}</span>`;
const today = () => new Date().toISOString().slice(0, 10);

/* ===== الحفظ على الهاتف ===== */
const KEY = 'san3aty-services-v1';
let S = load();
function load() {
  try {
    const s = JSON.parse(localStorage.getItem(KEY) || 'null');
    if (s) return { fav: (s.fav || []).filter(id => byId(id)), reqs: Array.isArray(s.reqs) ? s.reqs : [], me: s.me || {}, theme: s.theme || '' };
  } catch (e) {}
  return { fav: [], reqs: [], me: {}, theme: '' };
}
function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }

/* صور الطلبات تُحفظ في IndexedDB (مساحة أكبر من localStorage) */
const idb = () => new Promise((res, rej) => {
  const r = indexedDB.open('san3aty-photos', 1);
  r.onupgradeneeded = () => r.result.createObjectStore('p');
  r.onsuccess = () => res(r.result);
  r.onerror = () => rej(r.error);
});
async function idbSet(k, v) {
  const db = await idb();
  return new Promise((res, rej) => { const t = db.transaction('p', 'readwrite'); t.objectStore('p').put(v, k); t.oncomplete = res; t.onerror = () => rej(t.error); });
}
async function idbGet(k) {
  const db = await idb();
  return new Promise((res, rej) => { const r = db.transaction('p').objectStore('p').get(k); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); });
}
function shrink(file) {
  return new Promise(res => {
    const img = new Image(), u = URL.createObjectURL(file);
    img.onload = () => {
      const s = Math.min(1, 900 / Math.max(img.width, img.height));
      const c = document.createElement('canvas');
      c.width = Math.round(img.width * s); c.height = Math.round(img.height * s);
      c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
      c.toBlob(b => { URL.revokeObjectURL(u); res(b); }, 'image/jpeg', 0.72);
    };
    img.onerror = () => { URL.revokeObjectURL(u); res(null); };
    img.src = u;
  });
}

let view = 'home', trade = 'all', q = '', city = 'all', sort = 'rating', verOnly = false;
let book = null, draft = [], urls = [];
const sheet = $('#sheet'), sb = $('#sheetBody');

function toast(msg) {
  const t = $('#toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toast.t);
  toast.t = setTimeout(() => t.classList.remove('show'), 2200);
}

/* ===== الرئيسية والمفضلة ===== */
function pcard(p) {
  const t = T(p.trade), on = S.fav.includes(p.id);
  return `<article class="pcard">
    <button class="pmain" data-pid="${p.id}">${av(p)}
      <span class="info"><b class="pn">${p.name}${p.ok ? ' <span class="ver">موثّق ✓</span>' : ''}</b>
        <span class="muted">${t.i} ${t.n}، ${p.city}</span>
        <span><span class="stars">★ ${p.rating}</span> <span class="muted">(${p.reviews} تقييم)</span></span>
        <span>يبدأ من <b>${money(from(p))}</b></span></span>
    </button>
    <button class="heart${on ? ' on' : ''}" data-fav="${p.id}" aria-pressed="${on}" aria-label="المفضلة">${on ? '♥' : '♡'}</button>
  </article>`;
}
function visible() {
  return PRO.filter(p => {
    const t = T(p.trade);
    const text = p.name + ' ' + t.n + ' ' + t.svc.map(s => s[0]).join(' ');
    return (trade === 'all' || p.trade === trade) && (city === 'all' || p.city === city) && (!verOnly || p.ok) && (!q || text.includes(q));
  }).sort((a, b) => sort === 'low' ? from(a) - from(b) : sort === 'exp' ? b.exp - a.exp : b.rating - a.rating);
}
function renderChips() {
  $('#chips').innerHTML = `<button class="chip" data-trade="all" aria-pressed="${trade === 'all'}">كل الخدمات</button>` +
    TRADES.map(t => `<button class="chip" data-trade="${t.id}" aria-pressed="${t.id === trade}">${t.i} ${t.n}</button>`).join('');
}
function renderList() {
  const l = visible();
  $('#list').innerHTML = l.length ? l.map(pcard).join('') : '<p class="empty">لا يوجد حرفيون بهذه المواصفات. جرّب مدينة أخرى أو ألغِ التصفية.</p>';
}
function renderFav() {
  const l = PRO.filter(p => S.fav.includes(p.id));
  $('#favList').innerHTML = l.length ? l.map(pcard).join('') : '<p class="empty">اضغط على القلب في أي حرفي لتحفظه هنا.</p>';
}
function renderBadges() {
  $('#fn').textContent = S.fav.length; $('#fn').hidden = !S.fav.length;
  const n = S.reqs.filter(r => r.status === 'sent').length;
  $('#rn').textContent = n; $('#rn').hidden = !n;
}
function toggleFav(id) {
  const i = S.fav.indexOf(id);
  if (i > -1) S.fav.splice(i, 1); else S.fav.push(id);
  save(); renderBadges();
  const on = S.fav.includes(id);
  document.querySelectorAll(`[data-fav="${id}"]`).forEach(b => { b.classList.toggle('on', on); b.textContent = on ? '♥' : '♡'; b.setAttribute('aria-pressed', on); });
  if (view === 'fav') renderFav();
}

/* ===== النافذة السفلية ===== */
function openSheet(title, html) {
  $('#sheetTitle').textContent = title;
  sb.innerHTML = html;
  if (!sheet.open) sheet.showModal();
}
function showPro(id) {
  const p = byId(id), t = T(p.trade);
  openSheet(p.name, `<div class="ph-head">${av(p, 'lg')}<div>
      <b>${t.i} ${t.n}</b><span class="muted">${p.city}، ${p.area}</span>
      <span><span class="stars">★ ${p.rating}</span> <span class="muted">(${p.reviews} تقييم)</span></span>
      ${p.ok ? '<span class="ver">حرفي موثّق ✓</span>' : ''}</div></div>
    <p>${p.bio}</p>
    <div class="dl"><div><span>الخبرة</span><span>${p.exp} سنة</span></div><div><span>أيام العمل</span><span>${p.days}</span></div><div><span>وقت الرد</span><span>${p.resp}</span></div></div>
    ${p.works && p.works.length ? `<p class="opt">أعمال سابقة</p><div class="gal">${p.works.map(w => `<img src="${esc(w)}" alt="عمل سابق" loading="lazy">`).join('')}</div>` : ''}
    <p class="opt">الخدمات والأسعار</p>
    ${t.svc.map((s, i) => `<div class="svc"><div><b>${s[0]}</b><div class="muted">${money(sp(p, i))}</div></div><button class="btn sm" data-act="book" data-pid="${p.id}" data-i="${i}">اطلب</button></div>`).join('')}
    <p class="muted">الأسعار تقريبية، ويؤكدها الحرفي بعد معاينة العمل.</p>
    <div class="two"><a class="btn alt" href="tel:+${p.phone}">اتصال</a><a class="btn wa" href="https://wa.me/${p.phone}" target="_blank" rel="noopener">واتساب</a></div>`);
}

/* ===== الحجز ===== */
function showBook(pid, i) {
  const p = byId(pid), t = T(p.trade), me = S.me || {};
  book = { p };
  openSheet('طلب خدمة', `<form id="book" class="form">
    <p class="muted">${esc(p.name)}، ${t.n}</p>
    <label>الخدمة<select name="svc">${t.svc.map((s, k) => `<option value="${k}"${k === i ? ' selected' : ''}>${s[0]}</option>`).join('')}</select></label>
    <div class="grid2">
      <label>التاريخ<input type="date" name="date" required min="${today()}"></label>
      <label>الوقت<select name="slot">${SLOTS.map(s => `<option>${s}</option>`).join('')}</select></label>
    </div>
    <label>المدينة<select name="city" required>${CITIES.map(c => `<option${c === p.city ? ' selected' : ''}>${c}</option>`).join('')}</select></label>
    <label>العنوان<input name="addr" required autocomplete="street-address"></label>
    <label>وصف المشكلة<textarea name="desc" rows="3" required placeholder="مثال: تسرب مياه تحت المغسلة منذ يومين"></textarea></label>
    <div><label class="addph">إضافة صور للمشكلة (حتى 4)<input type="file" id="ph" accept="image/*" multiple hidden></label><div class="thumbs" id="thumbs"></div></div>
    <label>الاسم الكامل<input name="fullname" required minlength="3" autocomplete="name" value="${esc(me.name || '')}"></label>
    <label>رقم الهاتف<input name="phone" type="tel" inputmode="tel" required pattern="[0-9+ ]{9,15}" autocomplete="tel" value="${esc(me.phone || '')}"></label>
    <fieldset><legend>طريقة الدفع</legend>${PAY.map((o, k) => `<label class="inl"><input type="radio" name="pay" value="${o.id}"${k === 0 ? ' checked' : ''}> ${o.n}</label>`).join('')}</fieldset>
    <div class="payinfo" id="payInfo"></div>
    <button class="btn" type="submit">تأكيد الطلب</button></form>`);
  draft = [];
  renderThumbs();
  updPay();
}
function updPay() {
  const f = $('#book');
  if (!f) return;
  const price = sp(book.p, +f.elements.svc.value), o = PAY.find(x => x.id === f.elements.pay.value), dep = Math.round(price * o.pct / 100);
  $('#payInfo').innerHTML = `السعر التقريبي: <b>${money(price)}</b><br>تدفع الآن: <b>${money(dep)}</b>، والباقي بعد الخدمة: <b>${money(price - dep)}</b>`;
}
function renderThumbs() {
  urls.forEach(u => URL.revokeObjectURL(u));
  urls = draft.map(b => URL.createObjectURL(b));
  const t = $('#thumbs');
  if (t) t.innerHTML = urls.map((u, i) => `<span class="ph"><img src="${u}" alt="صورة ${i + 1}"><button type="button" data-act="rmph" data-i="${i}" aria-label="حذف الصورة">×</button></span>`).join('');
}
function reqText(r) {
  const p = byId(r.pid);
  return [`طلب خدمة #${r.no}`, `الخدمة: ${r.svc}`, `الحرفي: ${p.name}`, `الموعد: ${r.when}، ${r.slot}`, `المدينة: ${r.city}`, `العنوان: ${r.addr}`,
    `المشكلة: ${r.desc}`, `السعر التقريبي: ${money(r.price)}`, `الدفع: ${r.pay} (العربون ${money(r.dep)}، الباقي ${money(r.rest)})`,
    `الاسم: ${r.name}`, `الهاتف: ${r.phone}`].join('\n');
}
async function sendReq(r) {
  const p = byId(r.pid), text = reqText(r);
  try {
    const files = [];
    for (const k of r.photoKeys || []) { const b = await idbGet(k); if (b) files.push(new File([b], k + '.jpg', { type: 'image/jpeg' })); }
    if (files.length && navigator.canShare && navigator.canShare({ files })) { await navigator.share({ text, files }); return; }
  } catch (e) { if (e && e.name === 'AbortError') return; }
  window.open(`https://wa.me/${p.phone || APP.whatsapp}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
}
function showDone(r) {
  const p = byId(r.pid), ph = r.photoKeys.length;
  openSheet('تم حفظ طلبك', `<div class="done">
    <h3>شكراً ${esc(r.name)}</h3>
    <p>رقم الطلب <b>#${r.no}</b>: ${esc(r.svc)} عند ${esc(p.name)}.</p>
    ${r.dep ? `<p class="payinfo">حوّل <b>${money(r.dep)}</b> لتأكيد الحجز، والباقي <b>${money(r.rest)}</b> بعد الخدمة.<br>${esc(APP.bank)}</p>` : ''}
    <p class="muted">الطلب محفوظ على هاتفك. أرسله الآن إلى الحرفي ليؤكد الموعد${ph ? ' (سيظهر مربع المشاركة مع الصور: اختر واتساب ثم الحرفي)' : ''}. الإرسال وحده يحتاج إنترنت.</p>
    <button class="btn wa" data-act="send" data-no="${r.no}">إرسال الطلب إلى الحرفي</button>
    <button class="btn alt" data-close>إغلاق</button></div>`);
}

/* ===== طلباتي ===== */
const ST = { sent: 'بانتظار تأكيد الحرفي', done: 'تمت الخدمة', cancel: 'ملغى' };
function renderReqs() {
  $('#reqs').innerHTML = S.reqs.length ? S.reqs.map(r => {
    const p = byId(r.pid) || { name: '' };
    const rate = r.status === 'done' ? (r.rating
      ? `<span class="stars">تقييمك: ${'★'.repeat(r.rating)}${'☆'.repeat(5 - r.rating)}</span>`
      : `<span class="muted">قيّم الحرفي:</span><span class="rate">${[1, 2, 3, 4, 5].map(v => `<button data-act="rate" data-no="${r.no}" data-v="${v}" aria-label="${v} نجوم">★</button>`).join('')}</span>`) : '';
    return `<article class="req">
      <div class="sumrow"><b>طلب #${esc(r.no)}</b><span class="st ${esc(r.status)}">${ST[r.status] || ''}</span></div>
      <p><b>${esc(r.svc)}</b> عند ${esc(p.name)}</p>
      <p class="muted">${esc(r.when)}، ${esc(r.slot)}، ${esc(r.city)}</p>
      <div class="sumrow"><span class="muted">${esc(r.pay)}</span><b>${money(r.price)}</b></div>
      ${r.photoKeys && r.photoKeys.length ? `<div class="thumbs">${r.photoKeys.map(k => `<span class="ph"><img data-k="${esc(k)}" alt="صورة المشكلة"></span>`).join('')}</div>` : ''}
      <div class="acts">${r.status === 'sent' ? `<button class="btn sm" data-act="send" data-no="${r.no}">إرسال إلى الحرفي</button><button class="btn alt sm" data-act="done" data-no="${r.no}">تمت الخدمة</button><button class="btn alt sm" data-act="cancel" data-no="${r.no}">إلغاء</button>` : ''}${rate}</div>
    </article>`;
  }).join('') : '<p class="empty">لا توجد طلبات بعد. اختر حرفياً من الرئيسية وأرسل أول طلب.</p>';
  loadThumbs();
}
async function loadThumbs() {
  for (const im of document.querySelectorAll('#reqs img[data-k]')) {
    try { const b = await idbGet(im.dataset.k); if (b) im.src = URL.createObjectURL(b); } catch (e) {}
  }
}

/* ===== التنقل والمظهر والاتصال ===== */
function setView(v) {
  view = v;
  ['home', 'fav', 'reqs'].forEach(k => { $('#v-' + k).hidden = k !== v; });
  document.querySelectorAll('.tabs [data-view]').forEach(b => b.setAttribute('aria-current', b.dataset.view === v));
  if (v === 'fav') renderFav();
  if (v === 'reqs') renderReqs();
  scrollTo({ top: 0 });
}
const dark = () => S.theme ? S.theme === 'dark' : !!(window.matchMedia && matchMedia('(prefers-color-scheme:dark)').matches);
function applyTheme() {
  if (S.theme) document.documentElement.dataset.theme = S.theme; else delete document.documentElement.dataset.theme;
  $('#theme').textContent = dark() ? '☀️' : '🌙';
}
function net() { $('#net').hidden = navigator.onLine; }

/* ===== الأحداث ===== */
function cardClick(e) {
  const f = e.target.closest('[data-fav]');
  if (f) { toggleFav(+f.dataset.fav); return; }
  const m = e.target.closest('[data-pid]');
  if (m) showPro(+m.dataset.pid);
}
$('#list').addEventListener('click', cardClick);
$('#favList').addEventListener('click', cardClick);
$('#chips').addEventListener('click', e => { const b = e.target.closest('[data-trade]'); if (b) { trade = b.dataset.trade; renderChips(); renderList(); } });
$('#q').addEventListener('input', e => { q = e.target.value.trim(); renderList(); });
$('#city').addEventListener('change', e => { city = e.target.value; renderList(); });
$('#sort').addEventListener('change', e => { sort = e.target.value; renderList(); });
$('#verOnly').addEventListener('change', e => { verOnly = e.target.checked; renderList(); });
$('.tabs').addEventListener('click', e => { const b = e.target.closest('[data-view]'); if (b) setView(b.dataset.view); });

document.addEventListener('click', e => {
  if (e.target.closest('[data-close]')) { sheet.close(); return; }
  const a = e.target.closest('[data-act]');
  if (!a) return;
  const act = a.dataset.act, r = S.reqs.find(x => x.no === a.dataset.no);
  if (act === 'book') showBook(+a.dataset.pid, +a.dataset.i);
  else if (act === 'rmph') { draft.splice(+a.dataset.i, 1); renderThumbs(); }
  else if (act === 'send' && r) sendReq(r);
  else if (act === 'done' && r) { r.status = 'done'; save(); renderBadges(); renderReqs(); toast('تم تسجيل إنجاز الخدمة'); }
  else if (act === 'cancel' && r) { r.status = 'cancel'; save(); renderBadges(); renderReqs(); }
  else if (act === 'rate' && r) { r.rating = +a.dataset.v; save(); renderReqs(); toast('شكراً على تقييمك'); }
});
sheet.addEventListener('click', e => { if (e.target === sheet) sheet.close(); });

sb.addEventListener('change', async e => {
  if (e.target.id === 'ph') {
    const room = 4 - draft.length;
    if (e.target.files.length > room) toast('الحد الأقصى 4 صور');
    for (const f of [...e.target.files].slice(0, room)) { const b = await shrink(f); if (b) draft.push(b); }
    e.target.value = '';
    renderThumbs();
  } else if (e.target.closest('#book')) updPay();
});
sb.addEventListener('submit', async e => {
  if (e.target.id !== 'book') return;
  e.preventDefault();
  const f = new FormData(e.target), p = book.p, i = +f.get('svc'), price = sp(p, i);
  const o = PAY.find(x => x.id === f.get('pay')), dep = Math.round(price * o.pct / 100);
  const no = String(Date.now()).slice(-6), keys = [];
  try { for (let k = 0; k < draft.length; k++) { const key = `${no}-${k}`; await idbSet(key, draft[k]); keys.push(key); } } catch (err) {}
  const r = {
    no, pid: p.id, svc: T(p.trade).svc[i][0], price, when: f.get('date'), slot: f.get('slot'), city: f.get('city'),
    addr: f.get('addr'), desc: f.get('desc'), name: f.get('fullname'), phone: f.get('phone'),
    pay: o.n, dep, rest: price - dep, status: 'sent', photoKeys: keys
  };
  S.reqs.unshift(r);
  S.me = { name: r.name, phone: r.phone };
  save(); draft = [];
  renderBadges(); renderReqs(); showDone(r);
});

$('#theme').addEventListener('click', () => { S.theme = dark() ? 'light' : 'dark'; save(); applyTheme(); });
addEventListener('online', () => { net(); toast('عاد الاتصال بالإنترنت'); });
addEventListener('offline', () => { net(); toast('أنت بدون إنترنت، والتطبيق يعمل بشكل عادي'); });

let deferred;
addEventListener('beforeinstallprompt', e => { e.preventDefault(); deferred = e; $('#install').hidden = false; });
addEventListener('appinstalled', () => { $('#install').hidden = true; });
$('#install').addEventListener('click', async () => {
  if (!deferred) return;
  deferred.prompt();
  await deferred.userChoice;
  deferred = null;
  $('#install').hidden = true;
});
if ('serviceWorker' in navigator) {
  addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
}

$('#city').innerHTML = '<option value="all">كل المدن</option>' + CITIES.map(c => `<option>${c}</option>`).join('');
applyTheme(); net(); renderChips(); renderList(); renderFav(); renderReqs(); renderBadges();
