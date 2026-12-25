/* Medical word game - standalone build.
   No dependencies, no network calls, no analytics. */

const ASTHMA_MODULE = {
    id: 'asthma',
    name: 'الربو',
    levels: [
        {
            name: 'الأعراض',
            wheel: ['S', 'H', 'T', 'N', 'E', 'I', 'G', 'S', 'T'],
            words: [
                { w: 'TIGHTNESS', art: 'tightness', hint: 'إحساس الضغط في الصدر — الشكوى اللي بتتقال من غير ما يشاور على مكان.', fact: 'إحساس إن الصدر مضغوط أو مربوط بحزام. من أشهر شكاوى الربو، وبيتحس بسبب انقباض العضلات الملساء حوالين الشعب.' },
                { w: 'NIGHT', art: 'night', hint: 'الوقت اللي بتزيد فيه الكحة وبتصحّي المريض من النوم.', fact: 'كحة أو صفير بيصحّي المريض بالليل من علامات إن الربو مش متحكم فيه، وبيتسأل عنها في كل زيارة.' },
                { w: 'SIGNS', art: 'signs', hint: 'حاجات بتتشاف في المريض بالعين، مش حاجات بيشتكي منها.', fact: 'علامات الخطورة في النوبة: الكلام بكلمات مقطّعة، والجلوس متكئًا للأمام، وسرعة التنفس. لو موجودة، الحالة محتاجة تدخل أسرع.' },
                { w: 'TIGHT', art: 'tight', hint: 'نفس إحساس الصدر المضغوط، لكن بكلمة واحدة قصيرة.', fact: 'لما المريض يوصف صدره بأنه tight، خد منه التفاصيل: بيحصل امتى، وبعد إيه، وبيتحسن بإيه. الوصف لوحده مش تشخيص.' },
            ],
            bonus: ['HINT', 'THIN', 'THING', 'SING', 'SIGH'],
            question: { prompt: 'المريض بيتكلم كلمات مقطّعة وبيميل للأمام عشان يتنفس. أنهي كلمة في الشبكة بتوصف اللي إنت شايفه؟', options: ['SIGNS', 'NIGHT', 'TIGHTNESS'], answer: 'SIGNS', note: 'دي علامات خطورة في النوبة، مش مجرد وصف للشكوى.' },
        },
        {
            name: 'المحفزات',
            wheel: ['Y', 'L', 'A', 'E', 'G', 'R', 'L'],
            words: [
                { w: 'ALLERGY', art: 'allergy', hint: 'رد فعل جهاز المناعة لحاجة خارجية، وبيظهر في الأنف والعين.', fact: 'حساسية الأنف والعين (atopy) بتمشي مع الربو كتير، ومواد الحساسية من أشهر المحفزات.' },
                { w: 'EARLY', art: 'early', hint: 'قبل الميعاد — عكس متأخر.', fact: 'أعراض آخر الليل وقبل الفجر من أشهر صور الربو. عشان كده بيتقاس البيك فلو الصبح ومساءً، والفرق بينهم بيفرق.' },
                { w: 'AGE', art: 'age', hint: 'حاجة بتتكتب في التاريخ المرضي بالأرقام، والربو مش شرط يبدأ صغير.', fact: 'الربو ممكن يبدأ في أي سن، مش في الأطفال بس. الظهور الأول في الكبر وارد، وبيتشخص بنفس الأعراض المتغيرة.' },
            ],
            bonus: ['LARGE', 'REAL', 'YEAR', 'GLARE', 'LAYER'],
            question: { prompt: 'حساسية الأنف والعين بتمشي مع الربو في نفس المريض. أنهي كلمة في الشبكة بتشاور على السبب ده؟', options: ['ALLERGY', 'EARLY', 'AGE'], answer: 'ALLERGY', note: 'الربو والحساسية بيمشوا سوا كتير.' },
        },
        {
            name: 'العلاج',
            wheel: ['D', 'O', 'R', 'E', 'T', 'I', 'S'],
            words: [
                { w: 'STEROID', art: 'steroid', hint: 'مجموعة الدواء اللي بتقلل الالتهاب — أساس العلاج الوقائي.', fact: 'الستيرويد المستنشق هو أساس العلاج الوقائي (controller): بيقلل الالتهاب في الشعب، لكنه مش بيفتح الشعب في ثواني زي الموسّع.' },
                { w: 'TIRED', art: 'tired', hint: 'حالة الجسم بعد مجهود، عكس نشيط.', fact: 'التعب والنهجان مع مجهود بسيط من أسباب إعادة تقييم الربو: يمكن التحكم ضعيف، أو فيه سبب تاني لازم يتشاف.' },
                { w: 'SIDE', art: 'side', hint: 'نص الكلام عن الآثار — الآثار الـ…', fact: 'بحة الصوت والفطريات بالفم (كانديدا) من أشهر الآثار الجانبية للستيرويد المستنشق. المضمضة والغرغرة بعد الجرعة بتقللهم.' },
                { w: 'DOSE', art: 'dose', hint: 'الكمية اللي بتتاخد في المرة الواحدة، والطبيب بيظبطها.', fact: 'الجرعة الوقائية بتتاخد كل يوم بانتظام حتى لو مفيش أعراض، والطبيب بيظبطها حسب درجة التحكم مش حسب اليوم.' },
                { w: 'REST', art: 'rest', hint: 'اللي بياخده المريض لما يقف عن المجهود.', fact: 'لو المريض محتاج يقف ويستريح عشان يتنفس، دي علامة إن التحكم ضعيف — مش مجرد تعب عادي.' },
            ],
            bonus: ['DIET', 'EDIT', 'TIDE', 'RIDE', 'EDITOR', 'SORTED'],
            question: { prompt: 'أنهي حاجة في العلاج بتقلل الالتهاب، لكنها مش بتفتح الشعب فورًا؟', options: ['STEROID', 'DOSE', 'REST'], answer: 'STEROID', note: 'الوقائي بيشتغل على الالتهاب بالتدريج، والموسّع بيفتح بسرعة.' },
        },
        {
            name: 'المتابعة',
            wheel: ['K', 'F', 'A', 'W', 'L', 'P', 'O', 'E'],
            words: [
                { w: 'WALK', art: 'walk', hint: 'مجهود يومي بسيط، وممكن يبقى اختبار تحمّل.', fact: 'المشي والتمارين ممكن تفتح الأعراض (exercise-induced bronchoconstriction). بتتحسن بتسخين قبل المجهود وبموسّع قبل التمرين.' },
                { w: 'FLOW', art: 'flow', hint: 'اللي البيك فلو ميتر بيقيسه: سرعة الهواء.', fact: 'قيس البيك فلو قبل وبعد موسّع الشعب: التحسن الواضح بيأكد إن الضيق قابل للعلاج (reversible).' },
                { w: 'PEAK', art: 'peak', hint: 'أعلى نقطة في أي قياس — في الجبل أو في المنحنى.', fact: 'البيك فلو بيقيس أقصى سرعة زفير. الرقم الواحد مش المهم؛ المهم مقارنته بأفضل رقم للمريض نفسه.' },
            ],
            bonus: ['LAKE', 'POKE', 'FLAKE', 'POLE', 'WOLF'],
            question: { prompt: 'أنهي كلمة في الشبكة بتشاور على القياس اللي بيتقارن بأفضل رقم للمريض؟', options: ['PEAK', 'FLOW', 'WALK'], answer: 'PEAK', note: 'أفضل رقم للمريض هو المرجع، مش أرقام شخص تاني.' },
        },
    ],
};

