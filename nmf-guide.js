document.addEventListener('DOMContentLoaded', () => {
    const themeBtn = document.getElementById('guideThemeBtn');
    const expandAllBtn = document.getElementById('expandAllBtn');
    const collapseAllBtn = document.getElementById('collapseAllBtn');
    const chapters = Array.from(document.querySelectorAll('.chapter-drawer'));
    const lightbox = document.getElementById('nmfLightbox');
    const lbImg = document.getElementById('nmfLightboxImg');
    const lbCap = document.getElementById('nmfLightboxCap');
    const lbClose = document.getElementById('nmfLightboxClose');

    try {
        if (localStorage.getItem('gerodot_theme') === 'paper') {
            document.documentElement.setAttribute('data-theme', 'paper');
        }
    } catch {
        // ignore storage restrictions
    }

    themeBtn.addEventListener('click', () => {
        const isPaper = document.documentElement.getAttribute('data-theme') === 'paper';
        if (isPaper) {
            document.documentElement.removeAttribute('data-theme');
            try { localStorage.setItem('gerodot_theme', 'velvet'); } catch {}
        } else {
            document.documentElement.setAttribute('data-theme', 'paper');
            try { localStorage.setItem('gerodot_theme', 'paper'); } catch {}
        }
    });

    expandAllBtn.addEventListener('click', () => {
        chapters.forEach((d) => { d.open = true; });
    });

    collapseAllBtn.addEventListener('click', () => {
        chapters.forEach((d) => { d.open = false; });
    });

    document.querySelectorAll('[data-jump]').forEach((link) => {
        link.addEventListener('click', (e) => {
            const id = link.getAttribute('data-jump');
            const target = document.getElementById(id);
            if (!target) return;
            e.preventDefault();
            target.open = true;
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
    });

    document.querySelectorAll('[data-zoom-src]').forEach((btn) => {
        btn.addEventListener('click', () => {
            lbImg.src = btn.getAttribute('data-zoom-src') || '';
            lbImg.alt = btn.getAttribute('data-zoom-cap') || '';
            lbCap.textContent = btn.getAttribute('data-zoom-cap') || '';
            lightbox.hidden = false;
            document.body.style.overflow = 'hidden';
        });
    });

    function closeLb() {
        lightbox.hidden = true;
        lbImg.src = '';
        document.body.style.overflow = '';
    }

    lbClose.addEventListener('click', closeLb);
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) closeLb();
    });
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !lightbox.hidden) closeLb();
    });
});
