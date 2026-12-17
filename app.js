/* Nasim demo store — vanilla JS, no dependencies.
   Features: AR/EN switch (RTL/LTR), category filters, cart drawer with
   localStorage, free-shipping progress bar, bundles, accessible toasts. */

const CURRENCY = { ar: 'ر.س', en: 'SAR' };
const FREE_SHIPPING = 200;

const CATS = [
  { id: 'bags', ar: 'حقائب', en: 'Backpacks', icon: '🎒', bg: '#EDE9FE' },
  { id: 'writing', ar: 'أدوات الكتابة', en: 'Writing', icon: '✏️', bg: '#FCE7F3' },
  { id: 'art', ar: 'رسم وتلوين', en: 'Art', icon: '🎨', bg: '#FEF3C7' },
  { id: 'lunch', ar: 'علب الطعام', en: 'Lunch boxes', icon: '🥪', bg: '#DCFCE7' },
  { id: 'geo', ar: 'أدوات هندسية', en: 'Geometry', icon: '📐', bg: '#DBEAFE' },
];

const PRODUCTS = [
  { id: 1, cat: 'bags', ar: 'حقيبة ظهر مريحة', en: 'Ergonomic backpack', price: 149, old: 189, icon: '🎒', c: '#7C3AED', badge: 'best' },
  { id: 2, cat: 'writing', ar: 'أقلام رصاص HB × 12', en: 'HB pencils × 12', price: 18, icon: '✏️', c: '#F59E0B' },
  { id: 3, cat: 'art', ar: 'ألوان خشبية 24 لون', en: 'Coloured pencils (24)', price: 35, old: 45, icon: '🖍️', c: '#EC4899', badge: 'sale' },
  { id: 4, cat: 'lunch', ar: 'علبة طعام بثلاث خانات', en: '3-compartment lunch box', price: 59, icon: '🥪', c: '#10B981', badge: 'new' },
  { id: 5, cat: 'geo', ar: 'طقم هندسة كامل', en: 'Complete geometry set', price: 29, icon: '📐', c: '#3B82F6' },
  { id: 6, cat: 'writing', ar: 'دفاتر 100 ورقة × 5', en: 'Notebooks 100 sheets × 5', price: 42, icon: '📓', c: '#6366F1' },
  { id: 7, cat: 'art', ar: 'ألوان مائية مع فرشاة', en: 'Watercolours + brush', price: 39, icon: '🎨', c: '#F43F5E' },
  { id: 8, cat: 'lunch', ar: 'قارورة ماء حرارية', en: 'Insulated water bottle', price: 65, icon: '🧴', c: '#14B8A6', badge: 'best' },
];

const BUNDLES = [
  { id: 'b1', ar: 'حقيبة الصفوف الأولى', en: 'Early grades pack', items: [1, 2, 3, 4], save: 20, tag: { ar: '6-9 سنوات', en: 'Ages 6-9' }, c: '#7C3AED' },
  { id: 'b2', ar: 'حقيبة المرحلة المتوسطة', en: 'Middle school pack', items: [1, 5, 6, 8], save: 25, tag: { ar: '10-13 سنة', en: 'Ages 10-13' }, c: '#DB2777' },
  { id: 'b3', ar: 'حقيبة الفنان الصغير', en: 'Little artist pack', items: [3, 7, 6], save: 15, tag: { ar: 'لكل الأعمار', en: 'All ages' }, c: '#D97706' },
];