const PARTS = [
    { id: 'emergency', name: 'الطوارئ', note: 'اللي بيوصلك في الاستقبال', modules: EMERGENCY.concat(EMERGENCY_B) },
    { id: 'internal', name: 'الباطنة', note: 'الأمراض المزمنة والشائعة', modules: [ASTHMA_MODULE].concat(INTERNAL) },
    { id: 'surgery', name: 'الجراحة', note: 'الجراحات الشائعة', modules: SURGERY },
    { id: 'obgyn', name: 'النساء والتوليد', note: 'الحمل والولادة', modules: OBGYN },
    { id: 'pediatrics', name: 'الأطفال', note: 'أمراض الأطفال الشائعة', modules: PEDIATRICS },
];

const HINT_CAP = 3;
const KEY = 'mw-game-v2';
const OLD_KEY = 'mw-game-v1';

/* ---------- crossword layout ---------- */

function layoutLevel(level) {
    const words = level.words.map((entry) => entry.w);
    const placed = [];
    const grid = new Map();
    const fits = (word, row, col, dir) => {
        for (let i = 0; i < word.length; i += 1) {
            const r = dir === 'down' ? row + i : row;
            const c = dir === 'across' ? col + i : col;
            const existing = grid.get(`${r}:${c}`);
            if (existing && existing !== word[i]) return false;
        }
        const beforeR = dir === 'down' ? row - 1 : row;
        const beforeC = dir === 'across' ? col - 1 : col;
        const afterR = dir === 'down' ? row + word.length : row;
        const afterC = dir === 'across' ? col + word.length : col;
        if (grid.has(`${beforeR}:${beforeC}`) || grid.has(`${afterR}:${afterC}`)) return false;
        return true;
    };
    const write = (word, row, col, dir) => {
        for (let i = 0; i < word.length; i += 1) {
            const r = dir === 'down' ? row + i : row;
            const c = dir === 'across' ? col + i : col;
            grid.set(`${r}:${c}`, word[i]);
        }
        placed.push({ word, row, col, dir });
    };

    write(words[0], 0, 0, 'across');

    for (const word of words.slice(1)) {
        let best = null;
        for (const entry of placed) {
            for (let i = 0; i < entry.word.length; i += 1) {
                const letter = entry.word[i];
                for (let j = 0; j < word.length; j += 1) {
                    if (word[j] !== letter) continue;
                    const crossR = entry.dir === 'down' ? entry.row + i : entry.row;
                    const crossC = entry.dir === 'across' ? entry.col + i : entry.col;
                    const dir = entry.dir === 'across' ? 'down' : 'across';
                    const row = dir === 'down' ? crossR - j : crossR;
                    const col = dir === 'across' ? crossC - j : crossC;
                    if (!fits(word, row, col, dir)) continue;
                    const rows = placed.flatMap((p) => [p.row, p.dir === 'down' ? p.row + p.word.length : p.row]);
                    const cols = placed.flatMap((p) => [p.col, p.dir === 'across' ? p.col + p.word.length : p.col]);
                    const minR = Math.min(...rows, row, dir === 'down' ? row + word.length : row);
                    const maxR = Math.max(...rows, row, dir === 'down' ? row + word.length : row);
                    const minC = Math.min(...cols, col, dir === 'across' ? col + word.length : col);
                    const maxC = Math.max(...cols, col, dir === 'across' ? col + word.length : col);
                    const score = (maxR - minR) + (maxC - minC) + Math.abs(minR) + Math.abs(minC) * 0.5;
                    if (!best || score < best.score) best = { word, row, col, dir, score };
                }
            }
        }
        if (best) write(best.word, best.row, best.col, best.dir);
        else write(word, placed.length * 2, 0, 'across');
    }

    let minR = Infinity;
    let minC = Infinity;
    let maxR = -Infinity;
    let maxC = -Infinity;
    placed.forEach((entry) => {
        minR = Math.min(minR, entry.row);
        minC = Math.min(minC, entry.col);
        maxR = Math.max(maxR, entry.dir === 'down' ? entry.row + entry.word.length - 1 : entry.row);
        maxC = Math.max(maxC, entry.dir === 'across' ? entry.col + entry.word.length - 1 : entry.col);
    });
    const cells = new Map();
    placed.forEach((entry) => {
        entry.row -= minR;
        entry.col -= minC;
        for (let i = 0; i < entry.word.length; i += 1) {
            const r = entry.dir === 'down' ? entry.row + i : entry.row;
            const c = entry.dir === 'across' ? entry.col + i : entry.col;
            cells.set(`${r}:${c}`, entry.word[i]);
        }
    });
    level.placed = placed;
    level.cells = cells;
    level.rows = maxR - minR + 1;
    level.cols = maxC - minC + 1;
}

