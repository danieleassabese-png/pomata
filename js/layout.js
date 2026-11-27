// Parti comuni a tutte le pagine (header, menu mobile, carrello, modale, marquee, footer).
// Modificale qui una volta sola: vengono inserite automaticamente in ogni pagina.
// Va caricato PRIMA di products.js e script.js.

(function () {
    const inPages = window.location.pathname.includes('/pages/');
    const ROOT = inPages ? '../' : '';
    const PAGES = inPages ? '' : 'pages/';
    const current = document.body.dataset.page || '';

    const links = [
        { id: 'storia', label: 'Storia', href: `${PAGES}storia.html` },
        { id: 'felpe', label: 'Felpe', href: `${PAGES}felpe.html` },
        { id: 'tshirt', label: 'T-shirt', href: `${PAGES}t-shirt.html` },
        { id: 'lookbook', label: 'Look-Book', href: `${PAGES}look-book.html` }
    ];

    const navItems = links.map(l =>
        `<li><a href="${l.href}"${l.id === current ? ' class="active" aria-current="page"' : ''}>${l.label}</a></li>`
    ).join('');

    const header = `
    <header class="site-header">
        <nav class="nav">
            <button id="menu-toggle" class="menu-toggle" aria-label="Apri menu">
                <span></span><span></span><span></span>
            </button>
            <a class="logo" href="${ROOT}index.html" aria-label="POMATA — Home">
                <img src="${ROOT}images/logo/logo.jpeg" alt="POMATA">
            </a>
            <ul class="nav-links">
                ${navItems}
                <li><a href="#" class="open-cart-trigger">Carrello (0)</a></li>
            </ul>
            <a href="#" class="open-cart-trigger nav-cart-mobile">Carrello (0)</a>
        </nav>
    </header>

    <div id="menu-overlay" class="menu-overlay"></div>
    <div id="mobile-menu" class="mobile-menu">
        <ul>
            <li><a href="${ROOT}index.html">Home</a></li>
            ${navItems}
        </ul>
    </div>

    <div id="cart-overlay" class="cart-overlay"></div>
    <div id="cart-drawer" class="cart-drawer">
        <div class="drawer-header">
            <span>CARRELLO</span>
            <button id="close-cart" class="close-btn" aria-label="Chiudi carrello">&times;</button>
        </div>
        <div id="cart-items-container">
            <p class="empty-msg">Il tuo carrello è vuoto.</p>
        </div>
        <div class="drawer-footer">
            <div class="total-section">
                <span>TOTALE</span>
                <span id="cart-total">€0.00</span>
            </div>
            <button class="order-btn">Richiedi disponibilità</button>
        </div>
    </div>`;

    const marquee = `
    <div class="marquee" aria-hidden="true">
        <div class="marquee-track">
            <span>POMATA CLOTHING &mdash; STREETWEAR ITALIANO &mdash; EDIZIONI LIMITATE &mdash; PER OGNI OCCASIONE &mdash;</span>
            <span>POMATA CLOTHING &mdash; STREETWEAR ITALIANO &mdash; EDIZIONI LIMITATE &mdash; PER OGNI OCCASIONE &mdash;</span>
            <span>POMATA CLOTHING &mdash; STREETWEAR ITALIANO &mdash; EDIZIONI LIMITATE &mdash; PER OGNI OCCASIONE &mdash;</span>
            <span>POMATA CLOTHING &mdash; STREETWEAR ITALIANO &mdash; EDIZIONI LIMITATE &mdash; PER OGNI OCCASIONE &mdash;</span>
        </div>
    </div>`;

    // TODO: inserisci i link reali dei tuoi profili social al posto di "#".
    const SOCIAL = {
        instagram: '#',
        tiktok: '#',
        email: '#'
    };

    const footer = `
    <div class="overlay-info">
        <div class="modal-content">
            <button id="close-modal" aria-label="Chiudi">&times;</button>
            <h2>Dati per la richiesta</h2>
            <form id="order-from" action="https://formspree.io/f/xwvwwkng" method="POST">
                <input type="text" name="Nome" placeholder="Nome e Cognome" required>
                <input type="text" name="Indirizzo" placeholder="Indirizzo completo" required>
                <input type="email" name="email" placeholder="Indirizzo Email" required>
                <input type="tel" name="Telefono" placeholder="Cellulare" required>
                <input type="hidden" name="Totale" id="modal-total-input">
                <p>Totale Ordine: <span id="total-info">€0.00</span></p>
                <button type="submit" class="confirm-btn">Invia richiesta</button>
            </form>
        </div>
    </div>

    <footer class="site-footer">
        <div class="footer-top">
            <a href="${ROOT}index.html" class="footer-logo" aria-label="POMATA — Home">
                <img src="${ROOT}images/logo/logo.jpeg" alt="POMATA">
            </a>
            <a class="pill pill-light" href="https://www.google.com/maps/search/Villarosa" target="_blank" rel="noopener">Villarosa</a>
        </div>
        <div class="footer-bottom">
            <div class="footer-meta">
                <ul class="footer-links">
                    ${links.map(l => `<li><a href="${l.href}">${l.label}</a></li>`).join('')}
                </ul>
                <p>&copy; 2026 POMATA Clothing &mdash; Per ogni occasione.</p>
            </div>
            <div class="footer-social">
                <a href="${SOCIAL.instagram}" aria-label="Instagram">
                    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>
                </a>
                <a href="${SOCIAL.tiktok}" aria-label="TikTok">
                    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M16.5 3c.3 2.2 1.7 3.7 3.9 3.9v3a7 7 0 0 1-3.9-1.2v6.1A5.8 5.8 0 1 1 10.7 9v3.1a2.8 2.8 0 1 0 2 2.7V3h3.8z"/></svg>
                </a>
                <a href="${SOCIAL.email}" aria-label="Email">
                    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>
                </a>
            </div>
        </div>
    </footer>`;

    document.body.insertAdjacentHTML('afterbegin', header);

    // Il marquee va subito dopo l'hero (se la pagina ne ha uno)
    const hero = document.querySelector('.hero');
    if (hero) hero.insertAdjacentHTML('afterend', marquee);

    const main = document.querySelector('main');
    if (main) main.insertAdjacentHTML('afterend', footer);
})();
