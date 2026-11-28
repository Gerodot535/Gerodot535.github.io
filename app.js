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
        shortDesc: 'Авторский РП-пресет CANDY CRUSH! REBUILD для живой прозы, логики и хода времени',
        status: 'Релиз',
        filled: true,
        art: 'assets/art/preset-grimoire.jpg',
        artAlt: 'Раскрытый гримуар со светящимися журавликами, карманными часами и чернильницей',
        ratioClass: 'ratio-3-2',
        placeholderTitle: 'CANDY CRUSH! REBUILD — авторский пресет для SillyTavern',
        placeholderText: 'Пересобранный с нуля легкий и гибкий пресет (Chat Completion / Gemini): вдумчивый мозг мастера GM Brain, два формата текста на выбор (книжная классика или сценарий), настраиваемый писательский стиль, живой мир с параллельными сюжетными линиями, пять визуальных модулей на регексах и подробный двуязычный гид READ ME (RU / EN) прямо внутри тоглов.',
        presetHref: 'downloads/preset/CANDY_CRUSH_REBUILD.json',
        presetDownloadName: 'CANDY CRUSH! REBUILD.json',
        presetTags: [
            'Chat Completion · Gemini',
            'RU / EN Read Me внутри',
            '2 формата текста',
            '5 визуальных модулей',
            'Вшитые регексы',
        ],
        presetNotes: [
            'Импортируйте скачанный JSON-файл в настройках Chat Completion Presets в SillyTavern.',
            'Все справочные блоки READ ME по умолчанию выключены и не тратят токены — открывайте их значком карандаша, когда захотите прочитать подсказки на русском или английском.',
            'В соседнем разделе Регексы собраны все четыре авторских набора оформления карточек (Хамелеон, Кино, Таро, Терминал) с живыми примерами и отдельными файлами — держите включенным только один выбранный набор.',
        ],
    },
    {
        id: 'regex',
        num: '03',
        title: 'Регексы',
        shortDesc: 'Четыре набора оформления карточек (Хамелеон, Кино, Таро, Терминал) с примерами и файлами',
        status: '4 набора · 20 файлов',
        filled: true,
        art: 'assets/art/regex-themes-tree.jpg',
        artAlt: 'Ночное дерево со светящимися призмами и фонариками над водой',
        ratioClass: 'ratio-3-2',
        placeholderTitle: 'Наборы регулярных выражений для CANDY CRUSH! REBUILD',
        placeholderText: 'Четыре визуальные серии карточек для трекера сцен, интерактивных предметов, доски целей, артов и информационных сводок. Выложены отдельными файлами на случай, если при импорте пресета они не прикрепились сами или захочется сменить тему. Держите включенным только один набор (все 5 его скриптов), чтобы карточки не дублировались.',
        regexPacks: [
            {
                slug: 'chameleon',
                name: 'Chameleon · Хамелеон',
                badge: '5 скриптов · 22 скина',
                desc: 'Мягкая адаптивная серия с полупрозрачными стеклянными плашками, живыми акцентами и плавной подстройкой под любой жанр.',
                packHref: 'downloads/regex/Chameleon_Pack.json',
                packDownload: 'Chameleon_Pack.json',
                shots: [
                    { src: 'assets/regex/chameleon_1.webp', label: 'Tracker · Interact', caption: 'Tracker (основной и параллельный) + Interact' },
                    { src: 'assets/regex/chameleon_2.webp', label: 'Goals', caption: 'Goals — сюжетные ветки и личные мотивы NPC' },
                    { src: 'assets/regex/chameleon_3.webp', label: 'Art', caption: 'Art — карточка иллюстрации с подписью' },
                    { src: 'assets/regex/chameleon_4.webp', label: 'Beautiful Info', caption: 'Beautiful Info — развернутое OOC-досье сцены' },
                ],
                files: [
                    { mod: '1. Tracker', sub: 'Шапка времени, даты, главы и локации', href: 'downloads/regex/Chameleon_1_TRACKER.json', dl: 'Chameleon_1_TRACKER.json', shotIdx: 0 },
                    { mod: '2. Goals', sub: 'Доска сюжетных и личных целей NPC', href: 'downloads/regex/Chameleon_2_GOALS.json', dl: 'Chameleon_2_GOALS.json', shotIdx: 1 },
                    { mod: '3. Interact', sub: 'Письма, улики, экраны и предметы сцены', href: 'downloads/regex/Chameleon_3_INTERACT.json', dl: 'Chameleon_3_INTERACT.json', shotIdx: 0 },
                    { mod: '4. Art', sub: 'Рамка для иллюстраций по запросу', href: 'downloads/regex/Chameleon_4_ART.json', dl: 'Chameleon_4_ART.json', shotIdx: 2 },
                    { mod: '5. Beautiful Info', sub: 'Оформление OOC-ответов, анкет и сводок', href: 'downloads/regex/Chameleon_5_BEAUTIFUL_INFO.json', dl: 'Chameleon_5_BEAUTIFUL_INFO.json', shotIdx: 3 },
                ],
            },
            {
                slug: 'cinema',
                name: 'Cinema Cut · Кино',
                badge: '5 скриптов · 22 скина',
                desc: 'Режиссерская раскадровка с лаконичными визирными уголками, строгой кинематографичной версткой и чистой типографикой.',
                packHref: 'downloads/regex/Cinema_Cut_Pack.json',
                packDownload: 'Cinema_Cut_Pack.json',
                shots: [
                    { src: 'assets/regex/cinema_1.webp', label: 'Tracker · Interact', caption: 'Tracker (основной и параллельный) + Interact' },
                    { src: 'assets/regex/cinema_2.webp', label: 'Goals', caption: 'Goals — сюжетные ветки и личные мотивы NPC' },
                    { src: 'assets/regex/cinema_3.webp', label: 'Art', caption: 'Art — карточка иллюстрации с подписью' },
                    { src: 'assets/regex/cinema_4.webp', label: 'Beautiful Info', caption: 'Beautiful Info — развернутое OOC-досье сцены' },
                ],
                files: [
                    { mod: '1. Tracker', sub: 'Шапка времени, даты, главы и локации', href: 'downloads/regex/Cinema_Cut_1_TRACKER.json', dl: 'Cinema_Cut_1_TRACKER.json', shotIdx: 0 },
                    { mod: '2. Goals', sub: 'Доска сюжетных и личных целей NPC', href: 'downloads/regex/Cinema_Cut_2_GOALS.json', dl: 'Cinema_Cut_2_GOALS.json', shotIdx: 1 },
                    { mod: '3. Interact', sub: 'Письма, улики, экраны и предметы сцены', href: 'downloads/regex/Cinema_Cut_3_INTERACT.json', dl: 'Cinema_Cut_3_INTERACT.json', shotIdx: 0 },
                    { mod: '4. Art', sub: 'Рамка для иллюстраций по запросу', href: 'downloads/regex/Cinema_Cut_4_ART.json', dl: 'Cinema_Cut_4_ART.json', shotIdx: 2 },
                    { mod: '5. Beautiful Info', sub: 'Оформление OOC-ответов, анкет и сводок', href: 'downloads/regex/Cinema_Cut_5_BEAUTIFUL_INFO.json', dl: 'Cinema_Cut_5_BEAUTIFUL_INFO.json', shotIdx: 3 },
                ],
            },
            {
                slug: 'tarot',
                name: 'Tarot Arcana · Таро',
                badge: '5 скриптов · 22 скина',
                desc: 'Мистическая эстетика старших арканов Таро, благородная антиква, тонкие золоченые рамки и смена аркана под каждую сцену.',
                packHref: 'downloads/regex/Tarot_Arcana_Pack.json',
                packDownload: 'Tarot_Arcana_Pack.json',
                shots: [
                    { src: 'assets/regex/tarot_1.webp', label: 'Tracker · Interact', caption: 'Tracker (основной и параллельный) + Interact' },
                    { src: 'assets/regex/tarot_2.webp', label: 'Goals', caption: 'Goals — сюжетные ветки и личные мотивы NPC' },
                    { src: 'assets/regex/tarot_3.webp', label: 'Art', caption: 'Art — карточка иллюстрации с подписью' },
                    { src: 'assets/regex/tarot_4.webp', label: 'Beautiful Info', caption: 'Beautiful Info — развернутое OOC-досье сцены' },
                ],
                files: [
                    { mod: '1. Tracker', sub: 'Шапка времени, даты, главы и локации', href: 'downloads/regex/Tarot_Arcana_1_TRACKER.json', dl: 'Tarot_Arcana_1_TRACKER.json', shotIdx: 0 },
                    { mod: '2. Goals', sub: 'Доска сюжетных и личных целей NPC', href: 'downloads/regex/Tarot_Arcana_2_GOALS.json', dl: 'Tarot_Arcana_2_GOALS.json', shotIdx: 1 },
                    { mod: '3. Interact', sub: 'Письма, улики, экраны и предметы сцены', href: 'downloads/regex/Tarot_Arcana_3_INTERACT.json', dl: 'Tarot_Arcana_3_INTERACT.json', shotIdx: 0 },
                    { mod: '4. Art', sub: 'Рамка для иллюстраций по запросу', href: 'downloads/regex/Tarot_Arcana_4_ART.json', dl: 'Tarot_Arcana_4_ART.json', shotIdx: 2 },
                    { mod: '5. Beautiful Info', sub: 'Оформление OOC-ответов, анкет и сводок', href: 'downloads/regex/Tarot_Arcana_5_BEAUTIFUL_INFO.json', dl: 'Tarot_Arcana_5_BEAUTIFUL_INFO.json', shotIdx: 3 },
                ],
            },
            {
                slug: 'terminal',
                name: 'Obsidian Terminal · Терминал',
                badge: '5 скриптов · 22 скина',
                desc: 'Контрастный графитовый терминал с крупным табло часов и адаптивной геометрией рамок под 22 атмосферных скина.',
                packHref: 'downloads/regex/Obsidian_Terminal_Pack.json',
                packDownload: 'Obsidian_Terminal_Pack.json',
                shots: [
                    { src: 'assets/regex/terminal_1.webp', label: 'Tracker · Interact', caption: 'Tracker (основной и параллельный) + Interact' },
                    { src: 'assets/regex/terminal_2.webp', label: 'Goals', caption: 'Goals — сюжетные ветки и личные мотивы NPC' },
                    { src: 'assets/regex/terminal_3.webp', label: 'Art', caption: 'Art — карточка иллюстрации с подписью' },
                    { src: 'assets/regex/terminal_4.webp', label: 'Beautiful Info', caption: 'Beautiful Info — развернутое OOC-досье сцены' },
                ],
                files: [
                    { mod: '1. Tracker', sub: 'Шапка времени, даты, главы и локации', href: 'downloads/regex/Obsidian_Terminal_1_TRACKER.json', dl: 'Obsidian_Terminal_1_TRACKER.json', shotIdx: 0 },
                    { mod: '2. Goals', sub: 'Доска сюжетных и личных целей NPC', href: 'downloads/regex/Obsidian_Terminal_2_GOALS.json', dl: 'Obsidian_Terminal_2_GOALS.json', shotIdx: 1 },
                    { mod: '3. Interact', sub: 'Письма, улики, экраны и предметы сцены', href: 'downloads/regex/Obsidian_Terminal_3_INTERACT.json', dl: 'Obsidian_Terminal_3_INTERACT.json', shotIdx: 0 },
                    { mod: '4. Art', sub: 'Рамка для иллюстраций по запросу', href: 'downloads/regex/Obsidian_Terminal_4_ART.json', dl: 'Obsidian_Terminal_4_ART.json', shotIdx: 2 },
                    { mod: '5. Beautiful Info', sub: 'Оформление OOC-ответов, анкет и сводок', href: 'downloads/regex/Obsidian_Terminal_5_BEAUTIFUL_INFO.json', dl: 'Obsidian_Terminal_5_BEAUTIFUL_INFO.json', shotIdx: 3 },
                ],
            },
        ],
        regexHelp: [
            'Откройте в SillyTavern вкладку Расширения -> Regex и нажмите кнопку Импорт.',
            'Можно скачать сразу весь набор одним файлом (5 в 1) — Таверна сама загрузит и включит все 5 скриптов разом — либо забрать нужные модули поштучно из раскрывающегося списка.',
            'Следите, чтобы одновременно был включен только один набор из четырех (остальные наборы должны быть выключены).',
        ],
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
        guideHref: 'nexus-match-forge.html?v=1795875359144',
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
const DL_ICON = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M5 21h14"/></svg>';
const RX_ICON = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h16"/><path d="M4 12h10"/><path d="M4 17h16"/><circle cx="18" cy="12" r="2"/></svg>';
const CHEVRON_ICON = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>';
const EYE_ICON = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>';
const ZOOM_ICON = '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.35-4.35"/></svg>';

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
            actionsHtml = `<div class="chapter-actions">
                ${chapter.tgHref ? `<a href="${chapter.tgHref}" target="_blank" rel="noopener" class="enter-btn action-btn-primary">${TG_ICON}<span>Telegram-канал</span></a>` : ''}
                ${chapter.githubHref ? `<a href="${chapter.githubHref}" target="_blank" rel="noopener" class="ghost-btn action-btn-ghost">${GH_ICON}<span>GitHub Gerodot535</span></a>` : ''}
            </div>`;
        } else if (chapter.guideHref) {
            actionsHtml = `<div class="chapter-actions">
                <a href="${chapter.guideHref}" class="enter-btn action-btn-primary"><span>Открыть путеводитель</span></a>
                ${chapter.repoHref ? `<a href="${chapter.repoHref}" target="_blank" rel="noopener" class="ghost-btn action-btn-ghost">${GH_ICON}<span>GitHub (Public Beta v1)</span></a>` : ''}
            </div>`;
        } else if (chapter.presetHref) {
            const tagsHtml = Array.isArray(chapter.presetTags)
                ? `<div class="preset-tags">${chapter.presetTags.map((t) => `<span class="preset-tag">${t}</span>`).join('')}</div>`
                : '';
            const notesHtml = Array.isArray(chapter.presetNotes)
                ? `<details class="site-spoiler">
                    <summary><span>Памятка по установке и настройке</span><span class="spoiler-chevron">${CHEVRON_ICON}</span></summary>
                    <div class="spoiler-content">
                        <ul class="spoiler-list">${chapter.presetNotes.map((n) => `<li>${n}</li>`).join('')}</ul>
                    </div>
                </details>`
                : '';
            actionsHtml = `
                ${tagsHtml}
                <div class="chapter-actions">
                    <a href="${chapter.presetHref}" download="${chapter.presetDownloadName}" class="enter-btn action-btn-primary">${DL_ICON}<span>Скачать CANDY CRUSH! REBUILD (.json)</span></a>
                    <button type="button" class="ghost-btn action-btn-ghost" data-jump-chapter="regex">${RX_ICON}<span>Отдельные файлы регексов</span></button>
                </div>
                ${notesHtml}
            `;
        } else if (Array.isArray(chapter.regexPacks)) {
            const packsHtml = chapter.regexPacks.map((pack, pIdx) => {
                const shotsHtml = Array.isArray(pack.shots)
                    ? `<div class="rx-preview-grid">
                        ${pack.shots.map((sh, sIdx) => `
                            <button type="button" class="rx-shot-btn" data-rx-pack="${pIdx}" data-rx-shot="${sIdx}" aria-label="Увеличить пример ${pack.name}: ${sh.label}">
                                <span class="rx-shot-thumb">
                                    <img src="${sh.src}" alt="${pack.name} — ${sh.caption}" loading="lazy">
                                </span>
                                <span class="rx-shot-label">
                                    <span>${sh.label}</span>
                                    <span class="rx-shot-zoom">${ZOOM_ICON}</span>
                                </span>
                            </button>
                        `).join('')}
                    </div>`
                    : '';

                return `
                <div class="regex-pack-card">
                    <div class="regex-pack-head">
                        <h4 class="regex-pack-title">${pack.name}</h4>
                        <span class="regex-pack-badge">${pack.badge}</span>
                    </div>
                    <p class="regex-pack-desc">${pack.desc}</p>
                    ${shotsHtml}
                    <div class="chapter-actions" style="margin-top:0">
                        <a href="${pack.packHref}" download="${pack.packDownload}" class="enter-btn action-btn-primary">${DL_ICON}<span>Скачать весь набор (5 в 1)</span></a>
                    </div>
                    <details class="site-spoiler">
                        <summary><span>Поштучные файлы набора (${pack.files.length} скриптов)</span><span class="spoiler-chevron">${CHEVRON_ICON}</span></summary>
                        <div class="spoiler-content">
                            <div class="regex-files-list">
                                ${pack.files.map((f) => `
                                    <div class="regex-file-row-wrap">
                                        <a href="${f.href}" download="${f.dl}" class="regex-file-row">
                                            <span class="regex-file-left">
                                                <span class="regex-file-mod">${f.mod}</span>
                                                <span class="regex-file-sub">${f.sub}</span>
                                            </span>
                                            <span class="regex-file-dl">${DL_ICON}<span>JSON</span></span>
                                        </a>
                                        <button type="button" class="regex-eye-btn" data-rx-pack="${pIdx}" data-rx-shot="${f.shotIdx ?? 0}" title="Посмотреть как выглядит ${f.mod}">
                                            ${EYE_ICON}<span>Вид</span>
                                        </button>
                                    </div>
                                `).join('')}
                            </div>
                        </div>
                    </details>
                </div>
            `;
            }).join('');

            const helpHtml = Array.isArray(chapter.regexHelp)
                ? `<details class="site-spoiler">
                    <summary><span>Как подключить регексы вручную в SillyTavern</span><span class="spoiler-chevron">${CHEVRON_ICON}</span></summary>
                    <div class="spoiler-content">
                        <ul class="spoiler-list">${chapter.regexHelp.map((h) => `<li>${h}</li>`).join('')}</ul>
                    </div>
                </details>`
                : '';

            actionsHtml = `<div class="regex-packs-grid">${packsHtml}</div>${helpHtml}`;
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

        const jumpBtn = chapterViewer.querySelector('[data-jump-chapter]');
        if (jumpBtn) {
            jumpBtn.addEventListener('click', () => {
                const targetId = jumpBtn.getAttribute('data-jump-chapter');
                const targetCh = CHAPTERS.find((c) => c.id === targetId);
                if (targetCh) {
                    activeId = targetCh.id;
                    renderToc();
                    renderChapter(targetCh);
                    chapterViewer.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                }
            });
        }

        const previewBtns = chapterViewer.querySelectorAll('[data-rx-pack]');
        previewBtns.forEach((btn) => {
            btn.addEventListener('click', () => {
                const pIdx = Number(btn.getAttribute('data-rx-pack'));
                const sIdx = Number(btn.getAttribute('data-rx-shot')) || 0;
                const pack = chapter.regexPacks?.[pIdx];
                if (pack && Array.isArray(pack.shots) && pack.shots.length) {
                    openRxLightbox(pack, sIdx);
                }
            });
        });
    }

    // --- REGEX LIGHTBOX ---
    const lb = document.getElementById('rxLightbox');
    const lbBackdrop = document.getElementById('rxLightboxBackdrop');
    const lbClose = document.getElementById('rxLightboxClose');
    const lbPrev = document.getElementById('rxLightboxPrev');
    const lbNext = document.getElementById('rxLightboxNext');
    const lbImg = document.getElementById('rxLightboxImg');
    const lbPack = document.getElementById('rxLightboxPack');
    const lbCaption = document.getElementById('rxLightboxCaption');
    const lbCounter = document.getElementById('rxLightboxCounter');
    const lbStage = document.getElementById('rxLightboxStage');

    let lbCurrentPack = null;
    let lbShotIndex = 0;
    let touchStartX = 0;

    function updateRxLightbox() {
        if (!lbCurrentPack || !lbCurrentPack.shots) return;
        const shots = lbCurrentPack.shots;
        const shot = shots[lbShotIndex];
        lbPack.textContent = lbCurrentPack.name;
        lbCaption.textContent = shot.caption;
        lbImg.src = shot.src;
        lbImg.alt = `${lbCurrentPack.name} — ${shot.caption}`;
        lbCounter.textContent = `Пример ${lbShotIndex + 1} из ${shots.length} · Свайп или стрелки для переключения`;
    }

    function openRxLightbox(pack, startIdx) {
        lbCurrentPack = pack;
        lbShotIndex = Math.max(0, Math.min(startIdx, pack.shots.length - 1));
        updateRxLightbox();
        lb.hidden = false;
        document.body.style.overflow = 'hidden';
    }

    function closeRxLightbox() {
        lb.hidden = true;
        document.body.style.overflow = '';
    }

    function stepRxLightbox(delta) {
        if (!lbCurrentPack || !lbCurrentPack.shots) return;
        const total = lbCurrentPack.shots.length;
        lbShotIndex = (lbShotIndex + delta + total) % total;
        updateRxLightbox();
    }

    if (lb) {
        lbBackdrop.addEventListener('click', closeRxLightbox);
        lbClose.addEventListener('click', closeRxLightbox);
        lbPrev.addEventListener('click', () => stepRxLightbox(-1));
        lbNext.addEventListener('click', () => stepRxLightbox(1));

        document.addEventListener('keydown', (e) => {
            if (lb.hidden) return;
            if (e.key === 'Escape') closeRxLightbox();
            if (e.key === 'ArrowLeft') stepRxLightbox(-1);
            if (e.key === 'ArrowRight') stepRxLightbox(1);
        });

        lbStage.addEventListener('touchstart', (e) => {
            touchStartX = e.changedTouches?.[0]?.clientX || 0;
        }, { passive: true });

        lbStage.addEventListener('touchend', (e) => {
            const endX = e.changedTouches?.[0]?.clientX || 0;
            const diff = endX - touchStartX;
            if (Math.abs(diff) > 42) {
                stepRxLightbox(diff < 0 ? 1 : -1);
            }
        }, { passive: true });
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
