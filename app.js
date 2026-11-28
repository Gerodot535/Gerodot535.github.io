const CHAPTERS = [
    {
        id: 'about',
        num: '01',
        title: 'Об авторе',
        shortDesc: 'Визитка создателя, подход к мирам и философия мастерской',
        status: 'Пусто',
        art: 'assets/art/sanctuary-study.jpg',
        artAlt: 'Ночной кабинет автора с арочным окном, книгами и черным котом',
        ratioClass: 'ratio-16-9',
        placeholderTitle: 'Страница автора пока пуста',
        placeholderText: 'Здесь разместится рассказ о тебе, твоих вкусах в ролевых мирах, любимой эстетике и ссылки на GitHub Gerodot535.',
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
        status: 'Пусто',
        art: 'assets/art/regex-themes-tree.jpg',
        artAlt: 'Ночное дерево со светящимися призмами и фонариками над водой',
        ratioClass: 'ratio-3-2',
        placeholderTitle: 'Раздел регексов пока пуст',
        placeholderText: 'Заготовлено место под твои наборы регулярных выражений с живым предпросмотром карточек прямо на странице.',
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
        shortDesc: 'Авторские инструменты для карточек, лорбуков и блоков промпта',
        status: 'Превью гида',
        art: 'assets/art/forge-astrolabe.jpg',
        artAlt: 'Латунная астролябия, резной ключ и теплый фонарь среди ночных фиалок',
        ratioClass: 'ratio-1-1',
        placeholderTitle: 'NexusMatch Forge — интерактивный путеводитель (превью)',
        placeholderText: 'Подробный иллюстрированный разбор режимов, кнопочек и возможностей студии создания персонажей и миров.',
        guideHref: 'nexus-match-forge.html',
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
        chapterViewer.innerHTML = `
            <div class="chapter-layout">
                <div class="chapter-art ${chapter.ratioClass}">
                    <img src="${chapter.art}" alt="${chapter.artAlt}" loading="eager">
                </div>
                <div class="chapter-body">
                    <span class="chapter-kicker">Раздел ${chapter.num} · ${chapter.status}</span>
                    <h3 class="chapter-title">${chapter.title}</h3>
                    <div class="chapter-placeholder">
                        <strong>${chapter.placeholderTitle}</strong>
                        <span>${chapter.placeholderText}</span>
                        ${chapter.guideHref ? `<div style="margin-top:14px"><a href="${chapter.guideHref}" class="enter-btn" style="text-decoration:none;width:auto;min-height:40px;padding:8px 18px;font-size:12.5px">Открыть путеводитель NexusMatch Forge</a></div>` : ''}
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
