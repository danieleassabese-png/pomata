// 1. STATO DEL CARRELLO (persistito in localStorage tra le pagine)
let cart = [];
try {
    cart = JSON.parse(localStorage.getItem('pomata-cart')) || [];
} catch (e) {
    cart = [];
}

function saveCart() {
    try {
        localStorage.setItem('pomata-cart', JSON.stringify(cart));
    } catch (e) { /* storage non disponibile, pazienza */ }
}

// 2. ELEMENTI HTML (creati da layout.js)
const cartDrawer = document.getElementById('cart-drawer');
const cartOverlay = document.getElementById('cart-overlay');
const openCartBtns = document.querySelectorAll('.open-cart-trigger');
const closeCartBtn = document.getElementById('close-cart');
const cartItemsContainer = document.getElementById('cart-items-container');
const cartTotalElement = document.getElementById('cart-total');

// 3. APERTURA/CHIUSURA CARRELLO
const openCart = () => {
    cartDrawer.classList.add('open');
    cartOverlay.classList.add('show');
};

const closeCart = () => {
    cartDrawer.classList.remove('open');
    cartOverlay.classList.remove('show');
};

openCartBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.preventDefault();
        closeMenu();
        openCart();
    });
});

closeCartBtn.addEventListener('click', closeCart);
cartOverlay.addEventListener('click', closeCart);

// 4. VISTA DEL CARRELLO
function escapeHTML(str) {
    return String(str).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
}

function renderCart() {
    openCartBtns.forEach(btn => btn.innerText = `Carrello (${cart.length})`);

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p class="empty-msg">Il tuo carrello è vuoto.</p>';
        cartTotalElement.innerText = '€0.00';
        return;
    }

    cartItemsContainer.innerHTML = cart.map((item, index) => `
    <div class="cart-item">
        <div>
            <strong>${escapeHTML(item.name)}</strong>
            <span class="cart-item-size">Taglia ${escapeHTML(item.size)}</span>
        </div>
        <div class="cart-item-right">
            <span>€${parseFloat(item.price).toFixed(2)}</span>
            <button onclick="removeFromCart(${index})" class="cart-remove-btn" title="Rimuovi">
                <svg width="10" height="10" viewBox="0 0 10 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M1 1L9 9M9 1L1 9" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/>
                </svg>
            </button>
        </div>
    </div>
`).join('');

    const total = cart.reduce((sum, item) => sum + parseFloat(item.price), 0);
    cartTotalElement.innerText = `€${total.toFixed(2)}`;
}

// 5. AGGIUNTA / RIMOZIONE
function addToCart(name, price, size, button) {
    cart.push({ name, price, size });
    saveCart();
    renderCart();
    showToast(`${name} (${size}) aggiunta al carrello`);
    if (button) {
        button.classList.add('added');
        setTimeout(() => button.classList.remove('added'), 600);
    }
}

window.removeFromCart = (index) => {
    cart.splice(index, 1);
    saveCart();
    renderCart();
};

// 6. TOAST DI CONFERMA
let toastTimeout;
function showToast(message) {
    let toast = document.getElementById('cart-toast');
    if (!toast) {
        toast = document.createElement('div');
        toast.id = 'cart-toast';
        toast.className = 'cart-toast';
        document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => toast.classList.remove('show'), 2200);
}

// 7. POP-UP RICHIESTA DISPONIBILITÀ
const bottone = document.querySelector('.order-btn');
const popup = document.querySelector('.overlay-info');
const closePopup = document.querySelector('#close-modal');
const modalTotalInput = document.getElementById('modal-total-input');
const totalInfo = document.getElementById('total-info');
const orderForm = document.getElementById('order-from');

if (bottone) {
    bottone.addEventListener('click', function () {
        if (cart.length === 0) {
            showToast('Il carrello è vuoto: aggiungi un capo prima di richiedere disponibilità.');
            return;
        }

        const total = cart.reduce((sum, item) => sum + parseFloat(item.price), 0);
        const summary = cart.map(item => `${item.name} (Taglia ${item.size}) - €${parseFloat(item.price).toFixed(2)}`).join('\n');

        if (totalInfo) totalInfo.innerText = `€${total.toFixed(2)}`;
        if (modalTotalInput) modalTotalInput.value = `€${total.toFixed(2)}`;

        let itemsInput = document.getElementById('modal-items-input');
        if (!itemsInput && orderForm) {
            itemsInput = document.createElement('input');
            itemsInput.type = 'hidden';
            itemsInput.name = 'Prodotti';
            itemsInput.id = 'modal-items-input';
            orderForm.appendChild(itemsInput);
        }
        if (itemsInput) itemsInput.value = summary;

        popup.classList.add('show');
        closeCart();
    });
}

