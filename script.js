function addToCart(id) {
  // ... your existing cart logic ...

  // Bounce the badge
  const badge = document.getElementById('cartCount');
  badge.classList.add('bump');
  setTimeout(() => badge.classList.remove('bump'), 400);
}


// ── PRODUCTS DATA ──
const products = [
  {
    id: 1,
    name: 'Silk Straight Lace Front',
    category: 'lace',
    badge: 'Best Seller',
    badgeClass: 'special',
    image: 'images/silk lace.webp',
    price: 45000,
    oldPrice: null,
    stars: '⭐⭐⭐⭐⭐',
    reviews: 23,
    desc: 'Flawlessly smooth silky-straight lace front, 180% density, swiss lace, natural hairline.',
    fullDesc: 'Experience the ultimate in silk-straight perfection. This lace front wig features 180% density Swiss lace that melts seamlessly into any skin tone. Pre-plucked hairline and bleached knots create an undetectable finish. Available in 12"–26" lengths.',
    specs: ['Swiss Lace', '180% Density', 'Pre-Plucked', '12"–26" Length']
  },
  {
    id: 2,
    name: 'Bouncy Body Wave',
    category: 'lace',
    badge: 'New',
    badgeClass: 'pro',
    image: 'images/Bouncy png.jpg',
    price: 38000,
    oldPrice: 44000,
    stars: '⭐⭐⭐⭐⭐',
    reviews: 26,
    desc: 'Luscious body wave with natural bounce, 150% density, pre-plucked hairline.',
    fullDesc: 'Gorgeous body wave with incredible natural movement. 150% density gives full volume without heaviness. Pre-plucked hairline with bleached knots for a seamless glueless install you will absolutely love.',
    specs: ['HD Lace', '150% Density', 'Glueless Option', '14"–24" Length']
  },
  {
    id: 3,
    name: 'Deep Curly Goddess',
    category: 'curly',
    badge: '',
    badgeClass: '',
    image: 'images/Goddess wig.webp',
    price: 42000,
    oldPrice: null,
    stars: '⭐⭐⭐⭐⭐',
    reviews: 29,
    desc: 'Defined curls that command every room. Moisture-rich, 200% density.',
    fullDesc: 'Deep curls that are defined, bouncy and full of life. Moisture-rich texture maintains curl pattern wash after wash. 200% density for maximum drama and volume. Perfect for the queen who refuses to go unnoticed.',
    specs: ['Human Hair', '200% Density', 'Tangle-Free', '12"–22" Length']
  },
  {
    id: 4,
    name: 'Platinum Blonde Bob',
    category: 'colored',
    badge: 'Hot',
    badgeClass: 'hot',
    image: 'images/Platinum blonde.jpg',
    price: 55000,
    oldPrice: 62000,
    stars: '⭐⭐⭐⭐⭐',
    reviews: 32,
    desc: 'Bold platinum blonde precision bob, pre-coloured, heat-safe virgin hair, HD lace.',
    fullDesc: 'Make a bold statement with this stunning platinum blonde bob. Pre-coloured using a professional process that protects the hair integrity. Heat-safe so you can style freely. HD lace front for a flawless, undetectable finish.',
    specs: ['HD Lace', 'Pre-Colored', 'Heat Safe', 'Bob Cut 10"–14"']
  },
  {
    id: 5,
    name: 'Jet Black Sleek',
    category: 'straight',
    badge: '',
    badgeClass: '',
    image: 'images/sleek wig.jpg',
    price: 35000,
    oldPrice: null,
    stars: '⭐⭐⭐⭐⭐',
    reviews: 35,
    desc: 'Mirror-smooth straight wig with anti-frizz coating, natural jet black, silky and sleek.',
    fullDesc: 'Intensely dark and mirror-smooth with a special anti-frizz coating that keeps every strand in place. Natural jet black colour with a healthy shine. Perfect for a polished, professional look every single day.',
    specs: ['Anti-Frizz Coat', '160% Density', 'Swiss Lace', '16"–28" Length']
  },
  {
    id: 6,
    name: 'Ombre Honey Brown',
    category: 'colored',
    badge: 'Trending',
    badgeClass: 'trend',
    image: 'images/Ombre brown hair.jpg',
    price: 48000,
    oldPrice: null,
    stars: '⭐⭐⭐⭐⭐',
    reviews: 38,
    desc: 'Hand-dyed ombre from dark roots to warm honey brown tips, silky smooth texture.',
    fullDesc: 'A breathtaking ombre journey from deep dark roots to warm, sun-kissed honey brown tips. Each wig is individually hand-dyed for unique depth and dimension. Silky smooth texture that feels as beautiful as it looks.',
    specs: ['Hand-Dyed', 'HD Lace', 'Ombre Colour', '14"–26" Length']
  },
  {
    id: 7,
    name: 'Kinky Afro Crown',
    category: 'curly',
    badge: '',
    badgeClass: '',
    image: 'images/kinky afro crown.webp',
    price: 32000,
    oldPrice: 38000,
    stars: '⭐⭐⭐⭐⭐',
    reviews: 41,
    desc: 'Full, voluminous kinky afro, 100% natural look, lightweight breathable cap.',
    fullDesc: 'Celebrate your natural beauty with this gorgeous kinky afro crown. 100% natural kinky texture with incredible volume and fullness. Lightweight breathable cap keeps you comfortable all day. Own your crown.',
    specs: ['Natural Kinks', '250% Density', 'Lightweight Cap', '10"–18" Length']
  },
  {
    id: 8,
    name: 'Burgundy Water Wave',
    category: 'colored',
    badge: 'New',
    badgeClass: 'new',
    image: 'images/Burgundy water wave.webp',
    price: 50000,
    oldPrice: null,
    stars: '⭐⭐⭐⭐⭐',
    reviews: 44,
    desc: 'Rich burgundy water wave with incredible movement. Glueless HD lace, pre-styled.',
    fullDesc: 'Rich, deep burgundy water wave wig that flows with every movement. Glueless HD lace front with pre-styled baby hairs for an instant flawless look. The colour is deep, vibrant and absolutely stunning in any light.',
    specs: ['HD Lace', 'Glueless', 'Pre-styled Baby Hairs', '14"–24" Length']
  },
  {
    id: 9,
    name: 'Natural Brown Straight',
    category: 'straight',
    badge: '',
    badgeClass: '',
    image: 'images/Natural brown hair.jpg',
    price: 36000,
    oldPrice: null,
    stars: '⭐⭐⭐⭐⭐',
    reviews: 47,
    desc: 'Classic natural brown straight wig for everyday glamour. Medium density.',
    fullDesc: 'Your reliable everyday glam companion. Classic natural brown straight wig with medium density for a realistic, natural look. Lightweight and breathable — perfect for long days when you need to look effortlessly put together.',
    specs: ['150% Density', 'Swiss Lace', 'Natural Brown', '12"–26" Length']
  },
  {
    id: 10,
    name: 'Pixie Cut Chic',
    category: 'short',
    badge: 'Trending',
    badgeClass: 'trend',
    image: 'images/pixie cut.jpg',
    price: 28000,
    oldPrice: null,
    stars: '⭐⭐⭐⭐⭐',
    reviews: 50,
    desc: 'Bold fashion-forward pixie cut. Layered styling, super-soft feel.',
    fullDesc: 'Bold, fashion-forward and absolutely fearless. This pixie cut is layered to perfection with a super-soft feel that is incredibly comfortable to wear. The brave short cut you have always dreamed of — with zero commitment.',
    specs: ['Full Lace', 'Layered Cut', 'Super Soft', '4"–6" Length']
  },
  {
    id: 11,
    name: 'Rose Gold Waves',
    category: 'colored',
    badge: 'Limited',
    badgeClass: 'limit',
    image: 'images/Rose color.jpg',
    price: 58000,
    oldPrice: 68000,
    stars: '⭐⭐⭐⭐⭐',
    reviews: 53,
    desc: 'Dreamy rose gold waves. Limited edition, hand-toned for depth and dimension.',
    fullDesc: 'A limited edition dream. Soft, romantic rose gold waves hand-toned to create breathtaking depth and dimension. Each piece is unique. Once this batch is gone, it is gone — do not sleep on this one.',
    specs: ['Limited Edition', 'HD Lace', 'Hand-Toned', '16"–24" Length']
  },
  {
    id: 12,
    name: 'Bob Lace Front',
    category: 'short',
    badge: '',
    badgeClass: '',
    image: 'images/Bob lace front.webp',
    price: 30000,
    oldPrice: null,
    stars: '⭐⭐⭐⭐⭐',
    reviews: 56,
    desc: 'Sleek sophisticated lace front bob. Clean lines, flawless finish.',
    fullDesc: 'Sleek, sophisticated and endlessly versatile. This lace front bob has clean, precise lines and a flawless finish that works for every occasion — from the boardroom to brunch. The classic that never goes out of style.',
    specs: ['Swiss Lace', '180% Density', 'Pre-Plucked', 'Bob Cut 10"–14"']
  }
];

