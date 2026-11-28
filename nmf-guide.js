document.addEventListener('DOMContentLoaded', () => {
    const themeBtn = document.getElementById('guideThemeBtn') || document.getElementById('themeToggleBtn');
    const hubView = document.getElementById('guideHubView');
    const screens = Array.from(document.querySelectorAll('[data-ch-screen]'));
    const lightbox = document.getElementById('nmfLightbox');
    const lbImg = document.getElementById('nmfLightboxImg');
    const lbCap = document.getElementById('nmfLightboxCap');
    const lbClose = document.getElementById('nmfLightboxClose');

    try {
        if (localStorage.getItem('gerodot_theme') === 'paper') {
            document.documentElement.setAttribute('data-theme', 'paper');
        }
    } catch {}

    if (themeBtn) {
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
    }

    function renderRoute(chId, pushHistory) {
        const targetScreen = chId ? document.getElementById('screen-ch-' + chId) : null;
        if (targetScreen) {
            if (hubView) hubView.hidden = true;
            screens.forEach((s) => { s.hidden = (s !== targetScreen); });
            if (pushHistory) {
                const url = new URL(window.location.href);
                url.searchParams.set('ch', chId);
                window.history.pushState({ ch: chId }, '', url.toString());
            }
            window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' });
        } else {
            screens.forEach((s) => { s.hidden = true; });
            if (hubView) hubView.hidden = false;
            if (pushHistory) {
                const url = new URL(window.location.href);
                url.searchParams.delete('ch');
                window.history.pushState({ ch: null }, '', url.toString());
            }
            window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' });
        }
    }

    // Initial route check (?ch=1 .. ?ch=12 or ?ch=credits)
    const initParams = new URLSearchParams(window.location.search);
    const initCh = initParams.get('ch');
    if (initCh) {
        renderRoute(initCh, false);
    }

    window.addEventListener('popstate', () => {
        const params = new URLSearchParams(window.location.search);
        renderRoute(params.get('ch'), false);
    });

    function openLb(src, cap) {
        if (!lightbox || !lbImg || !src) return;
        lbImg.src = src;
        lbImg.alt = cap || '';
        if (lbCap) lbCap.textContent = cap || '';
        lightbox.hidden = false;
        document.body.style.overflow = 'hidden';
    }

    function closeLb() {
        if (!lightbox || !lbImg) return;
        lightbox.hidden = true;
        lbImg.src = '';
        document.body.style.overflow = '';
    }

    document.addEventListener('click', (e) => {
        // 1. Lightbox trigger (works on BOTH the image AND the "Открыть крупно" button!)
        const zoomBtn = e.target.closest('[data-zoom-src]');
        if (zoomBtn) {
            e.preventDefault();
            openLb(
                zoomBtn.getAttribute('data-zoom-src') || '',
                zoomBtn.getAttribute('data-zoom-cap') || ''
            );
            return;
        }

        // 2. Open single chapter in dedicated reader window (allow Ctrl/Cmd/middle click for new browser tab too!)
        const openChLink = e.target.closest('[data-open-ch]');
        if (openChLink && !e.ctrlKey && !e.metaKey && !e.shiftKey && e.button === 0) {
            e.preventDefault();
            renderRoute(openChLink.getAttribute('data-open-ch'), true);
            return;
        }

        // 3. Back to TOC
        const backToc = e.target.closest('[data-back-toc]');
        if (backToc && !e.ctrlKey && !e.metaKey && !e.shiftKey && e.button === 0) {
            e.preventDefault();
            renderRoute(null, true);
            return;
        }

        // 4. Language switch preserving active ?ch=...
        const langSw = e.target.closest('[data-guide-lang-switch]');
        if (langSw && !e.ctrlKey && !e.metaKey && !e.shiftKey && e.button === 0) {
            e.preventDefault();
            const targetFile = langSw.getAttribute('data-guide-lang-switch');
            const nextLang = targetFile.includes('-en.') ? 'en' : 'ru';
            try { localStorage.setItem('gerodot_lang', nextLang); } catch {}
            const curCh = new URLSearchParams(window.location.search).get('ch');
            window.location.href = curCh ? `${targetFile}?ch=${encodeURIComponent(curCh)}` : targetFile;
        }
    });

    if (lbClose) lbClose.addEventListener('click', closeLb);
    if (lightbox) {
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) closeLb();
        });
    }
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && lightbox && !lightbox.hidden) closeLb();
    });
});