if (closePopup) {
    closePopup.addEventListener('click', () => popup.classList.remove('show'));
}
if (popup) {
    popup.addEventListener('click', (e) => {
        if (e.target === popup) popup.classList.remove('show');
    });
}

// 8. MENU MOBILE
const menuToggle = document.getElementById('menu-toggle');
const mobileMenu = document.getElementById('mobile-menu');
const menuOverlay = document.getElementById('menu-overlay');

function closeMenu() {
    if (!mobileMenu) return;
    mobileMenu.classList.remove('open');
    menuToggle.classList.remove('open');
    menuOverlay.classList.remove('show');
}

if (menuToggle && mobileMenu && menuOverlay) {
    menuToggle.addEventListener('click', () => {
        const isOpen = mobileMenu.classList.toggle('open');
        menuToggle.classList.toggle('open', isOpen);
        menuOverlay.classList.toggle('show', isOpen);
    });
    menuOverlay.addEventListener('click', closeMenu);
    mobileMenu.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
}

document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    closeCart();
    closeMenu();
    if (popup) popup.classList.remove('show');
});

// 9. LISTE PRODOTTI (pagine Felpe / T-shirt)
function renderCategory(containerId, category) {
    const container = document.getElementById(containerId);
    if (!container) return;
    const list = PRODUCTS.filter(p => p.category === category);
    if (list.length === 0) {
        container.classList.add('is-empty');
        container.innerHTML = `
        <div class="empty-state">
            <span class="eyebrow">In arrivo</span>
            <h3>Stiamo preparando la nuova collezione.</h3>
            <p>Le ${category === 'tshirt' ? 't-shirt' : 'felpe'} arrivano presto. Nel frattempo dai un'occhiata alle altre proposte.</p>
            <a class="pill" href="${category === 'tshirt' ? 'felpe.html' : 't-shirt.html'}">Vedi le ${category === 'tshirt' ? 'felpe' : 't-shirt'}</a>
        </div>`;
        return;
    }
    renderProducts(containerId, list);
}

// 10. LOOK-BOOK
function renderLookbook(containerId) {
    const container = document.getElementById(containerId);
    if (!container || typeof LOOKBOOK === 'undefined') return;
    container.innerHTML = LOOKBOOK.map((look, i) => {
        const product = look.product ? PRODUCTS.find(p => p.id === look.product) : null;
        const tag = product ? 'a' : 'div';
        const href = product ? ` href="${productUrl(product)}"` : '';
        return `
        <${tag} class="product-card look-card"${href}>
            <div class="product-image">
                <img src="${IMG_PREFIX}${look.img}" alt="${escapeAttr(look.title)}" loading="lazy"${look.position ? ` style="object-position:${look.position}"` : ''}>
            </div>
            <div class="product-info">
                <span class="brand-name">Look ${String(i + 1).padStart(2, '0')}</span>
                <h3>${look.title}</h3>
                <p>${product ? 'Vedi il capo &rarr;' : 'POMATA Clothing'}</p>
            </div>
        </${tag}>`;
    }).join('');
}