// ── STATE ──
let cart = {};
let currentFilter = 'all';

// ── FORMAT PRICE ──
function formatPrice(n) {
  return '₦' + Number(n).toLocaleString('en-NG');
}

// ── BUILD WHATSAPP LINK ──
function buildWaLink(msg) {
  return `https://wa.me/2348027626795?text=${encodeURIComponent(msg)}`;
}

// ════════════════════════════════
//   1. RENDER PRODUCT GRID
// ════════════════════════════════
function renderProducts(filter = 'all') {
  const grid = document.querySelector('.product-grid');
  if (!grid) return;

  const list = filter === 'all'
    ? products
    : products.filter(p => p.category === filter);

  grid.innerHTML = list.map(p => `
    <div class="content" data-id="${p.id}" data-category="${p.category}">
      <img src="${p.image}" alt="${p.name}">
      ${p.badge ? `<span class="${p.badgeClass}">${p.badge}</span>` : ''}
      <div class="small">${p.category}</div>
      <h4>${p.name}</h4>
      <div class="star">${p.stars}(${p.reviews})</div>
      <p>${p.desc}</p>

      ${p.oldPrice
        ? `<div class="product-down">
             <div>${formatPrice(p.price)}</div>
             <strike>${formatPrice(p.oldPrice)}</strike>
           </div>`
        : `<div>${formatPrice(p.price)}</div>`
      }

      <div class="card-actions">
        <button class="view-btn" onclick="openModal(${p.id})">
          👁 View Details
        </button>
        <button class="atc-btn" id="atc-${p.id}" onclick="addToCart(${p.id})">
          🛒 Add to Cart
        </button>
      </div>
    </div>
  `).join('');
}