PARTS.forEach((part) => part.modules.forEach((module) => module.levels.forEach(layoutLevel)));

/* ---------- progress ---------- */

const EMPTY = { levels: {} };

function loadProgress() {
    try {
        const raw = JSON.parse(localStorage.getItem(KEY) || 'null');
        if (raw && raw.levels && typeof raw.levels === 'object') return raw;
    } catch (error) { /* ignore */ }
    const migrated = { levels: {} };
    try {
        const old = JSON.parse(localStorage.getItem(OLD_KEY) || 'null');
        if (old && Array.isArray(old.done)) {
            const map = ['symptoms', 'triggers', 'treatment', 'monitoring'];
            old.done.forEach((id) => {
                const index = map.indexOf(id);
                if (index >= 0) migrated.levels[`asthma:${index}`] = { done: true, solved: [], bonus: [], reveals: {} };
            });
        }
    } catch (error) { /* ignore */ }
    return migrated;
}

function saveProgress() {
    try {
        localStorage.setItem(KEY, JSON.stringify(S.progress));
        S.savedOk = true;
    } catch (error) {
        S.savedOk = false;
    }
}

const S = {
    progress: loadProgress(),
    screen: { name: 'home' },
    input: [],
    stage: 'play',
    fact: null,
    hintOpen: false,
    wrong: [],
    toast: '',
    shake: false,
    confirmReset: false,
    justPlaced: [],
    savedOk: true,
};