// 11. PAGINA DETTAGLIO PRODOTTO
function renderProductDetail() {
    const root = document.getElementById('product-detail');
    if (!root) return;

    const id = new URLSearchParams(window.location.search).get('id');
    const p = PRODUCTS.find(x => x.id === id);
    if (!p) {
        window.location.replace('felpe.html');
        return;
    }

    const isTee = p.category === 'tshirt';
    const label = CATEGORY_LABEL[p.category] || '';
    const safeName = escapeAttr(p.name);
    document.title = `${p.name} | POMATA CLOTHING`;

    // Hero
    const heroTitle = document.getElementById('detail-hero-title');
    const heroSub = document.getElementById('detail-hero-sub');
    if (heroTitle) heroTitle.textContent = isTee ? 'T-shirt' : 'Felpe';
    if (heroSub) heroSub.textContent = p.name;

    const images = [p.front, p.back].filter(Boolean);
    const backLink = isTee ? 't-shirt.html' : 'felpe.html';

    const sizes = p.sizes.map(s =>
        `<button type="button" class="size-btn" data-size="${s}">${s}</button>`
    ).join('');

    const infoHTML = `
        <div class="detail-info">
            <span class="eyebrow">Descrizione</span>
            ${p.description.map(par => `<p>${par}</p>`).join('')}
            <div class="detail-price">&euro;${p.price.toFixed(2)}</div>
            <span class="eyebrow">Taglia</span>
            <div class="size-list" role="group" aria-label="Scegli la taglia">${sizes}</div>
            <button type="button" class="pill pill-dark add-detail-btn">Aggiungi al carrello</button>
            <a class="back-link" href="${backLink}">&larr; Torna alle ${isTee ? 't-shirt' : 'felpe'}</a>
        </div>`;

    const mainImageHTML = `
        <div class="detail-main-image">
            ${p.badge ? `<span class="product-badge">${p.badge}</span>` : ''}
            <img id="detail-main-img" src="${IMG_PREFIX}${p.front}" alt="${safeName}">
        </div>`;

    const thumbsHTML = `
        <div class="thumbs">
            ${images.map((img, i) => `
            <button type="button" class="thumb${i === 0 ? ' active' : ''}" data-img="${IMG_PREFIX}${img}" aria-label="Mostra foto ${i + 1}">
                <img src="${IMG_PREFIX}${img}" alt="" loading="lazy">
            </button>`).join('')}
            <a class="thumb thumb-link" href="look-book.html">
                <img src="${IMG_PREFIX}images/banner.png" alt="" loading="lazy">
                <span>Guarda il Look-Book</span>
            </a>
        </div>`;

    const featureHTML = `
        <section class="feature-band">
            <div class="feature-card">
                <img src="${IMG_PREFIX}${p.back || p.front}" alt="${safeName} - dettaglio" loading="lazy">
                <div class="feature-text">
                    <h2 class="rule-title"><span>${p.detailTitle || 'Dettagli'}</span></h2>
                    <p>${p.detailText || ''}</p>
                    <p class="muted">Taglie disponibili: ${p.sizes.join(' · ')}</p>
                </div>
            </div>
        </section>`;

    const titleHTML = `
        <div class="section-title">
            <div class="section-title-text">
                <h2>${p.name}</h2>
                <p>${label} &middot; POMATA Clothing</p>
            </div>
            <span class="section-rule"></span>
        </div>`;

    if (isTee) {
        root.innerHTML = `
        <section class="container section">
            ${titleHTML}
            <div class="detail-grid detail-grid--tee">
                <div>
                    ${mainImageHTML}
                    ${thumbsHTML}
                </div>
                ${infoHTML}
            </div>
        </section>
        ${featureHTML}`;
    } else {
        root.innerHTML = `
        <section class="container section">
            ${titleHTML}
            <div class="detail-grid detail-grid--felpa">
                ${infoHTML}
                ${mainImageHTML}
            </div>
        </section>
        ${featureHTML}
        <section class="container section section-tight">
            ${thumbsHTML}
        </section>`;
    }

    // Selezione taglia
    let selectedSize = null;
    root.querySelectorAll('.size-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            root.querySelectorAll('.size-btn').forEach(b => b.classList.remove('selected'));
            btn.classList.add('selected');
            selectedSize = btn.dataset.size;
        });
    });

    root.querySelector('.add-detail-btn').addEventListener('click', (e) => {
        if (!selectedSize) {
            showToast('Scegli prima una taglia.');
            root.querySelector('.size-list').classList.add('shake');
            setTimeout(() => root.querySelector('.size-list').classList.remove('shake'), 400);
            return;
        }
        addToCart(p.name, p.price.toFixed(2), selectedSize, e.currentTarget);
    });

    // Galleria
    const mainImg = document.getElementById('detail-main-img');
    root.querySelectorAll('.thumb[data-img]').forEach(t => {
        t.addEventListener('click', () => {
            mainImg.src = t.dataset.img;
            root.querySelectorAll('.thumb').forEach(x => x.classList.remove('active'));
            t.classList.add('active');
            if (window.innerWidth < 800) mainImg.scrollIntoView({ behavior: 'smooth', block: 'center' });
        });
    });
}

// 12. RENDER INIZIALE
renderCart();
if (typeof PRODUCTS !== 'undefined') {
    renderCategory('felpe-grid', 'felpe');
    renderCategory('tshirt-grid', 'tshirt');
    renderLookbook('lookbook-grid');
    renderProductDetail();
}