// ════════════════════════════════
//   2. FILTER PRODUCTS
// ════════════════════════════════
function filterProducts(filter, btn) {
  currentFilter = filter;

  // Update active button
  document.querySelectorAll('.btn button').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');

  renderProducts(filter);
}

// ════════════════════════════════
//   3. SHOP THE COLLECTION SCROLL
// ════════════════════════════════
document.addEventListener('DOMContentLoaded', () => {
  const shopBtn = document.querySelector('.btn-primary');
  if (shopBtn) {
    shopBtn.addEventListener('click', (e) => {
      e.preventDefault();
      const collection = document.getElementById('collection');
      if (collection) {
        collection.scrollIntoView({ behavior: 'smooth' });
      }
    });
  }

  // Set first filter button as active
  const firstFilterBtn = document.querySelector('.btn button');
  if (firstFilterBtn) firstFilterBtn.classList.add('active');

  // Initial render
  renderProducts('all');
  updateCartUI();
  setupHamburger();
});

// ════════════════════════════════
//   4. ADD TO CART
// ════════════════════════════════
function addToCart(id, qty = 1) {
  cart[id] = (cart[id] || 0) + qty;
  updateCartUI();

  const p = products.find(x => x.id === id);
  showToast(`✓ "${p.name}" added to cart!`);

  // Button feedback
  const btn = document.getElementById('atc-' + id);
  if (btn) {
    btn.textContent = '✓ Added!';
    btn.style.background = '#16a34a';
    btn.style.borderColor = '#16a34a';
    setTimeout(() => {
      btn.textContent = '🛒 Add to Cart';
      btn.style.background = '';
      btn.style.borderColor = '';
    }, 1500);
  }

  // Bounce cart badge
  const badge = document.getElementById('cartCount');
  if (badge) {
    badge.classList.add('bump');
    setTimeout(() => badge.classList.remove('bump'), 400);
  }
}

function removeFromCart(id) {
  delete cart[id];
  updateCartUI();
}

function changeQty(id, delta) {
  cart[id] = (cart[id] || 0) + delta;
  if (cart[id] <= 0) delete cart[id];
  updateCartUI();
}