const app = document.getElementById('app');
let timers = [];

function later(fn, ms) {
    const id = window.setTimeout(fn, ms);
    timers.push(id);
    return id;
}

const levelKey = (module, index) => `${module.id}:${index}`;
const record = (module, index) => S.progress.levels[levelKey(module, index)] || { done: false, solved: [], bonus: [], reveals: {} };
const solvedOf = (module, index) => record(module, index).solved || [];
const revealsOf = (module, index, word) => (record(module, index).reveals || {})[word] || 0;
const hintsUsed = (module, index) => Object.values(record(module, index).reveals || {}).reduce((sum, n) => sum + n, 0);
const hintsLeft = (module, index) => Math.max(0, HINT_CAP - hintsUsed(module, index));

function update(module, index, patch) {
    const key = levelKey(module, index);
    S.progress.levels[key] = { ...record(module, index), ...patch };
    saveProgress();
}

function moduleDone(module) {
    return module.levels.every((_, i) => record(module, i).done);
}

function partDone(part) {
    return part.modules.length > 0 && part.modules.every(moduleDone);
}

function partOpen(partIndex) {
    const part = PARTS[partIndex];
    if (!part || part.modules.length === 0) return false;
    if (partIndex === 0) return true;
    return partDone(PARTS[partIndex - 1]);
}

function moduleOpen(part, moduleIndex) {
    if (moduleIndex === 0) return true;
    return moduleDone(part.modules[moduleIndex - 1]);
}

function levelOpen(module, index) {
    if (index === 0) return true;
    return record(module, index - 1).done;
}

function partProgress(part) {
    if (!part.modules.length) return { done: 0, total: 0 };
    return { done: part.modules.filter(moduleDone).length, total: part.modules.length };
}

function moduleProgress(module) {
    return { done: module.levels.filter((_, i) => record(module, i).done).length, total: module.levels.length };
}

/* ---------- play ---------- */

function current() {
    const { partIndex, moduleIndex, levelIndex } = S.screen;
    const part = PARTS[partIndex];
    const module = part.modules[moduleIndex];
    return { part, module, level: module.levels[levelIndex], levelIndex };
}

function openPart(partIndex) {
    if (!partOpen(partIndex)) return;
    S.screen = { name: 'part', partIndex };
    render();
}

function openModule(partIndex, moduleIndex) {
    const part = PARTS[partIndex];
    if (!moduleOpen(part, moduleIndex)) return;
    const module = part.modules[moduleIndex];
    let levelIndex = module.levels.findIndex((_, i) => !record(module, i).done);
    if (levelIndex === -1) levelIndex = 0;
    S.screen = { name: 'play', partIndex, moduleIndex, levelIndex };
    resetPlayState();
    S.stage = record(module, levelIndex).done ? 'complete' : 'play';
    render();
}