const T = {
  en: {
    topbar: '🚚 Delivery in 7–10 working days · Cash on delivery',
    nav_cats: 'Categories', nav_products: 'Best sellers', nav_bundles: 'Ready packs', nav_faq: 'FAQ',
    hero_pill: 'Back to school 2026', hero_title: 'Everything your child needs for school, in one order',
    hero_sub: 'Ready packs by school stage, genuine supplies with guaranteed quality, delivered to your door.',
    hero_cta1: 'Choose a ready pack', hero_cta2: 'Shop by item',
    stat1: 'happy orders', stat2: 'customer rating', stat3: 'days to return',
    cats_title: 'Shop by category', products_title: 'Best sellers', bundles_title: 'Ready packs — save up to 25%',
    f1: '7–10 working days delivery', f1d: 'To every city, with tracking.', f2: 'Cash on delivery', f2d: 'Or pay securely by card.',
    f3: '14-day returns', f3d: 'No complicated questions.', f4: 'Genuine products', f4d: 'From authorised distributors only.',
    faq_title: 'FAQ', q1: 'How long does delivery take?', a1: '7 to 10 working days depending on the city; you get a tracking number by SMS.',
    q2: 'Can I change a ready pack?', a2: 'Yes, remove or swap any item before checkout.',
    q3: 'What if an item arrives damaged?', a3: 'We replace it for free — send us a photo within 48 hours.',
    foot: 'Demo store — interface designed and coded from scratch, no libraries.',
    cart_title: 'Your cart', total: 'Total', checkout: 'Checkout', all: 'All', add: 'Add to cart', added: 'Added to cart',
    empty: 'Your cart is empty', free_left: n => `Add ${n} more for free shipping`, free_ok: '🎉 You get free shipping!',
    add_pack: 'Add the pack', save: n => `Save ${n}%`, badge: { best: 'Best seller', sale: 'Sale', new: 'New' },
    demo: 'This is a demo — no real order was placed 🙂', lang: 'العربية', remove: 'Remove',
  },
  ar: {
    all: 'الكل', add: 'أضيفي للسلة', added: 'تمت الإضافة للسلة', empty: 'سلتك فارغة',
    free_left: n => `أضيفي ${n} للحصول على شحن مجاني`, free_ok: '🎉 حصلتِ على شحن مجاني!',
    add_pack: 'أضيفي الحقيبة', save: n => `وفّري ${n}%`, badge: { best: 'الأكثر مبيعاً', sale: 'تخفيض', new: 'جديد' },
    demo: 'هذه نسخة تجريبية — لم يتم إنشاء طلب حقيقي 🙂', lang: 'English', remove: 'حذف',
  },
};

const $ = s => document.querySelector(s);
const state = {
  lang: localStorage.getItem('lang') || 'ar',
  filter: 'all',
  cart: JSON.parse(localStorage.getItem('cart') || '{}'),
};
const AR_TEXT = {}; // original Arabic of [data-i18n] nodes

const t = k => T[state.lang][k] ?? T.ar[k];
const name = o => o[state.lang];
const money = n => state.lang === 'ar'
  ? `${n.toLocaleString('en')} ${CURRENCY.ar}`
  : `${CURRENCY.en} ${n.toLocaleString('en')}`;

function applyLang() {
  const { lang } = state;
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const k = el.dataset.i18n;
    AR_TEXT[k] ??= el.textContent;
    el.textContent = lang === 'ar' ? AR_TEXT[k] : (T.en[k] ?? AR_TEXT[k]);
  });
  $('#langBtn').textContent = t('lang');
  localStorage.setItem('lang', lang);
  renderAll();
}

function renderCats() {
  $('#cats').innerHTML = CATS.map(c => `
    <button class="cat" style="--bg:${c.bg}" data-cat="${c.id}">
      <span>${c.icon}</span><b>${name(c)}</b>
    </button>`).join('');
}

function renderFilters() {
  const opts = [{ id: 'all', ar: t('all'), en: t('all') }, ...CATS];
  $('#filters').innerHTML = opts.map(c =>
    `<button role="tab" aria-selected="${state.filter === c.id}" data-filter="${c.id}">${name(c)}</button>`).join('');
}

function card(p) {
  const badge = p.badge ? `<span class="badge badge--${p.badge}">${t('badge')[p.badge]}</span>` : '';
  return `
    <article class="card">
      ${badge}
      <div class="card__img" style="--c:${p.c}"><span>${p.icon}</span></div>
      <h3>${name(p)}</h3>
      <div class="card__price">
        <b class="price">${money(p.price)}</b>
        ${p.old ? `<s class="price">${money(p.old)}</s>` : ''}
      </div>
      <button class="btn btn--dark btn--block" data-add="${p.id}">${t('add')}</button>
    </article>`;
}

function renderGrid() {
  const list = state.filter === 'all' ? PRODUCTS : PRODUCTS.filter(p => p.cat === state.filter);
  $('#grid').innerHTML = list.map(card).join('');
}