// ════════════════════════════════
//   5. CART UI UPDATE
// ════════════════════════════════
function updateCartUI() {
  const total = Object.values(cart).reduce((a, b) => a + b, 0);
  const badge = document.getElementById('cartCount');
  if (badge) badge.textContent = total;

  const body = document.getElementById('cartBody');
  const foot = document.getElementById('cartFoot');
  if (!body || !foot) return;

  const keys = Object.keys(cart);

  if (keys.length === 0) {
    body.innerHTML = `
      <div class="cart-empty">
        <div style="font-size:3rem;margin-bottom:12px">🛍️</div>
        <strong>Your cart is empty</strong>
        <p>Pick a gorgeous wig from our collection!</p>
      </div>`;
    foot.innerHTML = '';
    return;
  }

  let subtotal = 0;
  let waMsg = "Hi Glamour Wigs! 👑 I'd like to order:\n\n";

  body.innerHTML = keys.map(id => {
    const p = products.find(x => x.id == id);
    const qty = cart[id];
    const line = p.price * qty;
    subtotal += line;
    waMsg += `• ${p.name} × ${qty} = ${formatPrice(line)}\n`;

    return `
      <div class="cart-item">
        <img src="${p.image}" alt="${p.name}" class="ci-img">
        <div class="ci-info">
          <div class="ci-name">${p.name}</div>
          <div class="ci-price">${formatPrice(p.price)}</div>
          <div class="ci-qty-row">
            <button class="ci-qty-btn" onclick="changeQty(${id}, -1)">−</button>
            <span class="ci-qty-num">${qty}</span>
            <button class="ci-qty-btn" onclick="changeQty(${id}, +1)">+</button>
          </div>
        </div>
        <button class="ci-remove" onclick="removeFromCart(${id})">🗑</button>
      </div>`;
  }).join('');

  waMsg += `\n*Total: ${formatPrice(subtotal)}*\n\nPlease confirm availability & shipping. 🌍`;

  foot.innerHTML = `
    <div class="cf-total">
      <span>Total</span>
      <span>${formatPrice(subtotal)}</span>
    </div>
    <a class="cf-wa-btn" href="${buildWaLink(waMsg)}" target="_blank">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
      </svg>
      Checkout on WhatsApp
    </a>
    <p class="cf-note">Your full order will be sent as a WhatsApp message</p>`;
}

// ════════════════════════════════
//   6. CART DRAWER TOGGLE
// ════════════════════════════════
function toggleCart() {
  const drawer = document.getElementById('cartDrawer');
  const overlay = document.getElementById('cartOverlay');
  if (!drawer) {
    buildCartDrawer();
    setTimeout(() => toggleCart(), 50);
    return;
  }
  const isOpen = drawer.classList.contains('open');
  drawer.classList.toggle('open', !isOpen);
  overlay.classList.toggle('open', !isOpen);
  document.body.style.overflow = isOpen ? '' : 'hidden';
}

function buildCartDrawer() {
  if (document.getElementById('cartDrawer')) return;

  const overlay = document.createElement('div');
  overlay.id = 'cartOverlay';
  overlay.className = 'cart-overlay';
  overlay.onclick = toggleCart;
  document.body.appendChild(overlay);

  const drawer = document.createElement('aside');
  drawer.id = 'cartDrawer';
  drawer.className = 'cart-drawer';
  drawer.innerHTML = `
    <div class="cart-head">
      <h3>Your Cart 🛒</h3>
      <button onclick="toggleCart()" class="cart-close-btn">✕</button>
    </div>
    <div class="cart-body" id="cartBody"></div>
    <div class="cart-foot" id="cartFoot"></div>`;
  document.body.appendChild(drawer);
  updateCartUI();
}