function resetPlayState() {
    S.input = [];
    S.fact = null;
    S.hintOpen = false;
    S.wrong = [];
    S.toast = '';
    S.shake = false;
    S.stage = 'play';
}

function goHome() {
    S.screen = { name: 'home' };
    render();
}

function setLevel(index) {
    const { module } = current();
    if (!levelOpen(module, index)) return;
    S.screen = { ...S.screen, levelIndex: index };
    resetPlayState();
    S.stage = record(module, index).done ? 'complete' : 'play';
    render();
}

function shakeOff() {
    S.shake = true;
    S.input = [];
    render();
    later(() => { S.shake = false; render(); }, 430);
}

function flash(message) {
    S.toast = message;
    render();
    later(() => { S.toast = ''; render(); }, 2000);
}

function commit(entry) {
    const { module, levelIndex, level } = current();
    const solved = solvedOf(module, levelIndex);
    update(module, levelIndex, { solved: [...solved, entry.w] });
    S.fact = entry;
    S.justPlaced = keysOf(level, entry.w);
    render();
    later(() => { S.justPlaced = []; }, 400);
}

function keysOf(level, word) {
    const entry = level.placed.find((p) => p.word === word);
    if (!entry) return [];
    const keys = [];
    for (let i = 0; i < word.length; i += 1) {
        const r = entry.dir === 'down' ? entry.row + i : entry.row;
        const c = entry.dir === 'across' ? entry.col + i : entry.col;
        keys.push(`${r}:${c}`);
    }
    return keys;
}

function resolve(word) {
    const { module, levelIndex, level } = current();
    const solved = solvedOf(module, levelIndex);
    const target = level.words.find((entry) => entry.w === word && !solved.includes(entry.w));
    if (target) {
        S.input = [];
        commit(target);
        return true;
    }
    const bonus = record(module, levelIndex).bonus || [];
    if ((level.bonus || []).includes(word) && !bonus.includes(word)) {
        S.input = [];
        update(module, levelIndex, { bonus: [...bonus, word] });
        flash(`كلمة إضافية: ${word}`);
        return true;
    }
    return false;
}

function tapTile(index) {
    const { module, levelIndex, level } = current();
    if (S.fact || S.stage !== 'play') return;
    if (S.input.includes(index)) return;
    const next = [...S.input, index];
    const word = next.map((tile) => level.wheel[tile]).join('');
    if (resolve(word)) return;
    S.input = next;
    const solved = solvedOf(module, levelIndex);
    const remaining = level.words.filter((entry) => !solved.includes(entry.w));
    const longest = remaining.reduce((max, entry) => Math.max(max, entry.w.length), 0);
    if (next.length >= longest) { shakeOff(); return; }
    render();
}

function submitTyped() {
    const { level } = current();
    const word = S.input.map((tile) => level.wheel[tile]).join('');
    if (!word || S.fact) return;
    if (!resolve(word)) shakeOff();
}

function dismissFact() {
    const { module, levelIndex, level } = current();
    S.fact = null;
    if (solvedOf(module, levelIndex).length >= level.words.length) S.stage = 'question';
    render();
}

function answer(option) {
    const { module, levelIndex, level } = current();
    if (option !== level.question.answer) {
        S.wrong = [...S.wrong, option];
        render();
        return;
    }
    update(module, levelIndex, { done: true });
    S.stage = 'complete';
    render();
}

function replayLevel() {
    const { module, levelIndex } = current();
    update(module, levelIndex, { solved: [], reveals: {}, done: false });
    resetPlayState();
    render();
}

function revealLetter(word) {
    const { module, levelIndex, level } = current();
    if (hintsLeft(module, levelIndex) <= 0) return;
    const used = revealsOf(module, levelIndex, word);
    const entry = level.words.find((item) => item.w === word);
    if (!entry || used >= entry.w.length) return;
    const reveals = { ...(record(module, levelIndex).reveals || {}), [word]: used + 1 };
    update(module, levelIndex, { reveals });
    S.hintOpen = false;
    render();
}

