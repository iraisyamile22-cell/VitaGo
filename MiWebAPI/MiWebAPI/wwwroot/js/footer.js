document.addEventListener("DOMContentLoaded", () => {
    const footerHtml = `
    <footer class="vg-mega-footer">
        <div class="vg-mega-footer-inner">
            <a href="index.html" class="vg-mega-brand" aria-label="vitaGo - Ir al inicio">
                <svg class="vg-mega-logo" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M32 6C17.64 6 6 17.64 6 32C6 46.36 17.64 58 32 58C46.36 58 58 46.36 58 32C58 17.64 46.36 6 32 6ZM44 35.5H35.5V44C35.5 45.93 33.93 47.5 32 47.5C30.07 47.5 28.5 45.93 28.5 44V35.5H20C18.07 35.5 16.5 33.93 16.5 32C16.5 30.07 18.07 28.5 20 28.5H28.5V20C28.5 18.07 30.07 16.5 32 16.5C33.93 16.5 35.5 18.07 35.5 20V28.5H44C45.93 28.5 47.5 30.07 47.5 32C47.5 33.93 45.93 35.5 44 35.5Z" fill="currentColor"/>
                </svg>
                <span class="vg-mega-wordmark" aria-hidden="true">
                    <span class="vg-mega-letter">v</span><span class="vg-mega-letter">i</span><span class="vg-mega-letter">t</span><span class="vg-mega-letter">a</span><span class="vg-mega-letter">G</span><span class="vg-mega-letter">o</span>
                </span>
            </a>

            <div class="vg-mega-divider"></div>

            <nav class="vg-mega-links" aria-label="Enlaces del pie de página">
                <a href="index.html">Inicio</a>
                <a href="index.html#medicos">Doctores</a>
                <a href="index.html#especialidades">Especialidades</a>
                <a href="legal.html#privacidad">Privacidad</a>
                <a href="legal.html#terminos">Términos</a>
                <a href="legal.html#soporte">Soporte</a>
                <a href="legal.html#contacto">Contacto</a>
            </nav>

            <p class="vg-mega-copy">www.vitago.com.mx © 2026 • Encuentra tu especialista y agenda tu cita</p>
        </div>
    </footer>`;

    // Si existe un contenedor #footer-dinamico lo pone ahí; si no, reemplaza el <footer> viejo o lo agrega al final
    const contenedor = document.getElementById("footer-dinamico");
    if (contenedor) {
        contenedor.innerHTML = footerHtml;
    } else {
        const footerViejo = document.querySelector("footer");
        if (footerViejo) footerViejo.remove();
        document.body.insertAdjacentHTML("beforeend", footerHtml);
    }
});