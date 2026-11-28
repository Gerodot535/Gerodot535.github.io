const CHAPTERS = [
    {
        id: 'about',
        num: '01',
        title: 'Об авторе',
        shortDesc: 'Визитка создателя, подход к мирам и связь в Telegram',
        status: 'Открыто',
        filled: true,
        art: 'assets/art/sanctuary-study.jpg',
        artAlt: 'Ночной кабинет автора с арочным окном, книгами и черным котом',
        ratioClass: 'ratio-16-9',
        placeholderTitle: 'Привет! Я Геродот (Gerodot535)',
        placeholderText: 'Я ролевик и энтузиаст SillyTavern, который играет и творит прямо со смартфона на Android (Termux) и верит, что в хороших историях возможны любые жанры, характеры и миры без навязанных шаблонов. Работаю над личным РП-пресетом, а недавно выпустил своё первое публичное расширение — NexusMatch Forge [Public Beta v1]. Стараюсь делать так, чтобы сложная магия под капотом ощущалась простой, тихой и уютной снаружи — и всегда рад живому общению и тёплому фидбеку по открытой бете.',
        tgHref: 'https://t.me/AIdegenerate1',
        githubHref: 'https://github.com/Gerodot535',
    },
    {
        id: 'preset',
        num: '02',
        title: 'Пресет',
        shortDesc: 'Авторский РП-пресет для живой прозы, логики и хода времени',
        status: 'Ожидает файл',
        art: 'assets/art/preset-grimoire.jpg',
        artAlt: 'Раскрытый гримуар со светящимися журавликами, карманными часами и чернильницей',
        ratioClass: 'ratio-3-2',
        placeholderTitle: 'Слот под свежий файл пресета готов',
        placeholderText: 'Никакие старые копии сюда не добавлены. Как только передашь актуальный файл пресета, здесь появится кнопка скачивания и аккуратная памятка по настройкам.',
    },
    {
        id: 'regex',
        num: '03',
        title: 'Регексы',
        shortDesc: 'Визуальное оформление карточек, мыслей и режиссерских кадров',
        status: 'К пресету',
        art: 'assets/art/regex-themes-tree.jpg',
        artAlt: 'Ночное дерево со светящимися призмами и фонариками над водой',
        ratioClass: 'ratio-3-2',
        placeholderTitle: 'Оформление для авторского пресета',
        placeholderText: 'Сейчас регулярные выражения идут в связке с моим личным пресетом. Позже здесь появится наглядный предпросмотр карточек.',
    },
    {
        id: 'themes',
        num: '04',
        title: 'Темы',
        shortDesc: 'Будущие палитры и визуальные оболочки для SillyTavern',
        status: 'В планах',
        art: 'assets/art/welcome-wide.jpg',
        artAlt: 'Ночной сад с коваными воротами и теплой оранжереей под полумесяцем',
        ratioClass: 'ratio-16-9',
        placeholderTitle: 'Зал будущих тем оформления',
        placeholderText: 'Раздел бережно припасен на будущее, когда начнется работа над собственными темами интерфейса.',
    },
    {
        id: 'extensions',
        num: '05',
        title: 'Расширения',
        shortDesc: 'Первое публичное расширение для создания персонажей, миров и сценариев',
        status: 'Public Beta v1',
        filled: true,
        art: 'assets/art/forge-astrolabe.jpg',
        artAlt: 'Латунная астролябия, резной ключ и теплый фонарь среди ночных фиалок',
        ratioClass: 'ratio-1-1',
        placeholderTitle: 'NexusMatch Forge [Public Beta v1] — студия персонажей, миров и сценариев',
        placeholderText: 'Моё первое публичное расширение для SillyTavern: иллюстрированный разбор всех режимов, кнопочек и возможностей кузницы со ссылкой на установку.',
        guideHref: 'nexus-match-forge.html?v=1795873459151',
        repoHref: 'https://github.com/Gerodot535/st-nexus-match-forge',
    },
    {
        id: 'misc',
        num: '06',
        title: 'Прочее и заметки',
        shortDesc: 'Памятки, шаблоны карточек, полезные мелочи и архив идей',
        status: 'Пусто',
        art: 'assets/art/welcome-mobile.jpg',
        artAlt: 'Каменные ступени среди лаванды к дубовой двери башни с фонарем',
        ratioClass: 'ratio-3-2',
        placeholderTitle: 'Дополнительный архив пока пуст',
        placeholderText: 'Свободная полка под любые будущие находки, шпаргалки и авторские материалы.',
    },
];