function resetAll() {
    S.progress = { levels: {} };
    saveProgress();
    S.confirmReset = false;
    resetPlayState();
    S.screen = { name: 'home' };
    render();
}

/* ---------- render ---------- */

function gridHTML(level, solved, reveals, justPlaced) {
    const cells = new Map();
    level.placed.forEach((entry) => {
        for (let i = 0; i < entry.word.length; i += 1) {
            const r = entry.dir === 'down' ? entry.row + i : entry.row;
            const c = entry.dir === 'across' ? entry.col + i : entry.col;
            const key = `${r}:${c}`;
            if (!cells.has(key)) cells.set(key, { letter: entry.word[i], state: 'empty' });
        }
    });
    level.words.forEach((word) => {
        if (!solved.includes(word.w)) return;
        keysOf(level, word.w).forEach((key, i) => cells.set(key, { letter: word.w[i], state: 'filled' }));
    });
    level.words.forEach((word) => {
        if (solved.includes(word.w)) return;
        const count = (reveals || {})[word.w] || 0;
        keysOf(level, word.w).slice(0, count).forEach((key, i) => {
            const cell = cells.get(key);
            if (cell && cell.state === 'empty') cells.set(key, { letter: word.w[i], state: 'hinted' });
        });
    });
    let out = '';
    for (let r = 0; r < level.rows; r += 1) {
        for (let c = 0; c < level.cols; c += 1) {
            const key = `${r}:${c}`;
            const cell = cells.get(key);
            if (!cell) { out += '<div class="cell is-blank" aria-hidden="true"></div>'; continue; }
            const fresh = justPlaced.includes(key) ? ' is-new' : '';
            out += `<div class="cell is-${cell.state}${fresh}">${cell.state === 'empty' ? '' : cell.letter}</div>`;
        }
    }
    return `<div class="grid" style="grid-template-columns:repeat(${level.cols}, var(--cell))" dir="ltr">${out}</div>`;
}

function wheelHTML(level) {
    return `<div class="wheel">${level.wheel.map((letter, index) => {
        const angle = (360 / level.wheel.length) * index - 90;
        const rad = (angle * Math.PI) / 180;
        const used = S.input.includes(index);
        return `<button type="button" class="tile${used ? ' is-used' : ''}" style="left:${50 + 40 * Math.cos(rad)}%;top:${50 + 40 * Math.sin(rad)}%" data-action="tile" data-i="${index}"${used ? ' disabled' : ''}>${letter}</button>`;
    }).join('')}</div>`;
}

function hintSheetHTML(module, levelIndex, level) {
    const solved = solvedOf(module, levelIndex);
    const remaining = level.words.filter((entry) => !solved.includes(entry.w));
    const left = hintsLeft(module, levelIndex);
    if (!remaining.length) return '<div class="sheet"><p class="hint-empty">مفيش كلمات فاضلة في المرحلة دي.</p></div>';
    const items = remaining.map((entry) => {
        const used = revealsOf(module, levelIndex, entry.w);
        const disabled = left <= 0 || used >= entry.w.length;
        const label = used >= entry.w.length ? 'الحروف كلها ظاهرة' : `اكشف حرف (${left})`;
        return `<div class="hint-item">
            <div class="hint-art">${artSVG(entry.art)}</div>
            <div class="hint-body">
                <div class="hint-meta"><span class="hint-len">${entry.w.length} حروف</span></div>
                <p class="hint-text">${entry.hint}</p>
                <button type="button" class="hint-reveal" data-action="reveal" data-word="${entry.w}"${disabled ? ' disabled' : ''}>${label}</button>
            </div>
        </div>`;
    }).join('');
    return `<div class="sheet"><div class="hint-list">${items}</div></div>`;
}