// ════════════════════════════════
//   7. PRODUCT DETAIL MODAL
// ════════════════════════════════
function openModal(id) {
  const p = products.find(x => x.id === id);
  if (!p) return;

  // Remove existing modal
  const existing = document.getElementById('productModal');
  if (existing) existing.remove();

  const modal = document.createElement('div');
  modal.id = 'productModal';
  modal.className = 'modal-overlay';
  modal.innerHTML = `
    <div class="modal-box">
      <button class="modal-close" onclick="closeModal()">✕</button>

      <div class="modal-img-wrap">
        <img src="${p.image}" alt="${p.name}">
        ${p.badge ? `<span class="modal-badge ${p.badgeClass}">${p.badge}</span>` : ''}
      </div>

      <div class="modal-details">
        <div class="modal-cat">${p.category}</div>
        <h2 class="modal-title">${p.name}</h2>

        <div class="modal-stars">
          ${p.stars} <span>(${p.reviews} reviews)</span>
        </div>

        <div class="modal-price-row">
          <span class="modal-price">${formatPrice(p.price)}</span>
          ${p.oldPrice ? `<span class="modal-old">${formatPrice(p.oldPrice)}</span>` : ''}
          <span class="modal-stock">✓ In Stock</span>
        </div>

        <p class="modal-desc">${p.fullDesc}</p>

        <div class="modal-specs">
          ${p.specs.map(s => `<span class="modal-spec">${s}</span>`).join('')}
        </div>

        <div class="modal-qty-row">
          <span class="modal-qty-label">Quantity</span>
          <div class="modal-qty">
            <button onclick="changeModalQty(-1)">−</button>
            <span id="modalQtyNum">1</span>
            <button onclick="changeModalQty(+1)">+</button>
          </div>
        </div>

        <div class="modal-btns">
          <button class="modal-atc" onclick="addFromModal(${p.id})">
            🛒 Add to Cart
          </button>
          <a class="modal-wa"
             href="${buildWaLink(`Hi! I'm interested in:\n*${p.name}*\nPrice: ${formatPrice(p.price)}\n\nPlease confirm availability 🌍`)}"
             target="_blank">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
            Order on WhatsApp
          </a>
        </div>
      </div>
    </div>`;

  document.body.appendChild(modal);
  setTimeout(() => modal.classList.add('open'), 10);
  document.body.style.overflow = 'hidden';

  // Close on backdrop click
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });
}

function closeModal() {
  const modal = document.getElementById('productModal');
  if (modal) {
    modal.classList.remove('open');
    setTimeout(() => modal.remove(), 300);
  }
  document.body.style.overflow = '';
}

let modalQty = 1;

function changeModalQty(delta) {
  modalQty = Math.max(1, modalQty + delta);
  const el = document.getElementById('modalQtyNum');
  if (el) el.textContent = modalQty;
}

function addFromModal(id) {
  addToCart(id, modalQty);
  closeModal();
  modalQty = 1;
}

// ════════════════════════════════
//   8. HAMBURGER MENU
// ════════════════════════════════
function setupHamburger() {
  const nav = document.querySelector('nav');
  if (!nav) return;

  // Create hamburger button
  const hamburger = document.createElement('button');
  hamburger.className = 'hamburger';
  hamburger.id = 'hamburger';
  hamburger.setAttribute('aria-label', 'Open menu');
  hamburger.innerHTML = `
    <span></span>
    <span></span>
    <span></span>`;

  // Create mobile menu overlay
  const mobileMenu = document.createElement('div');
  mobileMenu.id = 'mobileMenu';
  mobileMenu.className = 'mobile-menu';
  mobileMenu.innerHTML = `
    <button class="mobile-menu-close" onclick="closeMobileMenu()">✕</button>
    <div class="mobile-menu-logo">Glamour Wigs</div>
    <a href="#about"    onclick="closeMobileMenu()">About</a>
    <a href="#service"  onclick="closeMobileMenu()">Our Story</a>
    <a href="#collection" onclick="closeMobileMenu()">Collection</a>
    <a href="#review"   onclick="closeMobileMenu()">Reviews</a>
    <a href="https://wa.me/2348027626795" target="_blank" class="mobile-wa-link">
      💬 WhatsApp Us
    </a>`;

  const menuOverlay = document.createElement('div');
  menuOverlay.id = 'menuOverlay';
  menuOverlay.className = 'menu-overlay';
  menuOverlay.onclick = closeMobileMenu;

  nav.insertBefore(hamburger, nav.firstChild);
  document.body.appendChild(menuOverlay);
  document.body.appendChild(mobileMenu);

  hamburger.addEventListener('click', toggleMobileMenu);
}

function toggleMobileMenu() {
  const menu = document.getElementById('mobileMenu');
  const overlay = document.getElementById('menuOverlay');
  const hamburger = document.getElementById('hamburger');
  const isOpen = menu.classList.contains('open');

  menu.classList.toggle('open', !isOpen);
  overlay.classList.toggle('open', !isOpen);
  hamburger.classList.toggle('active', !isOpen);
  document.body.style.overflow = isOpen ? '' : 'hidden';
}

function closeMobileMenu() {
  const menu = document.getElementById('mobileMenu');
  const overlay = document.getElementById('menuOverlay');
  const hamburger = document.getElementById('hamburger');
  if (menu) menu.classList.remove('open');
  if (overlay) overlay.classList.remove('open');
  if (hamburger) hamburger.classList.remove('active');
  document.body.style.overflow = '';
}

// ════════════════════════════════
//   9. TOAST NOTIFICATION
// ════════════════════════════════
function showToast(msg) {
  let toast = document.getElementById('glamToast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'glamToast';
    toast.className = 'glam-toast';
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toast._t);
  toast._t = setTimeout(() => toast.classList.remove('show'), 2800);
}

// ════════════════════════════════
//   10. KEYBOARD & SCROLL
// ════════════════════════════════
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeModal();
    closeMobileMenu();
    const drawer = document.getElementById('cartDrawer');
    if (drawer && drawer.classList.contains('open')) toggleCart();
  }
});

// Sticky nav shadow on scroll
window.addEventListener('scroll', () => {
  const nav = document.querySelector('nav');
  if (nav) nav.classList.toggle('scrolled', window.scrollY > 40);
});

// Build cart drawer on load
document.addEventListener('DOMContentLoaded', buildCartDrawer);