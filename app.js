const SITE_UI = {
    ru: {
        docTitle: 'Gerodot535 — Бархатная Мастерская',
        gateTitle: 'Бархатная Мастерская',
        gateSubtitle: 'Личный уголок ролевых миров, авторского пресета и инструментов для SillyTavern',
        enterBtn: 'Войти в мастерскую',
        reopenGate: 'У врат',
        themeToggle: 'Свет / Тьма',
        switchToLabel: 'EN',
        heroEyebrow: 'Личный каталог · GitHub Pages',
        heroHeading: 'Тихая полночь для живых историй',
        heroLead: 'Здесь собрано оглавление мастерской Gerodot535: визитка автора, свежий релиз РП-пресета CANDY CRUSH! REBUILD с наборами регулярных выражений и интерактивный путеводитель по расширению NexusMatch Forge.',
        tocHeading: 'Оглавление мастерской',
        tocMeta: '6 разделов · Каталог',
        footer: 'Gerodot535 · Бархатная Мастерская · Подготовлено для GitHub Pages',
        sectionPrefix: 'Раздел',
        tgBtn: 'Telegram-канал',
        ghAuthorBtn: 'GitHub Gerodot535',
        openGuideBtn: 'Открыть путеводитель',
        dlGuidePdfBtn: 'Скачать PDF-гид (RU)',
        ghBetaBtn: 'GitHub (Public Beta v2)',
        dlPresetBtn: 'Скачать CANDY CRUSH! REBUILD (.json)',
        jumpRegexBtn: 'Отдельные файлы регексов',
        presetNotesSummary: 'Памятка по установке и настройке',
        dlPatchBtn: 'Скачать gemini4_patch_final.sh',
        dlFullPackBtn: 'Скачать весь набор (5 в 1)',
        singleFilesSummary: (n) => `Поштучные файлы набора (${n} скриптов)`,
        viewBtn: 'Вид',
        viewTitle: (mod) => `Посмотреть как выглядит ${mod}`,
        enlargeAria: (pack, label) => `Увеличить пример ${pack}: ${label}`,
        regexHelpSummary: 'Как подключить регексы вручную в SillyTavern',
        lbClose: 'Закрыть',
        lbCounter: (cur, tot) => `Пример ${cur} из ${tot} · Свайп или стрелки для переключения`,
    },
    en: {
        docTitle: 'Gerodot535 — Velvet Sanctuary',
        gateTitle: 'Velvet Sanctuary',
        gateSubtitle: 'Personal showcase of roleplay worlds, an authorial preset, and creative tools for SillyTavern',
        enterBtn: 'Enter Sanctuary',
        reopenGate: 'At the Gate',
        themeToggle: 'Light / Dark',
        switchToLabel: 'RU',
        heroEyebrow: 'Personal Showcase · GitHub Pages',
        heroHeading: 'A Quiet Midnight for Living Stories',
        heroLead: 'Welcome to the directory of Gerodot535: creator profile, the fresh CANDY CRUSH! REBUILD roleplay preset with 4 visual regex theme packs, and the interactive guide to my SillyTavern extension NexusMatch Forge.',
        tocHeading: 'Sanctuary Directory',
        tocMeta: '6 Sections · Catalog',
        footer: 'Gerodot535 · Velvet Sanctuary · Built for GitHub Pages',
        sectionPrefix: 'Section',
        tgBtn: 'Telegram Channel',
        ghAuthorBtn: 'GitHub Gerodot535',
        openGuideBtn: 'Open Interactive Guide (EN)',
        dlGuidePdfBtn: 'Download PDF Guide (EN)',
        ghBetaBtn: 'GitHub (Public Beta v2)',
        dlPresetBtn: 'Download CANDY CRUSH! REBUILD (.json)',
        jumpRegexBtn: 'Standalone Regex Packs',
        presetNotesSummary: 'Quick Setup & Language Notes',
        dlPatchBtn: 'Download gemini4_patch_final.sh',
        dlFullPackBtn: 'Download Full Pack (5-in-1)',
        singleFilesSummary: (n) => `Individual Script Files (${n} scripts)`,
        viewBtn: 'View',
        viewTitle: (mod) => `Preview how ${mod} looks`,
        enlargeAria: (pack, label) => `Enlarge ${pack} preview: ${label}`,
        regexHelpSummary: 'How to Import Regex Packs Manually in SillyTavern',
        lbClose: 'Close',
        lbCounter: (cur, tot) => `Preview ${cur} of ${tot} · Swipe or use arrow keys`,
    },
};