function homeHTML() {
    const rows = PARTS.map((part, index) => {
        const empty = part.modules.length === 0;
        const open = !empty && partOpen(index);
        const progress = partProgress(part);
        const state = empty ? 'قريبًا' : !open ? 'مقفول' : `${progress.done} من ${progress.total}`;
        return `<button type="button" class="row${open ? '' : ' is-locked'}" data-action="part" data-i="${index}"${open ? '' : ' disabled'}>
            <span class="row-main"><span class="row-name">${part.name}</span><span class="row-note">${part.note}</span></span>
            <span class="row-state">${state}</span>
        </button>`;
    }).join('');
    return `<div class="screen-head">
        <h1>لعبة الكلمات الطبية</h1>
        <p class="lede">خمس أجزاء، كل جزء موديولات، وكل موديول أربع مراحل. الكلمات إنجليزي، والشرح عربي.</p>
    </div>
    <div class="rows">${rows}</div>
    <p class="note">الجزء بيفتح لما اللي قبله يخلص.</p>`;
}

function partHTML(partIndex) {
    const part = PARTS[partIndex];
    const rows = part.modules.map((module, index) => {
        const open = moduleOpen(part, index);
        const progress = moduleProgress(module);
        return `<button type="button" class="row${open ? '' : ' is-locked'}" data-action="module" data-i="${index}"${open ? '' : ' disabled'}>
            <span class="row-main"><span class="row-name">${module.name}</span><span class="row-note">${progress.done} من ${progress.total} مراحل</span></span>
            <span class="row-state">${open ? 'افتح' : 'مقفول'}</span>
        </button>`;
    }).join('');
    return `<div class="crumbs"><button type="button" class="link" data-action="home">الأجزاء</button><span>/</span><span>${part.name}</span></div>
    <div class="rows">${rows || '<p class="note">الموديولات جاية في موجة تانية.</p>'}</div>`;
}

function render() {
    if (!app) return;

    if (S.screen.name === 'home') {
        app.innerHTML = homeHTML() + footHTML();
        return;
    }
    if (S.screen.name === 'part') {
        app.innerHTML = partHTML(S.screen.partIndex) + footHTML();
        return;
    }

    const { part, module, level, levelIndex } = current();
    const solved = solvedOf(module, levelIndex);
    const reveals = record(module, levelIndex).reveals || {};
    const typed = S.input.map((tile) => level.wheel[tile]).join('');
    const helped = Object.keys(reveals).length > 0;

    const chips = module.levels.map((entry, index) => {
        const open = levelOpen(module, index);
        const classes = ['chip', index === levelIndex ? 'is-current' : '', open ? '' : 'is-locked'].filter(Boolean).join(' ');
        return `<button type="button" class="${classes}" role="tab" aria-selected="${index === levelIndex}" data-action="level" data-i="${index}"${open ? '' : ' disabled'}>
            <span class="chip-n">${index + 1}</span><span>${entry.name}</span>
        </button>`;
    }).join('');

    let body = '';
    if (S.stage === 'play') {
        body += gridHTML(level, solved, reveals, S.justPlaced);
        if (S.fact) {
            body += `<div class="sheet">
                <div class="sheet-top"><span class="sheet-word">${S.fact.w}</span><span class="sheet-tag">معلومة</span></div>
                <p class="sheet-fact">${S.fact.fact}</p>
                <button type="button" class="btn is-primary" data-action="dismiss-fact">تمام</button>
            </div>`;
        } else {
            body += `<div class="typed${S.shake ? ' is-shaking' : ''}" aria-live="polite">${typed ? `<span dir="ltr">${typed}</span>` : '<span class="typed-hint">دوس على الحروف بالترتيب لتكوين الكلمة</span>'}</div>`;
            body += wheelHTML(level);
            body += `<div class="keys">
                <button type="button" class="key" data-action="back"${S.input.length ? '' : ' disabled'}>حذف حرف</button>
                <button type="button" class="key" data-action="clear"${S.input.length ? '' : ' disabled'}>مسح</button>
                <button type="button" class="key is-go" data-action="submit"${S.input.length ? '' : ' disabled'}>تأكيد</button>
            </div>`;
        }
    } else if (S.stage === 'question') {
        body += gridHTML(level, solved, reveals, []);
        const options = level.question.options.map((option) => {
            const isWrong = S.wrong.includes(option);
            return `<button type="button" class="option${isWrong ? ' is-wrong' : ''}" data-action="answer" data-opt="${option}"${isWrong ? ' disabled' : ''}>${option}</button>`;
        }).join('');
        body += `<div class="panel">
            <p class="panel-label">سؤال المرحلة</p>
            <p class="panel-q">${level.question.prompt}</p>
            <div class="options">${options}</div>
            ${S.wrong.length ? '<p class="note">مش دي. جرّب تاني.</p>' : ''}
        </div>`;
    } else {
        body += gridHTML(level, solved, reveals, []);
        const lastInModule = levelIndex + 1 === module.levels.length;
        body += `<div class="panel">
            <p class="panel-label">المرحلة خلصت${helped ? ' — بمساعدة' : ''}</p>
            <p class="panel-q">${level.question.note}</p>
            <div class="actions">
                ${levelIndex + 1 < module.levels.length ? '<button type="button" class="btn is-primary" data-action="next">المرحلة اللي بعدها</button>' : ''}
                <button type="button" class="btn" data-action="replay">إعادة المرحلة</button>
                ${lastInModule ? '<button type="button" class="btn" data-action="back-module">الموديول اللي بعده</button>' : ''}
            </div>
        </div>`;
    }

    app.innerHTML = `<div class="crumbs"><button type="button" class="link" data-action="home">الأجزاء</button><span>/</span><button type="button" class="link" data-action="back-part">${part.name}</button><span>/</span><span>${module.name}</span></div>
        <div class="levels" role="tablist" aria-label="المراحل">${chips}</div>
        <div class="clue">
            <p class="clue-text">${level.name}</p>
            <div class="clue-side">
                <span class="count">${solved.length} من ${level.words.length}</span>
                <button type="button" class="hint-btn" data-action="hint-toggle" aria-expanded="${S.hintOpen}">تلميح</button>
            </div>
        </div>
        ${S.hintOpen ? hintSheetHTML(module, levelIndex, level) : ''}
        ${body}
        <div class="toast" role="status">${S.toast}</div>
        ${footHTML()}`;
}

