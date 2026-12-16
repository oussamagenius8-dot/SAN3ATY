'use strict';

/* ===== إعدادات المتجر: عدّلها بحرية ===== */
const STORE = {
  whatsapp: '212600000000', // رقم واتساب المتجر بالصيغة الدولية، بدون + (غيّره إلى رقمك)
  currency: 'د.م',
  couponCode: 'STYLE10',
  couponPercent: 10,
  freeShipFrom: 500,
  shipCost: 30
};
const SIZES = ['S', 'M', 'L', 'XL'];
const COLORS = [
  { n: 'أسود', h: '#26212b' }, { n: 'بيج', h: '#d9c3a3' },
  { n: 'أخضر', h: '#4f7a62' }, { n: 'وردي', h: '#d98aa3' }
];
const CATS = [
  { id: 'all', n: 'الكل' }, { id: 'women', n: 'نساء' }, { id: 'men', n: 'رجال' },
  { id: 'kids', n: 'أطفال' }, { id: 'acc', n: 'إكسسوارات' }
];
const CITIES = ['الدار البيضاء', 'الرباط', 'مراكش', 'فاس', 'طنجة', 'أكادير', 'مكناس', 'وجدة'];

/* ===== المنتجات: shape = اسم الرسمة في index.html، col = رقم اللون الافتراضي ===== */
const P = [
  { id: 1, name: 'قميص كتان رجالي', cat: 'men', price: 199, old: 249, shape: 'shirt', tint: '#dfe7f1', col: 1, desc: 'كتان خفيف بقصة مريحة للصيف' },
  { id: 2, name: 'فستان صيفي مطبوع', cat: 'women', price: 289, isNew: true, shape: 'dress', tint: '#f3dce6', col: 3, desc: 'قماش منسدل بقصة واسعة من الأسفل' },
  { id: 3, name: 'معطف صوف طويل', cat: 'women', price: 590, old: 740, shape: 'coat', tint: '#e3e0ea', col: 1, desc: 'دفء الشتاء بتصميم كلاسيكي' },
  { id: 4, name: 'بلوزة حريرية', cat: 'women', price: 219, shape: 'blouse', tint: '#ece1f0', col: 2, desc: 'ملمس ناعم وياقة على شكل V' },
  { id: 5, name: 'تيشيرت أطفال مطبوع', cat: 'kids', price: 89, isNew: true, shape: 'tee', tint: '#fbeec4', col: 2, desc: 'قطن ناعم مناسب لبشرة الأطفال' },
  { id: 6, name: 'بنطلون تشينو رجالي', cat: 'men', price: 249, old: 320, shape: 'pants', tint: '#e6e2d4', col: 1, desc: 'قصة مستقيمة للعمل والمناسبات' },
  { id: 7, name: 'حقيبة يد جلدية', cat: 'acc', price: 399, isNew: true, shape: 'bag', tint: '#f1e1d1', col: 0, desc: 'جلد صناعي متين بيد مريحة' },
  { id: 8, name: 'قبعة صيفية', cat: 'acc', price: 119, old: 149, shape: 'hat', tint: '#dcefdf', col: 1, desc: 'حماية من الشمس بحواف عريضة' },
  { id: 9, name: 'كنزة صوفية', cat: 'women', price: 279, isNew: true, shape: 'sweater', tint: '#e0e6ee', col: 3, desc: 'صوف ممزوج بملمس دافئ وخفيف' },
  { id: 10, name: 'حذاء رياضي خفيف', cat: 'acc', price: 449, old: 560, isNew: true, shape: 'shoe', tint: '#e9e9ee', col: 0, desc: 'نعل مرن للمشي اليومي' },
  { id: 11, name: 'جاكيت شتوي رجالي', cat: 'men', price: 459, isNew: true, shape: 'coat', tint: '#dfe5e0', col: 0, desc: 'بطانة دافئة وقصة عملية' },
  { id: 12, name: 'تيشيرت رجالي بسيط', cat: 'men', price: 99, shape: 'tee', tint: '#e8e8ea', col: 0, desc: 'قطن 100% للاستعمال اليومي' }
];

const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const money = n => n + ' ' + STORE.currency;
const byId = id => P.find(p => p.id === id);
const art = (p, ci = p.col) => `<svg class="art" viewBox="0 0 100 120" style="color:${COLORS[ci].h}" aria-hidden="true"><use href="#${p.shape}"/></svg>`;
const priceHTML = p => (p.old ? `<s>${money(p.old)}</s>` : '') + `<b${p.old ? ' class="hot"' : ''}>${money(p.price)}</b>`;

