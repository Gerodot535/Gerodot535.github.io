# ==============================================================================
# Финальный патч SillyTavern для всей линейки Gemini 4:
#   - gemini-4-neon     (thinking: low / medium / high / xhigh)
#   - gemini-4-hydrogen (thinking: low / medium / high / xhigh)
#   - gemini-4-carbon   (thinking: low / medium / high)
#   - gemini-4-argon    (thinking: low / medium / high)
#
# Откат к оригиналам: bash ~/restore_st_gemini4_backup.sh
# ==============================================================================

cat << 'EOF_G4FINAL' > ~/patch_st_gemini4_final.mjs
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const home = process.env.HOME || process.env.USERPROFILE || '/data/data/com.termux/files/home';
const candidates = [
    process.env.ST_DIR || '',
    path.join(home, 'SillyTavern'),
    path.join(home, 'sillytavern'),
    process.cwd(),
].filter(Boolean);

let stDir = '';
for (const c of candidates) {
    if (fs.existsSync(path.join(c, 'public/scripts/openai.js'))) {
        stDir = c;
        break;
    }
}

if (!stDir) {
    console.error('[ERROR] Папка SillyTavern не найдена. Перейди в папку SillyTavern (cd ~/SillyTavern) и запусти снова.');
    process.exit(1);
}

const backupDir = path.join(home, 'st_gemini4_backup');
fs.mkdirSync(backupDir, { recursive: true });

const targetFiles = [
    'public/index.html',
    'public/scripts/openai.js',
    'src/endpoints/backends/chat-completions.js',
    'src/prompt-converters.js',
];

const indexHtmlPath = path.join(stDir, 'public/index.html');
const openaiPath = path.join(stDir, 'public/scripts/openai.js');
const ccPath = path.join(stDir, 'src/endpoints/backends/chat-completions.js');
const pcPath = path.join(stDir, 'src/prompt-converters.js');

const g4Models = [
    'gemini-4-neon',
    'gemini-4-carbon',
    'gemini-4-hydrogen',
    'gemini-4-argon',
];
const g4Pattern = 'gemini-4|neon|argon|carbon|hydrogen';

function isAlreadyFullyInstalled() {
    try {
        const html = fs.existsSync(indexHtmlPath) ? fs.readFileSync(indexHtmlPath, 'utf8') : '';
        const oai = fs.readFileSync(openaiPath, 'utf8');
        const cc = fs.readFileSync(ccPath, 'utf8');
        const pc = fs.readFileSync(pcPath, 'utf8');

        const htmlOk = !html || g4Models.every(m => html.includes('value="' + m + '"'));
        const oaiOk = oai.includes('gemini-4|neon') && oai.includes("'neon'");
        const ccOk = /const isThinkingConfigModel\s*=\s*m\s*=>[^\n]*neon/.test(cc)
            && /const noSamplingModel\s*=\s*\/gemini-[^/]+neon[^/]*\/i\.test\(model\)/.test(cc);
        const pcOk = pc.includes('const getGemini4FinalBudget = true;')
            && /const noPrefillModel\s*=\s*\/gemini-[^/]+neon[^/]*\/i\.test\(model\)/.test(pc);

        if (!(htmlOk && oaiOk && ccOk && pcOk)) return false;

        execFileSync('node', ['--check', openaiPath], { stdio: 'pipe' });
        execFileSync('node', ['--check', ccPath], { stdio: 'pipe' });
        execFileSync('node', ['--check', pcPath], { stdio: 'pipe' });
        return true;
    } catch {
        return false;
    }
}

if (isAlreadyFullyInstalled()) {
    console.log('[OK] Всё уже установлено и работает! (Neon, Carbon, Hydrogen, Argon + 1M + медиа + поиск + xhigh)');
    process.exit(0);
}