function footHTML() {
    const reset = S.confirmReset
        ? '<button type="button" class="link" data-action="reset-all">أيوه، امسح كل حاجة</button><button type="button" class="link" data-action="reset-cancel">لا</button>'
        : '<button type="button" class="link" data-action="reset">مسح التقدم</button>';
    return `<div class="foot">${reset}<span class="saved">${S.savedOk ? 'التقدم محفوظ على الجهاز ده' : 'مش قادر أحفظ التقدم على الجهاز ده'}</span></div>`;
}

if (app) app.addEventListener('click', (event) => {
    const button = event.target.closest('[data-action]');
    if (!button) return;
    const action = button.dataset.action;
    if (action === 'part') openPart(Number(button.dataset.i));
    else if (action === 'module') openModule(S.screen.partIndex, Number(button.dataset.i));
    else if (action === 'home') goHome();
    else if (action === 'back-part') openPart(S.screen.partIndex);
    else if (action === 'back-module') {
        const { moduleIndex } = S.screen;
        const part = PARTS[S.screen.partIndex];
        if (moduleIndex + 1 < part.modules.length) openModule(S.screen.partIndex, moduleIndex + 1);
    } else if (action === 'level') setLevel(Number(button.dataset.i));
    else if (action === 'tile') tapTile(Number(button.dataset.i));
    else if (action === 'back') { S.input = S.input.slice(0, -1); render(); }
    else if (action === 'clear') { S.input = []; render(); }
    else if (action === 'submit') submitTyped();
    else if (action === 'dismiss-fact') dismissFact();
    else if (action === 'hint-toggle') { S.hintOpen = !S.hintOpen; render(); }
    else if (action === 'reveal') revealLetter(button.dataset.word);
    else if (action === 'answer') answer(button.dataset.opt);
    else if (action === 'next') setLevel(S.screen.levelIndex + 1);
    else if (action === 'replay') replayLevel();
    else if (action === 'reset') { S.confirmReset = true; render(); }
    else if (action === 'reset-cancel') { S.confirmReset = false; render(); }
    else if (action === 'reset-all') resetAll();
});

if (app) render();
