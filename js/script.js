// 1. STATO DEL CARRELLO (La memoria)
let cart = [];

// 2. ELEMENTI HTML
const cartDrawer = document.getElementById('cart-drawer');
const cartOverlay = document.getElementById('cart-overlay');
const openCartBtn = document.getElementById('open-cart-link'); 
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

openCartBtn.addEventListener('click', (e) => {
    e.preventDefault();
    openCart();
});

closeCartBtn.addEventListener('click', closeCart);
cartOverlay.addEventListener('click', closeCart);

// 4. FUNZIONE PER AGGIORNARE LA VISTA DEL CARRELLO
function renderCart() {
    // Se il carrello è vuoto
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p class="empty-msg">Il tuo carrello è vuoto.</p>';
        cartTotalElement.innerText = '€0.00';
        openCartBtn.innerText = `Carrello (0)`;
        return;
    }

    // Se ci sono prodotti, li disegniamo
    cartItemsContainer.innerHTML = cart.map((item, index) => `
    <div class="cart-item" style="...">
        <div>
            <strong>${item.name}</strong> (${item.size})
        </div>
        <div style="display: flex; align-items: center; gap: 15px;">
            <span>€${parseFloat(item.price).toFixed(2)}</span>
            
            <button onclick="removeFromCart(${index})" class="cart-remove-btn" title="Rimuovi">
                <svg width="10" height="10" viewBox="0 0 10 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M1 1L9 9M9 1L1 9" stroke="black" stroke-width="1.2" stroke-linecap="round"/>
                </svg>
            </button>
            
        </div>
    </div>
`).join('');

    // Calcolo Totale
    const total = cart.reduce((sum, item) => sum + parseFloat(item.price), 0);
    cartTotalElement.innerText = `€${total.toFixed(2)}`;
    
    // Aggiorno il numero nel menu
    openCartBtn.innerText = `Carrello (${cart.length})`;
}

// 5. FUNZIONE PER AGGIUNGERE ARTICOLI
function addToCart(name, price, size) {
    cart.push({ name, price, size });
    renderCart();
    // Se vuoi che il carrello si apra appena aggiungi, decommenta la riga sotto:
    // openCart(); 
}

// 6. FUNZIONE PER RIMUOVERE ARTICOLI
window.removeFromCart = (index) => {
    cart.splice(index, 1); // Rimuove l'elemento all'indice specificato
    renderCart();
};

// 7. LISTENER SUI BOTTONI DELLE TAGLIE
const sizeButtons = document.querySelectorAll('.add-to-cart-btn');

sizeButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        e.preventDefault();
        
        const name = button.getAttribute('data-name');
        const price = button.getAttribute('data-price');
        const size = button.getAttribute('data-size');

        addToCart(name, price, size);
    });
});