const TG_ICON = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21.5 3.5 2.5 11l7 2.8 2.8 6.7 3.7-4.3 4.2 3.3 1.3-16Z"/><path d="M9.5 13.8 21.5 3.5"/></svg>';
const GH_ICON = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>';

document.addEventListener('DOMContentLoaded', () => {
    const gate = document.getElementById('welcomeGate');
    const enterBtn = document.getElementById('enterSiteBtn');
    const reopenGateBtn = document.getElementById('reopenGateBtn');
    const themeToggleBtn = document.getElementById('themeToggleBtn');
    const tocGrid = document.getElementById('tocGrid');
    const chapterViewer = document.getElementById('chapterViewer');

    let activeId = CHAPTERS[0].id;

    function unlockGate() {
        gate.classList.add('is-hidden');
        document.body.classList.remove('gate-locked');
        try {
            sessionStorage.setItem('gerodot_gate_opened', '1');
        } catch {
            // ignore storage limits
        }
    }

    function lockGate() {
        gate.classList.remove('is-hidden');
        document.body.classList.add('gate-locked');
    }

    enterBtn.addEventListener('click', unlockGate);
    reopenGateBtn.addEventListener('click', lockGate);

    themeToggleBtn.addEventListener('click', () => {
        const current = document.documentElement.getAttribute('data-theme');
        const next = current === 'paper' ? 'velvet' : 'paper';
        if (next === 'paper') {
            document.documentElement.setAttribute('data-theme', 'paper');
        } else {
            document.documentElement.removeAttribute('data-theme');
        }
    });

    function renderChapter(chapter) {
        let actionsHtml = '';
        if (chapter.tgHref || chapter.githubHref) {
            actionsHtml = `<div style="margin-top:16px;display:flex;flex-wrap:wrap;gap:10px">
                ${chapter.tgHref ? `<a href="${chapter.tgHref}" target="_blank" rel="noopener" class="enter-btn" style="text-decoration:none;width:auto;min-height:40px;padding:8px 18px;font-size:12.5px">${TG_ICON}<span>Telegram-канал</span></a>` : ''}
                ${chapter.githubHref ? `<a href="${chapter.githubHref}" target="_blank" rel="noopener" class="ghost-btn" style="text-decoration:none;min-height:40px;padding:8px 16px;font-size:12.5px">${GH_ICON}<span>GitHub Gerodot535</span></a>` : ''}
            </div>`;
        } else if (chapter.guideHref) {
            actionsHtml = `<div style="margin-top:16px;display:flex;flex-wrap:wrap;gap:10px">
                <a href="${chapter.guideHref}" class="enter-btn" style="text-decoration:none;width:auto;min-height:40px;padding:8px 18px;font-size:12.5px"><span>Открыть путеводитель</span></a>
                ${chapter.repoHref ? `<a href="${chapter.repoHref}" target="_blank" rel="noopener" class="ghost-btn" style="text-decoration:none;min-height:40px;padding:8px 16px;font-size:12.5px">${GH_ICON}<span>GitHub (Public Beta v1)</span></a>` : ''}
            </div>`;
        }

        chapterViewer.innerHTML = `
            <div class="chapter-layout">
                <div class="chapter-art ${chapter.ratioClass}">
                    <img src="${chapter.art}" alt="${chapter.artAlt}" loading="eager">
                </div>
                <div class="chapter-body">
                    <span class="chapter-kicker">Раздел ${chapter.num} · ${chapter.status}</span>
                    <h3 class="chapter-title">${chapter.title}</h3>
                    <div class="chapter-placeholder${chapter.filled ? ' is-filled' : ''}">
                        <strong>${chapter.placeholderTitle}</strong>
                        <span>${chapter.placeholderText}</span>
                        ${actionsHtml}
                    </div>
                </div>
            </div>
        `;
    }

    function renderToc() {
        tocGrid.innerHTML = '';
        for (const ch of CHAPTERS) {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'toc-item' + (ch.id === activeId ? ' is-active' : '');
            btn.innerHTML = `
                <span class="toc-left">
                    <span class="toc-num">${ch.num}</span>
                    <span>
                        <span class="toc-name">${ch.title}</span>
                        <span class="toc-desc">${ch.shortDesc}</span>
                    </span>
                </span>
                <span class="toc-status">${ch.status}</span>
            `;
            btn.addEventListener('click', () => {
                activeId = ch.id;
                renderToc();
                renderChapter(ch);
                chapterViewer.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            });
            tocGrid.appendChild(btn);
        }
    }

    renderToc();
    renderChapter(CHAPTERS[0]);

    document.addEventListener('contextmenu', (e) => {
        if (e.target.closest('.gate-backdrop, .hero-art-wrap, .chapter-art')) {
            e.preventDefault();
        }
    });
});