function getChapters(lang) {
    if (lang === 'en') {
        return [
            {
                id: 'about',
                num: '01',
                title: 'About the Author',
                shortDesc: 'Creator profile, worldbuilding philosophy & community links',
                status: 'Open',
                filled: true,
                art: 'assets/art/sanctuary-study.jpg',
                artAlt: 'Midnight author study with arched window, books, and black cat',
                ratioClass: 'ratio-16-9',
                placeholderTitle: 'Hi! I am Gerodot (Gerodot535)',
                placeholderText: 'I am a roleplayer and SillyTavern enthusiast who plays and builds straight from an Android smartphone (Termux), believing that great stories welcome every genre, personality, and world without forced templates. Alongside my personal roleplay preset, I recently released my first major public extension — NexusMatch Forge [Public Beta v1]. My goal is keeping complex magic under the hood while making the surface calm, cozy, and effortless to use.',
                tgHref: 'https://t.me/AIdegenerate1',
                githubHref: 'https://github.com/Gerodot535',
            },
            {
                id: 'preset',
                num: '02',
                title: 'RP Preset',
                shortDesc: 'CANDY CRUSH! REBUILD — sharp, modular preset for living prose, logic & pacing',
                status: 'GLOBAL Release',
                filled: true,
                art: 'assets/art/preset-grimoire.jpg',
                artAlt: 'Open grimoire with glowing paper cranes, pocket watch, and inkwell',
                ratioClass: 'ratio-3-2',
                placeholderTitle: 'CANDY CRUSH! REBUILD — Swiss Army Knife for SillyTavern RP',
                placeholderText: 'Rebuilt from scratch to be twice as light and twice as sharp. Inside the box: a proactive GM Brain that plans chronology, secrets, and character motives before writing a single word (killing parroting and yes-man NPCs), two distinct prose formats (book-grade Classic or punchy Scenario), a bendable Writing Style block, a breathing Living World with synced parallel storylines, five lightweight regex-powered visual modules, a clean unified DATABASE shelf, and an out-of-the-box Gemini bypass combo. Updated GLOBAL build with bugfixes and cleaned-up toggles — full EN & RU Read Me chapters live right inside the preset at zero token cost.',
                presetHref: 'downloads/preset/CANDY_CRUSH_REBUILD.json',
                presetDownloadName: 'CANDY CRUSH! REBUILD (GLOBAL).json',
                presetTags: [
                    'Chat Completion · Gemini',
                    'Updated GLOBAL Build',
                    'Full EN / RU Read Me Inside',
                    'GM Brain + 2 Prose Formats',
                    '5 Visual Modules',
                    'Clean Bypass',
                ],
                presetNotes: [
                    'Import the downloaded JSON file via Chat Completion Presets in SillyTavern.',
                    'All internal prompts are written in clean English, and full English READ ME chapters sit right at the top of the toggle list (switched OFF by default so they cost zero tokens — tap the pencil icon anytime to read!). Playing in English? Simply keep the Russian language toggle OFF.',
                    'Keep GM Brain, Sugar Rush (Prefill), and the single-line GEMINI ENGINE toggle switched ON together for smooth reasoning and fewer false refusals on Gemini.',
                    'All four companion visual Regex Theme Packs (Chameleon, Cinema Cut, Tarot Arcana, Obsidian Terminal) are available with live previews in the next section — keep only ONE pack enabled at a time.',
                ],
            },
            {
                id: 'regex',
                num: '03',
                title: 'Regex Packs',
                shortDesc: 'Four visual card themes (Chameleon, Cinema, Tarot, Terminal) with previews & files',
                status: '4 Packs · 20 Files',
                filled: true,
                art: 'assets/art/regex-themes-tree.jpg',
                artAlt: 'Night tree with glowing prisms and lanterns above dark water',
                ratioClass: 'ratio-3-2',
                placeholderTitle: 'Visual Regex Theme Packs for CANDY CRUSH! REBUILD',
                placeholderText: 'Four distinct visual card series styling your scene Trackers, Interactive props, Goals boards, Art frames, and OOC Beautiful Info sheets across 22 dynamic mood skins. Provided here as standalone files in case embedded preset scripts do not attach automatically or you want to switch themes. Keep only ONE pack (all 5 of its scripts) enabled at once.',
                regexPacks: [
                    {
                        slug: 'chameleon',
                        name: 'Chameleon',
                        badge: '5 Scripts · 22 Skins',
                        desc: 'Soft adaptive glassmorphism cards with smooth color accents that blend effortlessly into any setting or genre.',
                        packHref: 'downloads/regex/Chameleon_Pack.json',
                        packDownload: 'Chameleon_Pack.json',
                        shots: [
                            { src: 'assets/regex/chameleon_1.webp', label: 'Tracker · Interact', caption: 'Tracker (main & parallel) + Interactive Dossier' },
                            { src: 'assets/regex/chameleon_2.webp', label: 'Goals', caption: 'Goals — active plot arcs & NPC motives' },
                            { src: 'assets/regex/chameleon_3.webp', label: 'Art', caption: 'Art — framed scene illustration with caption' },
                            { src: 'assets/regex/chameleon_4.webp', label: 'Beautiful Info', caption: 'Beautiful Info — rich OOC scene dossier' },
                        ],
                        files: [
                            { mod: '1. Tracker', sub: 'Scene header with time, date, chapter & place', href: 'downloads/regex/Chameleon_1_TRACKER.json', dl: 'Chameleon_1_TRACKER.json', shotIdx: 0 },
                            { mod: '2. Goals', sub: 'Collapsible plot arcs & NPC personal goals', href: 'downloads/regex/Chameleon_2_GOALS.json', dl: 'Chameleon_2_GOALS.json', shotIdx: 1 },
                            { mod: '3. Interact', sub: 'Letters, clues, phone screens & scene artifacts', href: 'downloads/regex/Chameleon_3_INTERACT.json', dl: 'Chameleon_3_INTERACT.json', shotIdx: 0 },
                            { mod: '4. Art', sub: 'On-demand illustration frame & caption', href: 'downloads/regex/Chameleon_4_ART.json', dl: 'Chameleon_4_ART.json', shotIdx: 2 },
                            { mod: '5. Beautiful Info', sub: 'Styled OOC summaries, sheets & recaps', href: 'downloads/regex/Chameleon_5_BEAUTIFUL_INFO.json', dl: 'Chameleon_5_BEAUTIFUL_INFO.json', shotIdx: 3 },
                        ],
                    },
                    {
                        slug: 'cinema',
                        name: 'Cinema Cut',
                        badge: '5 Scripts · 22 Skins',
                        desc: 'Director viewfinder corners, crisp editorial framing, and clean cinematic typography.',
                        packHref: 'downloads/regex/Cinema_Cut_Pack.json',
                        packDownload: 'Cinema_Cut_Pack.json',
                        shots: [
                            { src: 'assets/regex/cinema_1.webp', label: 'Tracker · Interact', caption: 'Tracker (main & parallel) + Interactive Dossier' },
                            { src: 'assets/regex/cinema_2.webp', label: 'Goals', caption: 'Goals — active plot arcs & NPC motives' },
                            { src: 'assets/regex/cinema_3.webp', label: 'Art', caption: 'Art — framed scene illustration with caption' },
                            { src: 'assets/regex/cinema_4.webp', label: 'Beautiful Info', caption: 'Beautiful Info — rich OOC scene dossier' },
                        ],
                        files: [
                            { mod: '1. Tracker', sub: 'Scene header with time, date, chapter & place', href: 'downloads/regex/Cinema_Cut_1_TRACKER.json', dl: 'Cinema_Cut_1_TRACKER.json', shotIdx: 0 },
                            { mod: '2. Goals', sub: 'Collapsible plot arcs & NPC personal goals', href: 'downloads/regex/Cinema_Cut_2_GOALS.json', dl: 'Cinema_Cut_2_GOALS.json', shotIdx: 1 },
                            { mod: '3. Interact', sub: 'Letters, clues, phone screens & scene artifacts', href: 'downloads/regex/Cinema_Cut_3_INTERACT.json', dl: 'Cinema_Cut_3_INTERACT.json', shotIdx: 0 },
                            { mod: '4. Art', sub: 'On-demand illustration frame & caption', href: 'downloads/regex/Cinema_Cut_4_ART.json', dl: 'Cinema_Cut_4_ART.json', shotIdx: 2 },
                            { mod: '5. Beautiful Info', sub: 'Styled OOC summaries, sheets & recaps', href: 'downloads/regex/Cinema_Cut_5_BEAUTIFUL_INFO.json', dl: 'Cinema_Cut_5_BEAUTIFUL_INFO.json', shotIdx: 3 },
                        ],
                    },
                    {
                        slug: 'tarot',
                        name: 'Tarot Arcana',
                        badge: '5 Scripts · 22 Skins',
                        desc: 'Major Arcana crests, refined serif typography, delicate double borders, and dynamic arcana mood shifts.',
                        packHref: 'downloads/regex/Tarot_Arcana_Pack.json',
                        packDownload: 'Tarot_Arcana_Pack.json',
                        shots: [
                            { src: 'assets/regex/tarot_1.webp', label: 'Tracker · Interact', caption: 'Tracker (main & parallel) + Interactive Dossier' },
                            { src: 'assets/regex/tarot_2.webp', label: 'Goals', caption: 'Goals — active plot arcs & NPC motives' },
                            { src: 'assets/regex/tarot_3.webp', label: 'Art', caption: 'Art — framed scene illustration with caption' },
                            { src: 'assets/regex/tarot_4.webp', label: 'Beautiful Info', caption: 'Beautiful Info — rich OOC scene dossier' },
                        ],
                        files: [
                            { mod: '1. Tracker', sub: 'Scene header with time, date, chapter & place', href: 'downloads/regex/Tarot_Arcana_1_TRACKER.json', dl: 'Tarot_Arcana_1_TRACKER.json', shotIdx: 0 },
                            { mod: '2. Goals', sub: 'Collapsible plot arcs & NPC personal goals', href: 'downloads/regex/Tarot_Arcana_2_GOALS.json', dl: 'Tarot_Arcana_2_GOALS.json', shotIdx: 1 },
                            { mod: '3. Interact', sub: 'Letters, clues, phone screens & scene artifacts', href: 'downloads/regex/Tarot_Arcana_3_INTERACT.json', dl: 'Tarot_Arcana_3_INTERACT.json', shotIdx: 0 },
                            { mod: '4. Art', sub: 'On-demand illustration frame & caption', href: 'downloads/regex/Tarot_Arcana_4_ART.json', dl: 'Tarot_Arcana_4_ART.json', shotIdx: 2 },
                            { mod: '5. Beautiful Info', sub: 'Styled OOC summaries, sheets & recaps', href: 'downloads/regex/Tarot_Arcana_5_BEAUTIFUL_INFO.json', dl: 'Tarot_Arcana_5_BEAUTIFUL_INFO.json', shotIdx: 3 },
                        ],
                    },
                    {
                        slug: 'terminal',
                        name: 'Obsidian Terminal',
                        badge: '5 Scripts · 22 Skins',
                        desc: 'High-contrast graphite HUD with a bold clock readout and shape-shifting borders across 22 mood skins.',
                        packHref: 'downloads/regex/Obsidian_Terminal_Pack.json',
                        packDownload: 'Obsidian_Terminal_Pack.json',
                        shots: [
                            { src: 'assets/regex/terminal_1.webp', label: 'Tracker · Interact', caption: 'Tracker (main & parallel) + Interactive Dossier' },
                            { src: 'assets/regex/terminal_2.webp', label: 'Goals', caption: 'Goals — active plot arcs & NPC motives' },
                            { src: 'assets/regex/terminal_3.webp', label: 'Art', caption: 'Art — framed scene illustration with caption' },
                            { src: 'assets/regex/terminal_4.webp', label: 'Beautiful Info', caption: 'Beautiful Info — rich OOC scene dossier' },
                        ],
                        files: [
                            { mod: '1. Tracker', sub: 'Scene header with time, date, chapter & place', href: 'downloads/regex/Obsidian_Terminal_1_TRACKER.json', dl: 'Obsidian_Terminal_1_TRACKER.json', shotIdx: 0 },
                            { mod: '2. Goals', sub: 'Collapsible plot arcs & NPC personal goals', href: 'downloads/regex/Obsidian_Terminal_2_GOALS.json', dl: 'Obsidian_Terminal_2_GOALS.json', shotIdx: 1 },
                            { mod: '3. Interact', sub: 'Letters, clues, phone screens & scene artifacts', href: 'downloads/regex/Obsidian_Terminal_3_INTERACT.json', dl: 'Obsidian_Terminal_3_INTERACT.json', shotIdx: 0 },
                            { mod: '4. Art', sub: 'On-demand illustration frame & caption', href: 'downloads/regex/Obsidian_Terminal_4_ART.json', dl: 'Obsidian_Terminal_4_ART.json', shotIdx: 2 },
                            { mod: '5. Beautiful Info', sub: 'Styled OOC summaries, sheets & recaps', href: 'downloads/regex/Obsidian_Terminal_5_BEAUTIFUL_INFO.json', dl: 'Obsidian_Terminal_5_BEAUTIFUL_INFO.json', shotIdx: 3 },
                        ],
                    },
                ],
                regexHelp: [
                    'In SillyTavern, open Extensions -> Regex and click Import.',
                    'Download any Full Pack (5-in-1) JSON — SillyTavern will import and enable all 5 scripts in a single step — or grab individual modules from the dropdown list.',
                    'Make sure only ONE theme pack of the four is enabled at any time so cards do not render twice.',
                ],
            },
            {
                id: 'themes',
                num: '04',
                title: 'UI Themes',
                shortDesc: 'Upcoming calm palettes and interface skins for SillyTavern',
                status: 'Planned',
                art: 'assets/art/welcome-wide.jpg',
                artAlt: 'Moonlit garden with wrought-iron gates and warm conservatory',
                ratioClass: 'ratio-16-9',
                placeholderTitle: 'Future SillyTavern UI Themes',
                placeholderText: 'Reserved for upcoming standalone SillyTavern interface themes.',
            },
            {
                id: 'extensions',
                num: '05',
                title: 'Extensions',
                shortDesc: 'Modular character, world, Gacha, Swipes & AU studio for SillyTavern (EN / RU)',
                status: 'Public Beta v2',
                filled: true,
                art: 'assets/art/forge-astrolabe.jpg',
                artAlt: 'Brass astrolabe, carved key, and warm lantern among night violets',
                ratioClass: 'ratio-1-1',
                placeholderTitle: 'NexusMatch Forge [Public Beta v2] — Character, World & Scenario Studio',
                placeholderText: 'My flagship public SillyTavern extension with a 100% native English & Russian UI: Infinite Hero & World Swipes, 1★–5★ Astral Gacha & Soul Alchemy Altar with Ascension, Character from Art & Music (Vision + Audio Vault), Blitz Interview, Concept Art Bureau, safe AU Porter, Native SD + SillyImages support, and full V2 Editor. Explore the interactive guide online or grab the illustrated PDF below.',
                guideHref: 'nexus-match-forge-en.html',
                pdfHref: 'downloads/guides/NexusMatch_Forge_EN_Guide.pdf',
                pdfDownloadName: 'NexusMatch_Forge_EN_Guide.pdf',
                repoHref: 'https://github.com/Gerodot535/st-nexus-match-forge',
            },
            {
                id: 'misc',
                num: '06',
                title: 'Misc & Notes',
                shortDesc: 'Handy patches, terminal guides, templates & creator notes',
                status: 'Patch · Gemini 4',
                filled: true,
                art: 'assets/art/welcome-mobile.jpg',
                artAlt: 'Stone steps among lavender leading to an oak tower door with a lantern',
                ratioClass: 'ratio-3-2',
                placeholderTitle: 'Useful Tools, Patches & Setup Notes',
                placeholderText: 'Practical scripts and step-by-step notes for keeping SillyTavern smooth on both Android and desktop.',
                miscNotes: [
                    {
                        title: 'SillyTavern Patch for the Gemini 4 Lineup',
                        badge: 'Neon · Hydrogen · Carbon · Argon',
                        desc: 'A single-file patch that adds gemini-4-neon, gemini-4-hydrogen, gemini-4-carbon, and gemini-4-argon to SillyTavern with 1M context, image/video/audio inlining, Web Search, proper thinking levels (low / medium / high / xhigh via Reasoning Effort), thoughtSignature support, and prefill protection. Automatically backs up original files and creates a one-command restore script.',
                        tags: [
                            '1M Context & Media',
                            'Thinking: low / med / high / xhigh',
                            'Auto-Backup & Safe Rollback',
                            'Android (Termux) & PC',
                        ],
                        dlHref: 'downloads/patches/gemini4_patch_final.sh',
                        dlName: 'gemini4_patch_final.sh',
                        guides: [
                            {
                                title: 'Install on PC (Windows / macOS / Linux via Terminal)',
                                steps: [
                                    'Download gemini4_patch_final.sh using the button above — your browser will save it straight into your Downloads folder.',
                                    'Open a Terminal inside your SillyTavern folder. On Windows, right-click inside your SillyTavern folder and choose "Open Git Bash here" (Git for Windows includes bash). On macOS or Linux, open the built-in Terminal and navigate to your SillyTavern folder:<code class="note-cmd">cd ~/SillyTavern</code>',
                                    'Run the downloaded patch script from your Downloads folder:<code class="note-cmd">bash ~/Downloads/gemini4_patch_final.sh</code>',
                                    'Using Windows PowerShell instead of Git Bash? Open PowerShell inside your SillyTavern folder and run:<code class="note-cmd">&amp; "C:\\Program Files\\Git\\bin\\bash.exe" "$env:USERPROFILE\\Downloads\\gemini4_patch_final.sh"</code>',
                                    'Restart SillyTavern and refresh the browser tab. To use xhigh reasoning on Neon or Hydrogen, set Reasoning Effort to Maximum. Need to undo? Run:<code class="note-cmd">bash ~/restore_st_gemini4_backup.sh</code>',
                                ],
                            },
                            {
                                title: 'Install on Android (Termux)',
                                steps: [
                                    'Download gemini4_patch_final.sh using the button above — your browser saves it straight into your phone Downloads folder.',
                                    'Open Termux. If you have not granted storage access yet, run once and allow access:<code class="note-cmd">termux-setup-storage</code>',
                                    'Run the patch straight from Downloads:<code class="note-cmd">bash ~/storage/downloads/gemini4_patch_final.sh</code>',
                                    'Restart SillyTavern and refresh the page. If you ever want to roll back to original files:<code class="note-cmd">bash ~/restore_st_gemini4_backup.sh</code>',
                                ],
                            },
                        ],
                        aiHelpNote: 'Finding terminal commands tricky or unsure about any step? Just copy this guide (or your terminal message) and ask any AI assistant to explain everything step by step for your exact device.',
                    },
                ],
            },
        ];
    }

    return [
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
            shortDesc: 'CANDY CRUSH! REBUILD — легкий и точный пресет для живой прозы, логики и ритма',
            status: 'GLOBAL Релиз',
            filled: true,
            art: 'assets/art/preset-grimoire.jpg',
            artAlt: 'Раскрытый гримуар со светящимися журавликами, карманными часами и чернильницей',
            ratioClass: 'ratio-3-2',
            placeholderTitle: 'CANDY CRUSH! REBUILD — швейцарский нож для живого РП в SillyTavern',
            placeholderText: 'Пересобранный с нуля, вдвое более лёгкий и собранный пресет для Chat Completion и Gemini. Внутри коробки: проактивный мозг мастера GM Brain, который сверяет хронологию, секреты и мотивы героев до первой строчки (убивая «попугая» и подхалимаж NPC), два формата прозы на выбор (книжная классика или живой сценарий), пластичный блок писательского стиля, дышащий Живой мир с синхронными параллельными ветками, пять лёгких визуальных модулей на регексах, единая полка канона DATABASE и чистая связка обхода для Gemini. Обновлённая сборка GLOBAL с исправленными мелкими багами и почищенными тоглами — подробные главы READ ME (RU / EN) вшиты прямо внутрь и не тратят токены.',
            presetHref: 'downloads/preset/CANDY_CRUSH_REBUILD.json',
            presetDownloadName: 'CANDY CRUSH! REBUILD (GLOBAL).json',
            presetTags: [
                'Chat Completion · Gemini',
                'Обновлённая сборка GLOBAL',
                'RU / EN Read Me внутри',
                'GM Brain + 2 формата',
                '5 визуальных модулей',
                'Чистый обход',
            ],
            presetNotes: [
                'Импортируйте скачанный JSON-файл в настройках Chat Completion Presets в SillyTavern.',
                'Все справочные блоки READ ME по умолчанию выключены и не тратят токены — открывайте их значком карандаша, когда захотите прочитать подсказки на русском или английском.',
                'Держите включёнными вместе GM Brain, Sugar Rush (Prefill) и пустой тогл GEMINI ENGINE — эта связка сохраняет живое мышление и защищает от случайных отказов Gemini.',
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
            shortDesc: 'Первое публичное расширение для создания персонажей, миров и сценариев (RU / EN)',
            status: 'Public Beta v2',
            filled: true,
            art: 'assets/art/forge-astrolabe.jpg',
            artAlt: 'Латунная астролябия, резной ключ и теплый фонарь среди ночных фиалок',
            ratioClass: 'ratio-1-1',
            placeholderTitle: 'NexusMatch Forge [Public Beta v2] — студия персонажей, миров и сценариев',
            placeholderText: 'Моё первое публичное расширение для SillyTavern: бесконечные свайпы, Астральная Гача и Возвышение в Алтаре, образ по арту и музыке с личной фонотекой, встроенный SD и SillyImages, Блиц, AU и V2-редактор. Ниже — интерактивный веб-путеводитель, PDF-руководство и ссылка на GitHub.',
            guideHref: 'nexus-match-forge.html',
            pdfHref: 'downloads/guides/NexusMatch_Forge_RU_Guide.pdf',
            pdfDownloadName: 'NexusMatch_Forge_RU_Guide.pdf',
            repoHref: 'https://github.com/Gerodot535/st-nexus-match-forge',
        },
        {
            id: 'misc',
            num: '06',
            title: 'Прочее и заметки',
            shortDesc: 'Полезные патчи, инструкции для терминала, шпаргалки и заметки',
            status: 'Патч · Gemini 4',
            filled: true,
            art: 'assets/art/welcome-mobile.jpg',
            artAlt: 'Каменные ступени среди лаванды к дубовой двери башни с фонарем',
            ratioClass: 'ratio-3-2',
            placeholderTitle: 'Полезные патчи и заметки по настройке',
            placeholderText: 'Практичные скрипты и понятные пошаговые инструкции для комфортной работы SillyTavern на Android и ПК.',
            miscNotes: [
                {
                    title: 'Патч SillyTavern для всей линейки Gemini 4',
                    badge: 'Neon · Hydrogen · Carbon · Argon',
                    desc: 'Один скрипт добавляет в меню и движок SillyTavern модели gemini-4-neon, gemini-4-hydrogen, gemini-4-carbon и gemini-4-argon: контекст 1M, отправку фото, видео и аудио, Web Search, корректные уровни мышления (low / medium / high / xhigh через Reasoning Effort), подписи мыслей thoughtSignature и защиту префилла. Перед изменением файлов патч автоматически создаёт резервную копию оригиналов и скрипт быстрого отката.',
                    tags: [
                        'Контекст 1M и медиа',
                        'Мышление: low / med / high / xhigh',
                        'Авто-бэкап и быстрый откат',
                        'Android (Termux) и ПК',
                    ],
                    dlHref: 'downloads/patches/gemini4_patch_final.sh',
                    dlName: 'gemini4_patch_final.sh',
                    guides: [
                        {
                            title: 'Установка на ПК (Windows / macOS / Linux через Терминал)',
                            steps: [
                                'Нажмите кнопку выше и скачайте файл gemini4_patch_final.sh — браузер сохранит его в вашу стандартную папку Загрузки (Downloads).',
                                'Откройте терминал в папке с SillyTavern. На Windows удобнее всего нажать правой кнопкой внутри папки SillyTavern и выбрать «Open Git Bash here» (Git for Windows уже включает bash). На macOS и Linux откройте обычный Терминал и перейдите в папку Таверны:<code class="note-cmd">cd ~/SillyTavern</code>',
                                'Запустите скачанный патч из папки Загрузки одной командой:<code class="note-cmd">bash ~/Downloads/gemini4_patch_final.sh</code>',
                                'Если на Windows вы используете обычный PowerShell вместо Git Bash, перейдите в папку SillyTavern и выполните:<code class="note-cmd">&amp; "C:\\Program Files\\Git\\bin\\bash.exe" "$env:USERPROFILE\\Downloads\\gemini4_patch_final.sh"</code>',
                                'Перезапустите SillyTavern и обновите вкладку браузера. Для режима xhigh у Neon и Hydrogen выберите Reasoning Effort -> Maximum. Если понадобится вернуть оригинальные файлы:<code class="note-cmd">bash ~/restore_st_gemini4_backup.sh</code>',
                            ],
                        },
                        {
                            title: 'Установка на Android (Termux)',
                            steps: [
                                'Нажмите кнопку выше и скачайте файл gemini4_patch_final.sh — браузер сохранит его прямо в папку «Загрузки» (Downloads) на телефоне.',
                                'Откройте Termux. Если вы ещё ни разу не выдавали доступ к памяти устройства, выполните один раз и подтвердите запрос:<code class="note-cmd">termux-setup-storage</code>',
                                'Запустите патч прямо из папки Загрузки:<code class="note-cmd">bash ~/storage/downloads/gemini4_patch_final.sh</code>',
                                'Перезапустите SillyTavern и обновите страницу. Если захотите откатить изменения обратно к оригиналам:<code class="note-cmd">bash ~/restore_st_gemini4_backup.sh</code>',
                            ],
                        },
                    ],
                    aiHelpNote: 'Если терминал и команды кажутся вам сложными или что-то пошло не так — просто скопируйте эту инструкцию (или текст ошибки из терминала) и попросите любую нейросеть подробно объяснить всё простыми словами под ваше устройство.',
                },
            ],
        },
    ];
}

