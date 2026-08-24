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

// 2. ELEMENTI HTML
const cartDrawer = document.getElementById('cart-drawer');
const cartOverlay = document.getElementById('cart-overlay');
const openCartBtns = document.querySelectorAll('.open-cart-trigger');
const closeCartBtn = document.getElementById('close-cart');
const cartItemsContainer = document.getElementById('cart-items-container');
const cartTotalElement = document.getElementById('cart-total');

// 3. FUNZIONI DI APERTURA/CHIUSURA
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
        openCart();
    });
});

closeCartBtn.addEventListener('click', closeCart);
cartOverlay.addEventListener('click', closeCart);

// 4. FUNZIONE PER AGGIORNARE LA VISTA DEL CARRELLO
function renderCart() {
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p class="empty-msg">Il tuo carrello è vuoto.</p>';
        cartTotalElement.innerText = '€0.00';
        openCartBtns.forEach(btn => btn.innerText = `Carrello (0)`);
        return;
    }

    cartItemsContainer.innerHTML = cart.map((item, index) => `
    <div class="cart-item">
        <div>
            <strong>${item.name}</strong>
            <span class="cart-item-size">Taglia ${item.size}</span>
        </div>
        <div class="cart-item-right">
            <span>€${parseFloat(item.price).toFixed(2)}</span>
            <button onclick="removeFromCart(${index})" class="cart-remove-btn" title="Rimuovi">
                <svg width="10" height="10" viewBox="0 0 10 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M1 1L9 9M9 1L1 9" stroke="black" stroke-width="1.2" stroke-linecap="round"/>
                </svg>
            </button>
        </div>
    </div>
`).join('');

    const total = cart.reduce((sum, item) => sum + parseFloat(item.price), 0);
    cartTotalElement.innerText = `€${total.toFixed(2)}`;
    openCartBtns.forEach(btn => btn.innerText = `Carrello (${cart.length})`);
}

// 5. FUNZIONE PER AGGIUNGERE ARTICOLI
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

// 6. FUNZIONE PER RIMUOVERE ARTICOLI
window.removeFromCart = (index) => {
    cart.splice(index, 1);
    saveCart();
    renderCart();
};

// 7. LISTENER SUI BOTTONI DELLE TAGLIE (delegato: funziona anche sui prodotti renderizzati via JS)
document.addEventListener('click', (e) => {
    const button = e.target.closest('.add-to-cart-btn');
    if (!button) return;
    e.preventDefault();

    const name = button.getAttribute('data-name');
    const price = button.getAttribute('data-price');
    const size = button.getAttribute('data-size');

    addToCart(name, price, size, button);
});

// 8. TOAST DI CONFERMA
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

// 9. POP-UP RICHIESTA DISPONIBILITÀ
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

        popup.style.display = 'flex';
        closeCart();
    });
}

if (closePopup) {
    closePopup.addEventListener('click', function () {
        popup.style.display = 'none';
    });
}

// 10. MENU MOBILE
const menuToggle = document.getElementById('menu-toggle');
const mobileMenu = document.getElementById('mobile-menu');
const menuOverlay = document.getElementById('menu-overlay');

const closeMenu = () => {
    mobileMenu.classList.remove('open');
    menuToggle.classList.remove('open');
    menuOverlay.classList.remove('show');
};

if (menuToggle && mobileMenu && menuOverlay) {
    menuToggle.addEventListener('click', () => {
        const isOpen = mobileMenu.classList.toggle('open');
        menuToggle.classList.toggle('open', isOpen);
        menuOverlay.classList.toggle('show', isOpen);
    });

    menuOverlay.addEventListener('click', closeMenu);

    mobileMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', closeMenu);
    });
}

// 11. RENDER INIZIALE
renderCart();
if (typeof PRODUCTS !== 'undefined') {
    if (document.getElementById('product-grid')) {
        renderProducts('product-grid', PRODUCTS);
    }
    if (document.getElementById('featured-grid')) {
        renderProducts('featured-grid', PRODUCTS.slice(0, 2));
    }
}
