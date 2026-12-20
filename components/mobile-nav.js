/* ==========================================================================
   COMPONENTE INDEPENDIENTE: <esencial-mobile-nav active="inicio|catalogo|nosotros|contacto">
   Barra de navegación inferior fija estilo App móvil (solo visible en celulares).
   ========================================================================== */

class EsencialMobileNav extends HTMLElement {
  connectedCallback() {
    const activePage = this.getAttribute("active") || this.detectPage();

    this.innerHTML = `
      <nav class="mobile-app-bar" aria-label="Navegación móvil estilo app">
        <a href="index.html" class="app-tab ${activePage === "inicio" ? "active" : ""}">
          <span class="app-tab-icon"><i class="fa-solid fa-house"></i></span>
          <span class="app-tab-label">Inicio</span>
        </a>

        <a href="catalogo.html" class="app-tab ${activePage === "catalogo" ? "active" : ""}">
          <span class="app-tab-icon"><i class="fa-solid fa-store"></i></span>
          <span class="app-tab-label">Catálogo</span>
        </a>

        <button type="button" class="app-tab app-tab-cart" id="mobileOpenCartBtn" aria-label="Abrir carrito">
          <span class="app-tab-cart-circle">
            <i class="fa-solid fa-basket-shopping"></i>
            <span class="cart-badge mobile-cart-badge" id="mobileCartBadge">0</span>
          </span>
          <span class="app-tab-label">Carrito</span>
        </button>

        <a href="nosotros.html" class="app-tab ${activePage === "nosotros" ? "active" : ""}">
          <span class="app-tab-icon"><i class="fa-solid fa-heart"></i></span>
          <span class="app-tab-label">Nosotros</span>
        </a>

        <a href="contacto.html" class="app-tab ${activePage === "contacto" ? "active" : ""}">
          <span class="app-tab-icon"><i class="fa-solid fa-headset"></i></span>
          <span class="app-tab-label">Contacto</span>
        </a>
      </nav>
    `;
  }

  detectPage() {
    const path = (window.location.pathname || "").toLowerCase();
    if (path.includes("catalogo")) return "catalogo";
    if (path.includes("nosotros")) return "nosotros";
    if (path.includes("contacto")) return "contacto";
    return "inicio";
  }
}

customElements.define("esencial-mobile-nav", EsencialMobileNav);