// 1. Бэкап оригиналов (если уже есть чистый бэкап — берём его за базу)
let hadBackup = false;
for (const rel of targetFiles) {
    const full = path.join(stDir, rel);
    const bkp = path.join(backupDir, rel.replace(/\//g, '__'));
    if (fs.existsSync(bkp)) {
        hadBackup = true;
    } else if (fs.existsSync(full)) {
        fs.copyFileSync(full, bkp);
    }
}

if (hadBackup) {
    for (const rel of targetFiles) {
        const full = path.join(stDir, rel);
        const bkp = path.join(backupDir, rel.replace(/\//g, '__'));
        if (fs.existsSync(bkp)) fs.copyFileSync(bkp, full);
    }
    console.log('[INFO] Обновляю патч с чистой базы из бэкапа:', backupDir);
} else {
    console.log('[INFO] Создана резервная копия оригиналов:', backupDir);
}

// 2. public/index.html — меню Google AI Studio и Vertex AI
if (fs.existsSync(indexHtmlPath)) {
    let html = fs.readFileSync(indexHtmlPath, 'utf8');
    let htmlChanged = false;
    for (const selectId of ['model_google_select', 'model_vertexai_select']) {
        const selectRe = new RegExp('(<select[^>]*id="' + selectId + '"[^>]*>\\s*)');
        if (selectRe.test(html)) {
            const missing = g4Models.filter(
                m => !new RegExp('id="' + selectId + '"[\\s\\S]{0,1800}value="' + m + '"').test(html)
            );
            if (missing.length > 0) {
                const block = missing
                    .map(m => '<option value="' + m + '">' + m + '</option>')
                    .join('\n                                ') + '\n                                ';
                html = html.replace(selectRe, '$1' + block);
                htmlChanged = true;
            }
        }
    }
    if (htmlChanged) {
        fs.writeFileSync(indexHtmlPath, html, 'utf8');
        console.log('[OK] Модели gemini-4-neon, carbon, hydrogen, argon добавлены в меню.');
    }
}

// 3. public/scripts/openai.js — 1M контекст, Фото, Видео, Аудио, Web Search, прокси
let oai = fs.readFileSync(openaiPath, 'utf8');

if (!oai.includes('gemini-4|neon')) {
    if (oai.includes('gemini-4|argon|carbon|hydrogen')) {
        oai = oai.replace(/gemini-4\|argon\|carbon\|hydrogen/g, g4Pattern);
    } else if (/(\[\/gemma-3\/,\s*max_32k\],)/.test(oai)) {
        oai = oai.replace(
            /(\[\/gemma-3\/,\s*max_32k\],)/,
            '$1\n        [/' + g4Pattern + '/i, max_1mil],'
        );
    } else if (/(const contextMap\s*=\s*\[)/.test(oai)) {
        oai = oai.replace(
            /(const contextMap\s*=\s*\[)/,
            '$1\n        [/' + g4Pattern + '/i, max_1mil],'
        );
    }
}

if (!oai.includes("'neon'")) {
    if (oai.includes("'gemini-4', 'argon', 'carbon', 'hydrogen',")) {
        oai = oai.replace(
            /'gemini-4', 'argon', 'carbon', 'hydrogen',/g,
            "'gemini-4', 'neon', 'argon', 'carbon', 'hydrogen',"
        );
    } else {
        oai = oai.replace(
            /'gemini-3',/g,
            "'gemini-3', 'gemini-4', 'neon', 'argon', 'carbon', 'hydrogen',"
        );
    }
}

if (!oai.includes('videoSupportedModels.some(m => oai_settings.openai_model')) {
    oai = oai.replace(
        /(export function isVideoInliningSupported\(\)\s*\{[\s\S]*?switch\s*\(oai_settings\.chat_completion_source\)\s*\{)/,
        '$1\n        case chat_completion_sources.OPENAI:\n            return videoSupportedModels.some(m => oai_settings.openai_model.toLowerCase().includes(m));'
    );
}

oai = oai.replace(/\/google\\\/gemini\/i/g, '/google\\\/gemini|gemini-4/i');
oai = oai.replace(/gemini-\(2\|3\)/g, 'gemini-(2|3|4)');
oai = oai.replace(/gemini-\[23\]/g, 'gemini-[234]');
fs.writeFileSync(openaiPath, oai, 'utf8');
console.log('[OK] Фронтенд готов: 1M контекст, Фото, Видео, Аудио, поиск и прокси.');

// 4. src/endpoints/backends/chat-completions.js — Thinking, Google Search, No-Sampling
let cc = fs.readFileSync(ccPath, 'utf8');

if (!/const isThinkingConfigModel\s*=\s*m\s*=>[^\n]*gemini-4/.test(cc)) {
    cc = cc.replace(
        /(const isThinkingConfigModel\s*=\s*m\s*=>\s*)/,
        '$1/' + g4Pattern + '/i.test(m) || '
    );
}
cc = cc.replace(/gemini-4\|argon\|carbon\|hydrogen/g, g4Pattern);

if (!/const noSamplingModel\s*=\s*\/gemini-[^/]+neon/.test(cc)) {
    cc = cc.replace(
        /(const noSamplingModel\s*=\s*\/)(gemini-[^/]+)(\/)(i?\.test\(model\))/,
        '$1$2|' + g4Pattern + '$3i.test(model)'
    );
}
cc = cc.replace(/(const noSamplingModel\s*=\s*\/gemini-[^/]+)\/\.test\(model\)/, '$1/i.test(model)');
cc = cc.replace(/gemini-\(2\|3\)/g, 'gemini-(2|3|4)');
cc = cc.replace(/gemini-\[23\]/g, 'gemini-[234]');
fs.writeFileSync(ccPath, cc, 'utf8');
console.log('[OK] Бэкенд готов: thinkingConfig (включая xhigh), Google Search и No-Sampling.');

// 5. src/prompt-converters.js — Prefill, thoughtSignature, mediaResolution, Thinking Levels
let pc = fs.readFileSync(pcPath, 'utf8');

pc = pc.replace(/gemini-4\|argon\|carbon\|hydrogen/g, g4Pattern);
if (!/const noPrefillModel\s*=\s*\/gemini-[^/]+neon/.test(pc)) {
    pc = pc.replace(
        /(const noPrefillModel\s*=\s*\/)(gemini-[^/]+)(\/)(i?\.test\(model\))/,
        '$1$2|' + g4Pattern + '$3i.test(model)'
    );
}
pc = pc.replace(/(const noPrefillModel\s*=\s*\/gemini-[^/]+)\/\.test\(model\)/, '$1/i.test(model)');

pc = pc.replace(
    /if \(\/gemini-3\/\.test\(model\) && mediaResolution\)/,
    'if (/gemini-[34]|neon|argon|carbon|hydrogen/i.test(model) && mediaResolution)'
);
pc = pc.replace(
    /if \(\/gemini-3\/\.test\(model\) \|\| \/gemini-2\\\.5\/\.test\(model\)\)/,
    'if (/gemini-[34]|neon|argon|carbon|hydrogen/i.test(model) || /gemini-2\\.5/.test(model))'
);
pc = pc.replace(
    /else if \(\/gemini-3\/\.test\(model\)\)/,
    'else if (/gemini-[34]|neon|argon|carbon|hydrogen/i.test(model))'
);

const budgetBlock = [
    '    if (/' + g4Pattern + '/i.test(model)) {',
    '        const supportsXhigh = /neon|hydrogen/i.test(model);',
    "        if (reasoningEffort === 'auto' || !reasoningEffort) return null;",
    "        if (reasoningEffort === 'min' || reasoningEffort === 'low') return 'low';",
    "        if (reasoningEffort === 'medium') return 'medium';",
    "        if (reasoningEffort === 'high') return 'high';",
    "        if (reasoningEffort === 'max') return supportsXhigh ? 'xhigh' : 'high';",
    '        return null;',
    '    }',
    '    const getGemini4FinalBudget = true;',
].join('\n');

if (!pc.includes('getGemini4FinalBudget')) {
    if (/const getGemini4\w*Budget = true;/.test(pc)) {
        pc = pc.replace(
            /(export function calculateGoogleBudgetTokens\([^{]+\{)[\s\S]*?const getGemini4\w*Budget = true;/,
            '$1\n' + budgetBlock
        );
    } else {
        pc = pc.replace(
            /(export function calculateGoogleBudgetTokens\([^{]+\{)/,
            '$1\n' + budgetBlock
        );
    }
}
fs.writeFileSync(pcPath, pc, 'utf8');
console.log('[OK] Конвертер промптов готов: уровни мышления (low/medium/high/xhigh), thoughtSignature и защита префилла.');

// 6. Финальная проверка синтаксиса и обязательных строк + авто-откат при сбое
try {
    if (!isAlreadyFullyInstalled()) {
        throw new Error('Не все патчи применились корректно (возможно, нестандартная версия SillyTavern).');
    }
    console.log('[DONE] Патч успешно установлен! Перезапусти SillyTavern и обнови страницу. (Для xhigh выбери Reasoning Effort -> Maximum)');
} catch (err) {
    console.error('[ERROR]', err.stderr?.toString() || err.message);
    console.error('[ROLLBACK] Возвращаю оригинальные файлы из резервной копии...');
    for (const rel of targetFiles) {
        const full = path.join(stDir, rel);
        const bkp = path.join(backupDir, rel.replace(/\//g, '__'));
        if (fs.existsSync(bkp)) fs.copyFileSync(bkp, full);
    }
    process.exit(1);
}
EOF_G4FINAL

cat << 'EOF_RESTORE' > ~/restore_st_gemini4_backup.sh
#!/usr/bin/env bash
ST_DIR="${ST_DIR:-$HOME/SillyTavern}"
BKP="$HOME/st_gemini4_backup"
for f in "public/index.html" "public/scripts/openai.js" "src/endpoints/backends/chat-completions.js" "src/prompt-converters.js"; do
    b="$BKP/$(echo "$f" | sed 's/\//__/g')"
    [ -f "$b" ] && cp "$b" "$ST_DIR/$f"
done
echo "[OK] Оригинальные файлы SillyTavern восстановлены из $BKP!"
EOF_RESTORE
chmod +x ~/restore_st_gemini4_backup.sh

node ~/patch_st_gemini4_final.mjs
