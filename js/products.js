// Catalogo prodotti — un unico posto da aggiornare quando arrivano nuove foto/capi.
const PRODUCTS = [
    {
        id: 'fiore',
        name: 'Felpa "Nel Fiore dei Miei Drammi"',
        price: 20.00,
        badge: 'Best seller',
        front: 'images/fekpa-fiore-front.webp',
        back: 'images/felpa-fiore-back.webp',
        sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL']
    },
    {
        id: 'bere',
        name: 'Felpa "Ti Voglio Bere"',
        price: 20.00,
        badge: 'Nuovo',
        front: 'images/felpa-bere-fontr.webp',
        back: 'images/felpa-bere-back.webp',
        sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL']
    }
];

// Nelle pagine dentro /pages/ le immagini vanno risolte con "../"
const IMG_PREFIX = window.location.pathname.includes('/pages/') ? '../' : '';

function escapeAttr(str) {
    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/"/g, '&quot;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');
}

function productCardHTML(p) {
    const safeName = escapeAttr(p.name);
    const sizeButtons = p.sizes.map(size => `
        <button class="add-to-cart-btn" data-id="${p.id}" data-size="${size}" data-name="${safeName}" data-price="${p.price.toFixed(2)}">${size}</button>
    `).join('');

    return `
    <div class="product-card">
        <div class="product-image">
            ${p.badge ? `<span class="product-badge">${p.badge}</span>` : ''}
            <img src="${IMG_PREFIX}${p.front}" alt="${safeName} - fronte" class="img-main" loading="lazy">
            <img src="${IMG_PREFIX}${p.back}" alt="${safeName} - retro" class="img-hover hover-img" loading="lazy">
            <div class="size-selector">
                ${sizeButtons}
            </div>
        </div>
        <div class="product-info">
            <span class="brand-name">POMATA</span>
            <h3>${p.name}</h3>
            <p>&euro;${p.price.toFixed(2)}</p>
        </div>
    </div>`;
}

function renderProducts(containerId, list) {
    const container = document.getElementById(containerId);
    if (!container) return;
    container.innerHTML = list.map(productCardHTML).join('');
}