/* ===== الحفظ على الجهاز ===== */
const KEY = 'san3aty-app-v1';
let S = load();
function load() {
  try {
    const s = JSON.parse(localStorage.getItem(KEY) || 'null');
    if (s) return {
      cart: (s.cart || []).filter(i => byId(i.id) && SIZES.includes(i.size) && COLORS[i.color] && i.qty > 0),
      wish: (s.wish || []).filter(id => byId(id)),
      orders: Array.isArray(s.orders) ? s.orders : [],
      code: s.code === STORE.couponCode ? s.code : '',
      theme: s.theme || ''
    };
  } catch (e) {}
  return { cart: [], wish: [], orders: [], code: '', theme: '' };
}
function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }

let view = 'shop', cat = 'all', q = '', sort = 'new', saleOnly = false;
let qv = { p: null, color: 0, size: 'M' };
const sheet = $('#sheet'), sb = $('#sheetBody');

function toast(msg) {
  const t = $('#toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toast.t);
  toast.t = setTimeout(() => t.classList.remove('show'), 2200);
}

/* ===== المنتجات ===== */
function card(p) {
  const d = p.old ? Math.round((1 - p.price / p.old) * 100) : 0;
  const on = S.wish.includes(p.id);
  const tags = (p.isNew ? '<span class="tag">جديد</span>' : '') + (d ? `<span class="tag hot">−${d}%</span>` : '');
  return `<article class="card">
    <button class="thumb" style="--t:${p.tint}" data-pid="${p.id}" aria-label="عرض ${p.name}">${art(p)}${tags ? `<span class="tags">${tags}</span>` : ''}</button>
    <button class="heart${on ? ' on' : ''}" data-wish="${p.id}" aria-pressed="${on}" aria-label="المفضلة">${on ? '♥' : '♡'}</button>
    <h3 class="nm">${p.name}</h3><p class="pr">${priceHTML(p)}</p>
  </article>`;
}
function visible() {
  return P.filter(p => (cat === 'all' || p.cat === cat) && p.name.includes(q) && (!saleOnly || p.old))
    .sort((a, b) => sort === 'low' ? a.price - b.price : sort === 'high' ? b.price - a.price : b.id - a.id);
}
function renderChips() {
  $('#chips').innerHTML = CATS.map(c => `<button class="chip" data-cat="${c.id}" aria-pressed="${c.id === cat}">${c.n}</button>`).join('');
}
function renderGrid() {
  const l = visible();
  $('#grid').innerHTML = l.length ? l.map(card).join('') : '<p class="empty">لا توجد منتجات تطابق بحثك. جرّب كلمة أخرى أو ألغِ التصفية.</p>';
}
function renderWish() {
  const l = P.filter(p => S.wish.includes(p.id));
  $('#wishGrid').innerHTML = l.length ? l.map(card).join('') : '<p class="empty">اضغط على القلب في أي منتج لتحفظه هنا.</p>';
}
function renderBadges() {
  const count = S.cart.reduce((s, i) => s + i.qty, 0);
  $('#cn').textContent = count; $('#cn').hidden = !count;
  $('#wn').textContent = S.wish.length; $('#wn').hidden = !S.wish.length;
}
function toggleWish(id) {
  const i = S.wish.indexOf(id);
  if (i > -1) S.wish.splice(i, 1); else S.wish.push(id);
  save();
  renderBadges();
  const on = S.wish.includes(id);
  document.querySelectorAll(`[data-wish="${id}"]`).forEach(b => {
    b.classList.toggle('on', on);
    b.textContent = on ? '♥' : '♡';
    b.setAttribute('aria-pressed', on);
  });
  if (view === 'wish') renderWish();
}

/* ===== النافذة السفلية: عرض سريع، سلة، دفع ===== */
function openSheet(title, html) {
  $('#sheetTitle').textContent = title;
  sb.innerHTML = html;
  if (!sheet.open) sheet.showModal();
}
function showQV() {
  const { p, color, size } = qv;
  openSheet(p.name, `
    <div class="qv-art" style="--t:${p.tint}">${art(p, color)}</div>
    <p class="pr big">${priceHTML(p)}</p>
    <p class="muted">${p.desc}</p>
    <p class="opt">اللون: ${COLORS[color].n}</p>
    <div class="row">${COLORS.map((c, i) => `<button class="sw" style="--c:${c.h}" data-color="${i}" aria-pressed="${i === color}" aria-label="${c.n}"></button>`).join('')}</div>
    <p class="opt">المقاس</p>
    <div class="row">${SIZES.map(s => `<button class="sz" data-size="${s}" aria-pressed="${s === size}">${s}</button>`).join('')}</div>
    <button class="btn" data-act="add">أضف إلى السلة</button>`);
}
function totals() {
  const sub = S.cart.reduce((s, i) => s + byId(i.id).price * i.qty, 0);
  const disc = S.code ? Math.round(sub * STORE.couponPercent / 100) : 0;
  const after = sub - disc;
  const need = Math.max(0, STORE.freeShipFrom - after);
  const ship = after && need ? STORE.shipCost : 0;
  return { sub, disc, after, need, ship, total: after + ship };
}
function showCart() {
  const t = totals();
  const items = S.cart.map((it, i) => {
    const p = byId(it.id);
    return `<div class="line">
      <div class="mini" style="--t:${p.tint}">${art(p, it.color)}</div>
      <div class="grow"><b>${p.name}</b>
        <span class="muted">المقاس ${it.size}، اللون ${COLORS[it.color].n}</span>
        <span>${money(p.price)}</span>
        <div class="qty">
          <button data-act="dec" data-i="${i}" aria-label="تقليل الكمية">−</button><span>${it.qty}</span>
          <button data-act="inc" data-i="${i}" aria-label="زيادة الكمية">+</button>
          <button class="rm" data-act="rm" data-i="${i}">حذف</button>
        </div>
      </div></div>`;
  }).join('');
  openSheet('سلة التسوق', S.cart.length ? `${items}
    <div class="coupon"><input id="cp" placeholder="كود الخصم" autocomplete="off"><button class="btn alt sm" data-act="coupon">تطبيق</button></div>
    <p class="muted" id="cpmsg">${S.code ? 'تم تطبيق الخصم' : ''}</p>
    <div class="meter"><i style="width:${Math.min(100, t.after / STORE.freeShipFrom * 100)}%"></i></div>
    <p class="muted">${t.need ? `أضف ${money(t.need)} للحصول على شحن مجاني` : 'الشحن مجاني لطلبك'}</p>
    <div class="sumrow"><span>المجموع الفرعي</span><span>${money(t.sub)}</span></div>
    ${t.disc ? `<div class="sumrow"><span>خصم ${S.code}</span><span>−${money(t.disc)}</span></div>` : ''}
    <div class="sumrow"><span>الشحن</span><span>${t.ship ? money(t.ship) : 'مجاني'}</span></div>
    <div class="sumrow total"><span>الإجمالي</span><span>${money(t.total)}</span></div>
    <button class="btn" data-act="checkout">متابعة إلى الدفع</button>` : '<p class="empty">السلة فارغة. أضف منتجاً لتبدأ.</p>');
}
function showCheckout() {
  openSheet('إتمام الطلب', `<form id="ord" class="form">
    <label>الاسم الكامل<input name="fullname" required minlength="3" autocomplete="name"></label>
    <label>رقم الهاتف<input name="phone" type="tel" inputmode="tel" required pattern="[0-9+ ]{9,15}" autocomplete="tel"></label>
    <label>المدينة<select name="city" required><option value="">اختر المدينة</option>${CITIES.map(c => `<option>${c}</option>`).join('')}</select></label>
    <label>العنوان<textarea name="address" rows="2" required></textarea></label>
    <fieldset><legend>طريقة الدفع</legend>
      <label class="inl"><input type="radio" name="pay" value="cod" checked> الدفع عند الاستلام</label>
      <label class="inl"><input type="radio" name="pay" value="bank"> تحويل بنكي</label>
    </fieldset>
    <div class="sumrow total"><span>الإجمالي</span><span>${money(totals().total)}</span></div>
    <button class="btn" type="submit">تأكيد الطلب</button></form>`);
}
function waLink(o) {
  const lines = [`طلب جديد #${o.no}`, ...o.items.map(i => `- ${i.name} (${i.size}، ${i.color}) × ${i.qty}`),
    `الإجمالي: ${money(o.total)}`, `الاسم: ${o.name}`, `الهاتف: ${o.phone}`, `المدينة: ${o.city}`, `العنوان: ${o.address}`, `الدفع: ${o.pay}`];
  return `https://wa.me/${STORE.whatsapp}?text=${encodeURIComponent(lines.join('\n'))}`;
}
function showDone(o) {
  openSheet('تم حفظ طلبك', `<div class="done">
    <h3>شكراً ${esc(o.name)}</h3>
    <p>رقم طلبك <b>#${o.no}</b> بقيمة ${money(o.total)}.</p>
    <p class="muted">الطلب محفوظ على هاتفك. أرسله إلى المتجر عبر واتساب ليتم تأكيده (يحتاج إنترنت وقت الإرسال فقط).</p>
    <a class="btn wa" href="${waLink(o)}" target="_blank" rel="noopener">إرسال الطلب عبر واتساب</a>
    <button class="btn alt" data-close>إغلاق</button></div>`);
}
function renderOrders() {
  $('#orders').innerHTML = S.orders.length ? S.orders.map(o => `<article class="order">
    <div class="sumrow"><b>طلب #${esc(o.no)}</b><span class="muted">${esc(o.date)}</span></div>
    <p class="muted">${o.items.map(x => `${esc(x.name)} × ${esc(x.qty)}`).join('، ')}</p>
    <div class="sumrow"><span class="muted">${esc(o.city)}، ${esc(o.pay)}</span><b>${money(esc(o.total))}</b></div>
    <a class="btn wa sm" href="${waLink(o)}" target="_blank" rel="noopener">إرسال عبر واتساب</a></article>`).join('')
    : '<p class="empty">لا توجد طلبات بعد. بعد تأكيد أول طلب ستجده هنا.</p>';
}
function add(id, size, color) {
  const it = S.cart.find(i => i.id === id && i.size === size && i.color === color);
  if (it) it.qty++; else S.cart.push({ id, size, color, qty: 1 });
  save();
  renderBadges();
}

/* ===== التنقل والمظهر والاتصال ===== */
function setView(v) {
  view = v;
  ['shop', 'wish', 'orders'].forEach(k => { $('#v-' + k).hidden = k !== v; });
  document.querySelectorAll('.tabs [data-view]').forEach(b => b.setAttribute('aria-current', b.dataset.view === v));
  if (v === 'wish') renderWish();
  if (v === 'orders') renderOrders();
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
  const w = e.target.closest('[data-wish]');
  if (w) { toggleWish(+w.dataset.wish); return; }
  const t = e.target.closest('[data-pid]');
  if (t) { const p = byId(+t.dataset.pid); qv = { p, color: p.col, size: 'M' }; showQV(); }
}
$('#grid').addEventListener('click', cardClick);
$('#wishGrid').addEventListener('click', cardClick);
$('#chips').addEventListener('click', e => {
  const b = e.target.closest('[data-cat]');
  if (b) { cat = b.dataset.cat; renderChips(); renderGrid(); }
});
$('#q').addEventListener('input', e => { q = e.target.value.trim(); renderGrid(); });
$('#sort').addEventListener('change', e => { sort = e.target.value; renderGrid(); });
$('#saleOnly').addEventListener('change', e => { saleOnly = e.target.checked; renderGrid(); });
$('.tabs').addEventListener('click', e => {
  const b = e.target.closest('button');
  if (!b) return;
  if (b.dataset.view) setView(b.dataset.view); else showCart();
});
sb.addEventListener('click', e => {
  const c = e.target.closest('[data-color]'), z = e.target.closest('[data-size]'), a = e.target.closest('[data-act]');
  if (c) { qv.color = +c.dataset.color; showQV(); return; }
  if (z) { qv.size = z.dataset.size; showQV(); return; }
  if (!a) return;
  const act = a.dataset.act, i = +a.dataset.i;
  if (act === 'add') { add(qv.p.id, qv.size, qv.color); sheet.close(); toast('تمت الإضافة إلى السلة'); }
  else if (act === 'inc' || act === 'dec' || act === 'rm') {
    const it = S.cart[i];
    if (!it) return;
    if (act === 'inc') it.qty++; else if (act === 'dec') it.qty--; else it.qty = 0;
    if (it.qty <= 0) S.cart.splice(i, 1);
    save(); renderBadges(); showCart();
  } else if (act === 'coupon') {
    const v = ($('#cp').value || '').trim().toUpperCase();
    if (v === STORE.couponCode) { S.code = v; save(); showCart(); } else $('#cpmsg').textContent = 'الكود غير صالح';
  } else if (act === 'checkout') showCheckout();
});
sb.addEventListener('submit', e => {
  if (e.target.id !== 'ord') return;
  e.preventDefault();
  if (!S.cart.length) return;
  const f = new FormData(e.target), t = totals();
  const o = {
    no: String(Date.now()).slice(-6),
    date: new Date().toLocaleDateString('ar-MA'),
    items: S.cart.map(i => { const p = byId(i.id); return { name: p.name, size: i.size, color: COLORS[i.color].n, qty: i.qty, price: p.price }; }),
    total: t.total, name: f.get('fullname'), phone: f.get('phone'), city: f.get('city'), address: f.get('address'),
    pay: f.get('pay') === 'cod' ? 'الدفع عند الاستلام' : 'تحويل بنكي'
  };
  S.orders.unshift(o); S.cart = []; S.code = '';
  save(); renderBadges(); renderOrders(); showDone(o);
});
document.addEventListener('click', e => { if (e.target.closest('[data-close]')) sheet.close(); });
sheet.addEventListener('click', e => { if (e.target === sheet) sheet.close(); });

$('#theme').addEventListener('click', () => { S.theme = dark() ? 'light' : 'dark'; save(); applyTheme(); });
$('#copyCode').textContent = 'انسخ كود الخصم ' + STORE.couponCode;
$('#copyCode').addEventListener('click', async () => {
  try { await navigator.clipboard.writeText(STORE.couponCode); toast('تم نسخ الكود'); }
  catch (e) { toast('الكود: ' + STORE.couponCode); }
});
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

applyTheme(); net(); renderChips(); renderGrid(); renderWish(); renderOrders(); renderBadges();
