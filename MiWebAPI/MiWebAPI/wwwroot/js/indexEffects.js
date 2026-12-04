(function () {
    // 1. Parallax del Hero
    const track = document.getElementById('cinemaTrack');
    const bg = document.getElementById('cinemaBg');
    const copy = document.getElementById('cinemaCopy');
    const reveal = document.getElementById('cinemaReveal');
    const maskedWrap = document.getElementById('maskedWrap');
    const maskedBrand = document.getElementById('maskedBrand');
    const scrollHint = document.getElementById('scrollHint');

    function actualizarParallax() {
        if (!track) return;
        const rect = track.getBoundingClientRect();
        const scrollable = track.offsetHeight - window.innerHeight;
        if (scrollable <= 0) return;

        const progress = Math.min(Math.max(-rect.top / scrollable, 0), 1);

        const fase1 = Math.min(progress / 0.5, 1);
        bg.style.transform = `scale(${1 + fase1 * 0.14})`;
        copy.style.transform = `translateY(${-fase1 * 70}px) scale(${1 - fase1 * 0.05})`;
        copy.style.opacity = `${Math.max(0, 1 - fase1 * 1.3)}`;
        scrollHint.style.opacity = `${Math.max(0, 1 - fase1 * 3)}`;

        const fase2 = Math.min(Math.max((progress - 0.35) / 0.45, 0), 1);
        reveal.style.opacity = `${fase2}`;
        maskedWrap.style.transform = `scale(${0.86 + fase2 * 0.16})`;
        maskedBrand.style.backgroundPosition = `center ${45 + fase2 * 18}%`;
    }

    window.addEventListener('scroll', actualizarParallax, { passive: true });
    window.addEventListener('resize', actualizarParallax);
    actualizarParallax();

    // 2. Pausa táctil del Carrusel de Especialidades
    const carrusel = document.getElementById('carruselEspecialidades');
    if (carrusel) {
        carrusel.addEventListener('touchstart', () => carrusel.classList.add('is-paused'), { passive: true });
        carrusel.addEventListener('touchend', () => carrusel.classList.remove('is-paused'));
    }

    // 3. Paginación + Aparición progresiva repetible de Especialistas (generados por home.js)
    const listaMedicos = document.getElementById('listaMedicos');
    const paginacionNav = document.getElementById('paginacionMedicos');
    const POR_PAGINA = 3;
    let paginaActual = 1;
    let primerMedicoFirma = '';

    if (listaMedicos && paginacionNav) {
        const revealObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                } else {
                    entry.target.classList.remove('is-visible');
                }
            });
        }, { threshold: 0.12 });

        function renderizarPagina(hacerScroll = false) {
            const cards = Array.from(listaMedicos.querySelectorAll('.vg-doctor-card'));
            const total = cards.length;

            if (total === 0) {
                paginacionNav.classList.add('d-none');
                paginacionNav.innerHTML = '';
                return;
            }

            const totalPaginas = Math.ceil(total / POR_PAGINA);
            if (paginaActual > totalPaginas) paginaActual = totalPaginas;
            if (paginaActual < 1) paginaActual = 1;

            const inicio = (paginaActual - 1) * POR_PAGINA;
            const fin = inicio + POR_PAGINA;

            cards.forEach((card, index) => {
                if (!card.classList.contains('vg-card-reveal')) {
                    card.classList.add('vg-card-reveal');
                }

                if (index >= inicio && index < fin) {
                    card.classList.remove('vg-page-hidden');
                    card.classList.remove('is-visible');
                    revealObserver.observe(card);
                } else {
                    card.classList.add('vg-page-hidden');
                    card.classList.remove('is-visible');
                    revealObserver.unobserve(card);
                }
            });

            if (totalPaginas <= 1) {
                paginacionNav.classList.add('d-none');
                paginacionNav.innerHTML = '';
                return;
            }

            paginacionNav.classList.remove('d-none');
            paginacionNav.innerHTML = '';

            // Botón Anterior
            const btnPrev = document.createElement('button');
            btnPrev.type = 'button';
            btnPrev.className = 'vg-glass-btn vg-glass-light vg-page-btn';
            btnPrev.textContent = '← Anterior';
            btnPrev.disabled = paginaActual === 1;
            btnPrev.addEventListener('click', () => {
                paginaActual--;
                renderizarPagina(true);
            });
            paginacionNav.appendChild(btnPrev);

            // Botones numéricos
            for (let i = 1; i <= totalPaginas; i++) {
                const btnNum = document.createElement('button');
                btnNum.type = 'button';
                btnNum.className = i === paginaActual
                    ? 'vg-glass-btn vg-glass-green vg-page-btn'
                    : 'vg-glass-btn vg-glass-light vg-page-btn';
                btnNum.textContent = i;
                btnNum.setAttribute('aria-current', i === paginaActual ? 'page' : 'false');
                btnNum.addEventListener('click', () => {
                    paginaActual = i;
                    renderizarPagina(true);
                });
                paginacionNav.appendChild(btnNum);
            }

            // Botón Siguiente
            const btnNext = document.createElement('button');
            btnNext.type = 'button';
            btnNext.className = 'vg-glass-btn vg-glass-light vg-page-btn';
            btnNext.textContent = 'Siguiente →';
            btnNext.disabled = paginaActual === totalPaginas;
            btnNext.addEventListener('click', () => {
                paginaActual++;
                renderizarPagina(true);
            });
            paginacionNav.appendChild(btnNext);

            // Indicador de página
            const info = document.createElement('span');
            info.className = 'vg-page-info';
            info.textContent = `Página ${paginaActual} de ${totalPaginas}`;
            paginacionNav.appendChild(info);

            if (hacerScroll) {
                const seccion = document.getElementById('medicos');
                if (seccion) {
                    const y = seccion.getBoundingClientRect().top + window.scrollY - 100;
                    window.scrollTo({ top: y, behavior: 'smooth' });
                }
            }
        }

        const mutationObserver = new MutationObserver(() => {
            const primera = listaMedicos.querySelector('.vg-doctor-card');
            const firmaActual = primera ? primera.textContent.trim().slice(0, 60) : '';
            if (firmaActual !== primerMedicoFirma) {
                paginaActual = 1;
                primerMedicoFirma = firmaActual;
            }
            renderizarPagina(false);
        });

        mutationObserver.observe(listaMedicos, { childList: true });
        renderizarPagina(false);
    }
})();