function renderBundles() {
  $('#bundles-list').innerHTML = BUNDLES.map(b => {
    const items = b.items.map(id => PRODUCTS.find(p => p.id === id));
    const full = items.reduce((s, p) => s + p.price, 0);
    const price = Math.round(full * (1 - b.save / 100));
    return `
      <article class="bundle" style="--c:${b.c}">
        <div class="bundle__top"><span class="pill pill--light">${name(b.tag)}</span><span class="save">${t('save')(b.save)}</span></div>
        <h3>${name(b)}</h3>
        <div class="bundle__icons">${items.map(p => `<span title="${name(p)}">${p.icon}</span>`).join('')}</div>
        <ul>${items.map(p => `<li>${name(p)}</li>`).join('')}</ul>
        <div class="bundle__price"><b class="price">${money(price)}</b><s class="price">${money(full)}</s></div>
        <button class="btn btn--light btn--block" data-pack="${b.id}">${t('add_pack')}</button>
      </article>`;
  }).join('');
}

function cartTotal() {
  return Object.entries(state.cart).reduce((s, [id, q]) => s + PRODUCTS.find(p => p.id == id).price * q, 0);
}

function renderCart() {
  const entries = Object.entries(state.cart).filter(([, q]) => q > 0);
  const count = entries.reduce((s, [, q]) => s + q, 0);
  $('#cartCount').textContent = count;
  $('#cartCount').classList.toggle('on', count > 0);

  $('#lines').innerHTML = entries.length ? entries.map(([id, q]) => {
    const p = PRODUCTS.find(x => x.id == id);
    return `
      <li class="line">
        <div class="line__img" style="--c:${p.c}">${p.icon}</div>
        <div class="line__info"><b>${name(p)}</b><span class="price">${money(p.price)}</span>
          <button class="link" data-del="${p.id}">${t('remove')}</button></div>
        <div class="qty">
          <button data-dec="${p.id}" aria-label="-">−</button><span>${q}</span><button data-inc="${p.id}" aria-label="+">+</button>
        </div>
      </li>`;
  }).join('') : `<li class="empty">${t('empty')} 🛒</li>`;

  const total = cartTotal();
  $('#total').textContent = money(total);
  const left = FREE_SHIPPING - total;
  const pct = Math.min(100, (total / FREE_SHIPPING) * 100);
  $('#ship').innerHTML = `<p>${left > 0 ? t('free_left')(money(left)) : t('free_ok')}</p>
    <div class="bar"><i style="width:${pct}%"></i></div>`;
  localStorage.setItem('cart', JSON.stringify(state.cart));
}

function renderAll() { renderCats(); renderFilters(); renderGrid(); renderBundles(); renderCart(); }

function toast(msg) {
  const el = $('#toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toast.t);
  toast.t = setTimeout(() => el.classList.remove('show'), 2200);
}

function add(id, n = 1) { state.cart[id] = (state.cart[id] || 0) + n; renderCart(); }

const openCart = () => { $('#drawer').classList.add('open'); $('#drawer').setAttribute('aria-hidden', 'false'); $('#closeCart').focus(); };
const closeCart = () => { $('#drawer').classList.remove('open'); $('#drawer').setAttribute('aria-hidden', 'true'); };

document.addEventListener('click', e => {
  const d = e.target.closest('[data-add],[data-pack],[data-filter],[data-cat],[data-inc],[data-dec],[data-del]')?.dataset;
  if (!d) return;
  if (d.add) { add(+d.add); toast(t('added')); }
  if (d.pack) { BUNDLES.find(b => b.id === d.pack).items.forEach(id => add(id)); toast(t('added')); openCart(); }
  if (d.filter) { state.filter = d.filter; renderFilters(); renderGrid(); }
  if (d.cat) { state.filter = d.cat; renderFilters(); renderGrid(); $('#products').scrollIntoView({ behavior: 'smooth' }); }
  if (d.inc) add(+d.inc);
  if (d.dec) { state.cart[d.dec] = Math.max(0, state.cart[d.dec] - 1); if (!state.cart[d.dec]) delete state.cart[d.dec]; renderCart(); }
  if (d.del) { delete state.cart[d.del]; renderCart(); }
});

$('#cartBtn').addEventListener('click', openCart);
$('#closeCart').addEventListener('click', closeCart);
$('#drawer').addEventListener('click', e => { if (e.target.id === 'drawer') closeCart(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeCart(); });
$('#langBtn').addEventListener('click', () => { state.lang = state.lang === 'ar' ? 'en' : 'ar'; applyLang(); });
$('#checkout').addEventListener('click', () => toast(t('demo')));

applyLang();
