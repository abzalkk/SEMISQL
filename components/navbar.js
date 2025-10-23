class CustomNavbar extends HTMLElement {
    connectedCallback() {
        this.attachShadow({ mode: 'open' });
        this.shadowRoot.innerHTML = `
            <style>
                nav {
                    background: white;
                    box-shadow: 0 1px 3px rgba(0,0,0,0.1);
                    padding: 1rem 2rem;
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    position: sticky;
                    top: 0;
                    z-index: 50;
                }
                .logo {
                    color: #2563eb;
                    font-weight: bold;
                    font-size: 1.5rem;
                    display: flex;
                    align-items: center;
                    gap: 0.5rem;
                }
                .logo-icon {
                    color: #7c3aed;
                }
                .nav-links {
                    display: flex;
                    gap: 1.5rem;
                    list-style: none;
                    margin: 0;
                    padding: 0;
                }
                .nav-links a {
                    color: #4b5563;
                    text-decoration: none;
                    font-weight: 500;
                    transition: color 0.2s;
                }
                .nav-links a:hover {
                    color: #2563eb;
                }
                .mobile-menu-btn {
                    display: none;
                    background: none;
                    border: none;
                    color: #4b5563;
                    cursor: pointer;
                }
                .mobile-menu {
                    display: none;
                    position: absolute;
                    top: 100%;
                    left: 0;
                    right: 0;
                    background: white;
                    padding: 1rem;
                    box-shadow: 0 4px 6px rgba(0,0,0,0.1);
                }
                .mobile-menu.open {
                    display: block;
                }
                .mobile-links {
                    list-style: none;
                    padding: 0;
                    margin: 0;
                }
                .mobile-links li {
                    padding: 0.75rem 0;
                }
                .mobile-links a {
                    color: #4b5563;
                    text-decoration: none;
                    font-weight: 500;
                    display: block;
                }
                @media (max-width: 768px) {
                    .nav-links {
                        display: none;
                    }
                    .mobile-menu-btn {
                        display: block;
                    }
                }
            </style>
            <nav>
                <a href="/" class="logo">
                    <i data-feather="truck" class="logo-icon"></i>
                    UzbekTruckHub
                </a>
                <ul class="nav-links">
                    <li><a href="/">Home</a></li>
                    <li><a href="/features.html">Features</a></li>
                    <li><a href="/pricing.html">Pricing</a></li>
                    <li><a href="/contact.html">Contact</a></li>
                </ul>
                <button class="mobile-menu-btn" onclick="toggleMobileMenu()">
                    <i data-feather="menu"></i>
                </button>
                <div class="mobile-menu hidden" id="mobileMenu">
                    <ul class="mobile-links">
                        <li><a href="/">Home</a></li>
                        <li><a href="/features.html">Features</a></li>
                        <li><a href="/pricing.html">Pricing</a></li>
                        <li><a href="/contact.html">Contact</a></li>
                    </ul>
                </div>
            </nav>
        `;
    }
}
customElements.define('custom-navbar', CustomNavbar);