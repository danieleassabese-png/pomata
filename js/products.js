// Catalogo prodotti — un unico posto da aggiornare quando arrivano nuove foto/capi.
//
// category: 'felpe' oppure 'tshirt' (decide in quale lista compare e il layout della pagina dettaglio)
// description: paragrafi della descrizione nella pagina dettaglio
// detailTitle / detailText: testo del riquadro bianco nella pagina dettaglio
const PRODUCTS = [
    {
        id: 'fiore',
        category: 'felpe',
        name: 'Felpa "Nel Fiore dei Miei Drammi"',
        price: 20.00,
        badge: 'Best seller',
        front: 'images/fekpa-fiore-front.webp',
        back: 'images/felpa-fiore-back.webp',
        sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
        description: [
            'Una felpa per chi i drammi li indossa con stile. La grafica nasce da un disegno fatto a mano e viene stampata con cura, pezzo per pezzo.',
            'Prodotta in piccoli lotti: quando finisce, finisce.'
        ],
        detailTitle: 'La grafica sul retro',
        detailText: 'Il cuore della felpa è dietro: la stampa sul retro racconta il drama quotidiano con un tocco ironico. Davanti resta pulita, per abbinarla a tutto.'
    },
    {
        id: 'bere',
        category: 'felpe',
        name: 'Felpa "Ti Voglio Bere"',
        price: 20.00,
        badge: 'Nuovo',
        front: 'images/felpa-bere-fontr.webp',
        back: 'images/felpa-bere-back.webp',
        sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
        description: [
            'Per le serate che iniziano con un brindisi e finiscono chissà dove. Grafica originale POMATA, stampata con cura.',
            'Prodotta in piccoli lotti: quando finisce, finisce.'
        ],
        detailTitle: 'La grafica sul retro',
        detailText: 'Il messaggio è dietro, ben in vista: una dichiarazione d\'amore per le occasioni giuste. Davanti resta essenziale.'
    }
    // Esempio t-shirt (togli i // per attivarla quando hai le foto):
    // {
    //     id: 'tee-logo',
    //     category: 'tshirt',
    //     name: 'T-shirt "Logo"',
    //     price: 15.00,
    //     front: 'images/tee-logo-front.webp',
    //     back: 'images/tee-logo-back.webp',
    //     sizes: ['S', 'M', 'L', 'XL'],
    //     description: ['Descrizione della t-shirt.'],
    //     detailTitle: 'Dettagli',
    //     detailText: 'Testo dei dettagli.'
    // }
];

// Foto del Look-Book. "product" (facoltativo) collega la foto alla pagina del capo.
const LOOKBOOK = [
    { img: 'images/banner.png', title: 'Dietro le quinte', position: 'center 40%' },
    { img: 'images/felpa-fiore-back.webp', title: 'Nel Fiore dei Miei Drammi', product: 'fiore' },
    { img: 'images/felpa-bere-back.webp', title: 'Ti Voglio Bere', product: 'bere' },
    { img: 'images/fekpa-fiore-front.webp', title: 'Nel Fiore — fronte', product: 'fiore' },
    { img: 'images/felpa-bere-fontr.webp', title: 'Ti Voglio Bere — fronte', product: 'bere' },
    { img: 'images/banner.png', title: 'La t-shirt POMATA', position: '62% 30%' }
];

// Nelle pagine dentro /pages/ le immagini vanno risolte con "../"
const IN_PAGES = window.location.pathname.includes('/pages/');
const IMG_PREFIX = IN_PAGES ? '../' : '';
const PAGES_PREFIX = IN_PAGES ? '' : 'pages/';

const CATEGORY_LABEL = { felpe: 'Felpa', tshirt: 'T-shirt' };

function escapeAttr(str) {
    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/"/g, '&quot;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');
}

function productUrl(p) {
    return `${PAGES_PREFIX}prodotto.html?id=${encodeURIComponent(p.id)}`;
}

function productCardHTML(p) {
    const safeName = escapeAttr(p.name);
    return `
    <a class="product-card" href="${productUrl(p)}">
        <div class="product-image">
            ${p.badge ? `<span class="product-badge">${p.badge}</span>` : ''}
            <img src="${IMG_PREFIX}${p.front}" alt="${safeName} - fronte" class="img-main" loading="lazy">
            ${p.back ? `<img src="${IMG_PREFIX}${p.back}" alt="${safeName} - retro" class="img-hover" loading="lazy">` : ''}
        </div>
        <div class="product-info">
            <span class="brand-name">POMATA &middot; ${CATEGORY_LABEL[p.category] || ''}</span>
            <h3>${p.name}</h3>
            <p>&euro;${p.price.toFixed(2)}</p>
        </div>
    </a>`;
}

function renderProducts(containerId, list) {
    const container = document.getElementById(containerId);
    if (!container) return;
    container.innerHTML = list.map(productCardHTML).join('');
}