const TG_ICON = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21.5 3.5 2.5 11l7 2.8 2.8 6.7 3.7-4.3 4.2 3.3 1.3-16Z"/><path d="M9.5 13.8 21.5 3.5"/></svg>';
const GH_ICON = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>';
const DL_ICON = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M5 21h14"/></svg>';
const RX_ICON = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h16"/><path d="M4 12h10"/><path d="M4 17h16"/><circle cx="18" cy="12" r="2"/></svg>';
const CHEVRON_ICON = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>';
const EYE_ICON = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>';
const ZOOM_ICON = '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.35-4.35"/></svg>';

function detectInitialLang() {
    try {
        const q = new URLSearchParams(window.location.search).get('lang');
        if (q === 'en' || q === 'ru') {
            localStorage.setItem('gerodot_lang', q);
            return q;
        }
        const saved = localStorage.getItem('gerodot_lang');
        if (saved === 'en' || saved === 'ru') return saved;
    } catch {}
    const nav = String(navigator.language || navigator.userLanguage || '').toLowerCase();
    return /^(ru|uk|be|kk)\b/.test(nav) ? 'ru' : 'en';
}

document.addEventListener('DOMContentLoaded', () => {
    const gate = document.getElementById('welcomeGate');
    const enterBtn = document.getElementById('enterSiteBtn');
    const reopenGateBtn = document.getElementById('reopenGateBtn');
    const themeToggleBtn = document.getElementById('themeToggleBtn');
    const gateLangBtn = document.getElementById('gateLangBtn');
    const langToggleBtn = document.getElementById('langToggleBtn');
    const tocGrid = document.getElementById('tocGrid');
    const chapterViewer = document.getElementById('chapterViewer');

    let currentLang = detectInitialLang();
    let chapters = getChapters(currentLang);
    let activeId = chapters[0].id;

    try {
        if (localStorage.getItem('gerodot_theme') === 'paper') {
            document.documentElement.setAttribute('data-theme', 'paper');
        }
        if (sessionStorage.getItem('gerodot_gate_opened') === '1') {
            gate.classList.add('is-hidden');
            document.body.classList.remove('gate-locked');
        }
    } catch {}

    function unlockGate() {
        gate.classList.add('is-hidden');
        document.body.classList.remove('gate-locked');
        try {
            sessionStorage.setItem('gerodot_gate_opened', '1');
        } catch {}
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
        try { localStorage.setItem('gerodot_theme', next); } catch {}
    });

    function setText(id, val) {
        const el = document.getElementById(id);
        if (el) el.textContent = val;
    }

    function applyStaticTranslations() {
        const ui = SITE_UI[currentLang];
        document.documentElement.lang = currentLang;
        document.title = ui.docTitle;
        setText('gateTitle', ui.gateTitle);
        setText('gateSubtitle', ui.gateSubtitle);
        setText('enterSiteText', ui.enterBtn);
        setText('gateLangLabel', ui.switchToLabel);
        setText('langToggleLabel', ui.switchToLabel);
        setText('reopenGateText', ui.reopenGate);
        setText('themeToggleText', ui.themeToggle);
        setText('heroEyebrow', ui.heroEyebrow);
        setText('heroHeading', ui.heroHeading);
        setText('heroLead', ui.heroLead);
        setText('tocHeading', ui.tocHeading);
        setText('tocMeta', ui.tocMeta);
        setText('footerText', ui.footer);
        setText('rxLightboxCloseText', ui.lbClose);
    }

    function toggleLanguage() {
        currentLang = currentLang === 'ru' ? 'en' : 'ru';
        try { localStorage.setItem('gerodot_lang', currentLang); } catch {}
        try {
            const url = new URL(window.location.href);
            url.searchParams.set('lang', currentLang);
            window.history.replaceState({}, '', url.toString());
        } catch {}
        chapters = getChapters(currentLang);
        applyStaticTranslations();
        renderToc();
        const activeCh = chapters.find((c) => c.id === activeId) || chapters[0];
        renderChapter(activeCh);
        if (!lb.hidden && lbCurrentPackSlug) {
            const rxCh = chapters.find((c) => c.id === 'regex');
            const updatedPack = rxCh?.regexPacks?.find((p) => p.slug === lbCurrentPackSlug);
            if (updatedPack) {
                lbCurrentPack = updatedPack;
                updateRxLightbox();
            }
        }
    }

    if (gateLangBtn) gateLangBtn.addEventListener('click', toggleLanguage);
    if (langToggleBtn) langToggleBtn.addEventListener('click', toggleLanguage);

    function renderChapter(chapter) {
        const ui = SITE_UI[currentLang];
        let actionsHtml = '';
        if (chapter.tgHref || chapter.githubHref) {
            actionsHtml = `<div class="chapter-actions">
                ${chapter.tgHref ? `<a href="${chapter.tgHref}" target="_blank" rel="noopener" class="enter-btn action-btn-primary">${TG_ICON}<span>${ui.tgBtn}</span></a>` : ''}
                ${chapter.githubHref ? `<a href="${chapter.githubHref}" target="_blank" rel="noopener" class="ghost-btn action-btn-ghost">${GH_ICON}<span>${ui.ghAuthorBtn}</span></a>` : ''}
            </div>`;
        } else if (chapter.guideHref) {
            actionsHtml = `<div class="chapter-actions">
                <a href="${chapter.guideHref}" class="enter-btn action-btn-primary"><span>${ui.openGuideBtn}</span></a>
                ${chapter.pdfHref ? `<a href="${chapter.pdfHref}" download="${chapter.pdfDownloadName || ''}" class="ghost-btn action-btn-ghost">${DL_ICON}<span>${ui.dlGuidePdfBtn}</span></a>` : ''}
                ${chapter.repoHref ? `<a href="${chapter.repoHref}" target="_blank" rel="noopener" class="ghost-btn action-btn-ghost">${GH_ICON}<span>${ui.ghBetaBtn}</span></a>` : ''}
            </div>`;
        } else if (chapter.presetHref) {
            const tagsHtml = Array.isArray(chapter.presetTags)
                ? `<div class="preset-tags">${chapter.presetTags.map((t) => `<span class="preset-tag">${t}</span>`).join('')}</div>`
                : '';
            const notesHtml = Array.isArray(chapter.presetNotes)
                ? `<details class="site-spoiler">
                    <summary><span>${ui.presetNotesSummary}</span><span class="spoiler-chevron">${CHEVRON_ICON}</span></summary>
                    <div class="spoiler-content">
                        <ul class="spoiler-list">${chapter.presetNotes.map((n) => `<li>${n}</li>`).join('')}</ul>
                    </div>
                </details>`
                : '';
            actionsHtml = `
                ${tagsHtml}
                <div class="chapter-actions">
                    <a href="${chapter.presetHref}" download="${chapter.presetDownloadName}" class="enter-btn action-btn-primary">${DL_ICON}<span>${ui.dlPresetBtn}</span></a>
                    <button type="button" class="ghost-btn action-btn-ghost" data-jump-chapter="regex">${RX_ICON}<span>${ui.jumpRegexBtn}</span></button>
                </div>
                ${notesHtml}
            `;
        } else if (Array.isArray(chapter.regexPacks)) {
            const packsHtml = chapter.regexPacks.map((pack, pIdx) => {
                const shotsHtml = Array.isArray(pack.shots)
                    ? `<div class="rx-preview-grid">
                        ${pack.shots.map((sh, sIdx) => `
                            <button type="button" class="rx-shot-btn" data-rx-pack="${pIdx}" data-rx-shot="${sIdx}" aria-label="${ui.enlargeAria(pack.name, sh.label)}">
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
                        <a href="${pack.packHref}" download="${pack.packDownload}" class="enter-btn action-btn-primary">${DL_ICON}<span>${ui.dlFullPackBtn}</span></a>
                    </div>
                    <details class="site-spoiler">
                        <summary><span>${ui.singleFilesSummary(pack.files.length)}</span><span class="spoiler-chevron">${CHEVRON_ICON}</span></summary>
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
                                        <button type="button" class="regex-eye-btn" data-rx-pack="${pIdx}" data-rx-shot="${f.shotIdx ?? 0}" title="${ui.viewTitle(f.mod)}">
                                            ${EYE_ICON}<span>${ui.viewBtn}</span>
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
                    <summary><span>${ui.regexHelpSummary}</span><span class="spoiler-chevron">${CHEVRON_ICON}</span></summary>
                    <div class="spoiler-content">
                        <ul class="spoiler-list">${chapter.regexHelp.map((h) => `<li>${h}</li>`).join('')}</ul>
                    </div>
                </details>`
                : '';

            actionsHtml = `<div class="regex-packs-grid">${packsHtml}</div>${helpHtml}`;
        } else if (Array.isArray(chapter.miscNotes)) {
            const notesCardsHtml = chapter.miscNotes.map((note) => {
                const tagsHtml = Array.isArray(note.tags)
                    ? `<div class="preset-tags">${note.tags.map((t) => `<span class="preset-tag">${t}</span>`).join('')}</div>`
                    : '';
                const guidesHtml = Array.isArray(note.guides)
                    ? note.guides.map((g, idx) => `
                        <details class="site-spoiler"${idx === 0 ? ' open' : ''}>
                            <summary><span>${g.title}</span><span class="spoiler-chevron">${CHEVRON_ICON}</span></summary>
                            <div class="spoiler-content">
                                <ol class="note-steps">${g.steps.map((s) => `<li>${s}</li>`).join('')}</ol>
                            </div>
                        </details>
                    `).join('')
                    : '';
                const aiHelpHtml = note.aiHelpNote
                    ? `<div class="note-callout">${note.aiHelpNote}</div>`
                    : '';
                return `
                    <div class="misc-card">
                        <div class="misc-card-head">
                            <h4 class="misc-card-title">${note.title}</h4>
                            ${note.badge ? `<span class="regex-pack-badge">${note.badge}</span>` : ''}
                        </div>
                        <p class="misc-card-desc">${note.desc}</p>
                        ${tagsHtml}
                        <div class="chapter-actions">
                            <a href="${note.dlHref}" download="${note.dlName}" class="enter-btn action-btn-primary">${DL_ICON}<span>${ui.dlPatchBtn}</span></a>
                        </div>
                        ${guidesHtml}
                        ${aiHelpHtml}
                    </div>
                `;
            }).join('');
            actionsHtml = `<div class="misc-cards-grid">${notesCardsHtml}</div>`;
        }

        chapterViewer.innerHTML = `
            <div class="chapter-layout">
                <div class="chapter-art ${chapter.ratioClass}">
                    <img src="${chapter.art}" alt="${chapter.artAlt}" loading="eager">
                </div>
                <div class="chapter-body">
                    <span class="chapter-kicker">${ui.sectionPrefix} ${chapter.num} · ${chapter.status}</span>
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
                const targetCh = chapters.find((c) => c.id === targetId);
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

    function renderToc() {
        tocGrid.innerHTML = '';
        for (const ch of chapters) {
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
    let lbCurrentPackSlug = null;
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
        lbCounter.textContent = SITE_UI[currentLang].lbCounter(lbShotIndex + 1, shots.length);
    }

    function openRxLightbox(pack, startIdx) {
        lbCurrentPack = pack;
        lbCurrentPackSlug = pack.slug;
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

    applyStaticTranslations();
    renderToc();
    renderChapter(chapters[0]);

    document.addEventListener('contextmenu', (e) => {
        if (e.target.closest('.gate-backdrop, .hero-art-wrap, .chapter-art')) {
            e.preventDefault();
        }
    });
});
