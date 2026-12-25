/* Medical word game - standalone build.
   No dependencies, no network calls, no analytics. */

const SVG = (inner) =>
    `<svg viewBox="0 0 96 96" fill="none" stroke="#4d3533" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${inner}</svg>`;

const ART = {
    tightness: SVG(`
        <rect x="30" y="32" width="36" height="30" rx="9"/>
        <path d="M8 47h14M74 47h14" stroke="#7f9c7d"/>
        <path d="M26 39l-8 8 8 8M70 39l8 8-8 8" stroke="#7f9c7d"/>`),
    tight: SVG(`
        <path d="M18 22v52M78 22v52"/>
        <path d="M28 48l7-9 7 18 7-18 7 18 7-18 7 9"/>
        <path d="M8 48h6M82 48h6" stroke="#c95f5b"/>`),
    night: SVG(`
        <path d="M64 14a34 34 0 1 0 0 68" stroke-width="12" stroke-linecap="round"/>
        <path d="M78 20l4 9-4 9-4-9z" fill="#7f9c7d" stroke="none"/>
        <path d="M70 46l3 7-3 7-3-7z" fill="#7f9c7d" stroke="none"/>`),
    signs: SVG(`
        <path d="M48 14l34 60H14z"/>
        <path d="M48 38v16" stroke="#c95f5b"/>
        <circle cx="48" cy="63" r="3" fill="#c95f5b" stroke="none"/>`),
    allergy: SVG(`
        <circle cx="48" cy="30" r="11"/>
        <path d="M48 41v41"/>
        <path d="M48 62c-10 0-16-6-18-12 10-2 16 4 18 12z" stroke="#7f9c7d"/>
        <circle cx="72" cy="20" r="3" fill="#c95f5b" stroke="none"/>
        <circle cx="80" cy="32" r="2.5" fill="#c95f5b" stroke="none"/>
        <circle cx="66" cy="34" r="2" fill="#c95f5b" stroke="none"/>`),
    early: SVG(`
        <path d="M10 70h76"/>
        <path d="M30 70a18 18 0 0 1 36 0"/>
        <path d="M48 34V22M30 42l-8-8M66 42l8-8" stroke="#c95f5b"/>`),
    age: SVG(`
        <rect x="16" y="24" width="64" height="58" rx="9"/>
        <path d="M34 16v14M62 16v14"/>
        <circle cx="34" cy="48" r="3" fill="#7f9c7d" stroke="none"/>
        <circle cx="48" cy="48" r="3" fill="#7f9c7d" stroke="none"/>
        <circle cx="62" cy="48" r="3" fill="#7f9c7d" stroke="none"/>
        <circle cx="34" cy="64" r="3" fill="#7f9c7d" stroke="none"/>
        <circle cx="48" cy="64" r="3" fill="#7f9c7d" stroke="none"/>`),
    steroid: SVG(`
        <rect x="12" y="26" width="72" height="44" rx="10"/>
        <circle cx="32" cy="41" r="6" stroke="#7f9c7d"/>
        <circle cx="48" cy="41" r="6" stroke="#7f9c7d"/>
        <circle cx="64" cy="41" r="6" stroke="#7f9c7d"/>
        <circle cx="32" cy="57" r="6" stroke="#7f9c7d"/>
        <circle cx="48" cy="57" r="6" stroke="#7f9c7d"/>
        <circle cx="64" cy="57" r="6" stroke="#7f9c7d"/>`),
    dose: SVG(`
        <path d="M28 22h40l-5 54H33z"/>
        <path d="M30 40h36M31 54h34M32 66h32" stroke="#7f9c7d"/>
        <path d="M33 78h30" stroke="#c95f5b"/>`),
    side: SVG(`
        <rect x="16" y="34" width="60" height="26" rx="13"/>
        <path d="M46 34v26"/>
        <path d="M52 78h28M74 72l6 6-6 6" stroke="#7f9c7d"/>`),
    rest: SVG(`
        <path d="M34 18v40M34 58h34M68 58v24M34 58v24"/>
        <path d="M34 32h16M34 44h16" stroke="#7f9c7d"/>`),
    tired: SVG(`
        <rect x="12" y="34" width="58" height="28" rx="7"/>
        <path d="M78 42v12"/>
        <rect x="18" y="40" width="10" height="16" rx="2" fill="#c95f5b" stroke="none"/>
        <path d="M36 40v16M50 40v16" stroke="#7f9c7d"/>`),
    peak: SVG(`
        <path d="M10 76l26-36 14 18 10-14 26 32z"/>
        <path d="M50 40V18"/>
        <path d="M50 18h16l-4 6 4 6H50" stroke="#c95f5b"/>`),
    flow: SVG(`
        <path d="M14 32c10-9 18 9 28 0s18 9 28 0"/>
        <path d="M14 50c10-9 18 9 28 0s18 9 28 0"/>
        <path d="M14 68c10-9 18 9 28 0" stroke="#7f9c7d"/>
        <path d="M46 68h28M66 60l8 8-8 8" stroke="#7f9c7d"/>`),
    walk: SVG(`
        <path d="M32 20c6 0 10 6 10 14s-4 16-10 16-10-8-10-16 4-14 10-14z"/>
        <path d="M64 46c6 0 10 6 10 14s-4 16-10 16-10-8-10-16 4-14 10-14z"/>
        <circle cx="26" cy="14" r="2.5" fill="#7f9c7d" stroke="none"/>
        <circle cx="34" cy="13" r="2.5" fill="#7f9c7d" stroke="none"/>
        <circle cx="58" cy="40" r="2.5" fill="#7f9c7d" stroke="none"/>
        <circle cx="66" cy="39" r="2.5" fill="#7f9c7d" stroke="none"/>`),
};

const LEVELS = [
    {
        id: 'symptoms',
        name: 'الأعراض',
        hint: 'إيه اللي المريض بيحس بيه',
        rows: 5,
        cols: 9,
        wheel: ['S', 'H', 'T', 'N', 'E', 'I', 'G', 'S', 'T'],
        words: [
            {
                word: 'TIGHTNESS', row: 0, col: 0, dir: 'across', art: 'tightness',
                hint: 'إحساس الضغط في الصدر — الشكوى اللي بتتقال من غير ما حد يشاور على مكان.',
                fact: 'إحساس إن الصدر مضغوط أو مربوط بحزام. من أشهر شكاوى الربو، وبيتحس بسبب انقباض العضلات الملساء حوالين الشعب.',
            },
            {
                word: 'NIGHT', row: 0, col: 5, dir: 'down', art: 'night',
                hint: 'الوقت اللي بتزيد فيه الكحة وبتصحّي المريض من النوم.',
                fact: 'كحة أو صفير بيصحّي المريض بالليل من علامات إن الربو مش متحكم فيه، وبيتسأل عنها في كل زيارة.',
            },
            {
                word: 'SIGNS', row: 1, col: 4, dir: 'across', art: 'signs',
                hint: 'حاجات بتتشاف في المريض بالعين، مش حاجات بيشتكي منها.',
                fact: 'علامات الخطورة في النوبة: الكلام بكلمات مقطّعة، والجلوس متكئًا للأمام، وسرعة التنفس. لو موجودة، الحالة محتاجة تدخل أسرع.',
            },
            {
                word: 'TIGHT', row: 3, col: 2, dir: 'across', art: 'tight',
                hint: 'نفس إحساس الصدر المضغوط، لكن بكلمة واحدة قصيرة.',
                fact: 'لما المريض يوصف صدره بأنه tight، خد منه التفاصيل: بيحصل امتى، وبعد إيه، وبيتحسن بإيه. الوصف لوحده مش تشخيص.',
            },
        ],
        bonus: ['HINT', 'THIN', 'THING', 'SING', 'SIGH'],
        question: {
            prompt: 'المريض بيتكلم كلمات مقطّعة وبيميل للأمام عشان يتنفس. أنهي كلمة في الشبكة بتوصف اللي إنت شايفه؟',
            options: ['SIGNS', 'NIGHT', 'TIGHTNESS'],
            answer: 'SIGNS',
            note: 'دي علامات خطورة في النوبة، مش مجرد وصف للشكوى. الكلام المقطّع والوقفة المتكئة من علامات ضيق التنفس الشديد.',
        },
    },
    {
        id: 'triggers',
        name: 'المحفزات',
        hint: 'إيه اللي بينشّط الربو',
        rows: 5,
        cols: 7,
        wheel: ['Y', 'L', 'A', 'E', 'G', 'R', 'L'],
        words: [
            {
                word: 'ALLERGY', row: 0, col: 0, dir: 'across', art: 'allergy',
                hint: 'رد فعل جهاز المناعة لحاجة خارجية، وبيظهر في الأنف والعين.',
                fact: 'حساسية الأنف والعين (atopy) بتمشي مع الربو كتير، ومواد الحساسية من أشهر المحفزات.',
            },
            {
                word: 'EARLY', row: 0, col: 3, dir: 'down', art: 'early',
                hint: 'قبل الميعاد — عكس متأخر.',
                fact: 'أعراض آخر الليل وقبل الفجر من أشهر صور الربو. عشان كده بيتقاس البيك فلو الصبح ومساءً، والفرق بينهم بيفرق.',
            },
            {
                word: 'AGE', row: 1, col: 3, dir: 'across', art: 'age',
                hint: 'حاجة بتتكتب في التاريخ المرضي بالأرقام، والربو مش شرط يبدأ صغير.',
                fact: 'الربو ممكن يبدأ في أي سن، مش في الأطفال بس. الظهور الأول في الكبر وارد، وبيتشخص بنفس الأعراض المتغيرة.',
            },
        ],
        bonus: ['LARGE', 'REAL', 'YEAR', 'GLARE', 'LAYER'],
        question: {
            prompt: 'حساسية الأنف والعين بتمشي مع الربو في نفس المريض. أنهي كلمة في الشبكة بتشاور على السبب ده؟',
            options: ['ALLERGY', 'EARLY', 'AGE'],
            answer: 'ALLERGY',
            note: 'الربو والحساسية بيمشوا سوا كتير. عشان كده بيسأل عن حساسية الأنف والعين والجلد في نفس الزيارة.',
        },
    },
    {
        id: 'treatment',
        name: 'العلاج',
        hint: 'الوقائي والموسّع',
        rows: 5,
        cols: 8,
        wheel: ['D', 'O', 'R', 'E', 'T', 'I', 'S'],
        words: [
            {
                word: 'STEROID', row: 0, col: 0, dir: 'across', art: 'steroid',
                hint: 'مجموعة الدواء اللي بتقلل الالتهاب — أساس العلاج الوقائي.',
                fact: 'الستيرويد المستنشق هو أساس العلاج الوقائي (controller): بيقلل الالتهاب في الشعب، لكنه مش بيفتح الشعب في ثواني زي الموسّع.',
            },
            {
                word: 'TIRED', row: 0, col: 1, dir: 'down', art: 'tired',
                hint: 'حالة الجسم بعد مجهود، عكس نشيط.',
                fact: 'التعب والنهجان مع مجهود بسيط من أسباب إعادة تقييم الربو: يمكن التحكم ضعيف، أو فيه سبب تاني لازم يتشاف.',
            },
            {
                word: 'SIDE', row: 0, col: 0, dir: 'down', art: 'side',
                hint: 'نص الكلام عن الآثار — الآثار الـ…',
                fact: 'بحة الصوت والفطريات بالفم (كانديدا) من أشهر الآثار الجانبية للستيرويد المستنشق. المضمضة والغرغرة بعد الجرعة بتقللهم.',
            },
            {
                word: 'DOSE', row: 0, col: 6, dir: 'down', art: 'dose',
                hint: 'الكمية اللي بتتاخد في المرة الواحدة، والطبيب بيظبطها.',
                fact: 'الجرعة الوقائية بتتاخد كل يوم بانتظام حتى لو مفيش أعراض، والطبيب بيظبطها حسب درجة التحكم مش حسب اليوم.',
            },
            {
                word: 'REST', row: 2, col: 4, dir: 'across', art: 'rest',
                hint: 'اللي بياخده المريض لما يقف عن المجهود.',
                fact: 'لو المريض محتاج يقف ويستريح عشان يتنفس، دي علامة إن التحكم ضعيف — مش مجرد تعب عادي.',
            },
        ],
        bonus: ['DIET', 'EDIT', 'TIDE', 'RIDE', 'EDITOR', 'SORTED'],
        question: {
            prompt: 'أنهي حاجة في العلاج بتقلل الالتهاب، لكنها مش بتفتح الشعب فورًا؟',
            options: ['STEROID', 'DOSE', 'REST'],
            answer: 'STEROID',
            note: 'الوقائي بيشتغل على الالتهاب بالتدريج. الموسّع هو اللي بيفتح الشعب بسرعة، وده اللي بيتاخد وقت الأعراض.',
        },
    },
    {
        id: 'monitoring',
        name: 'المتابعة',
        hint: 'قياس ومتابعة',
        rows: 4,
        cols: 5,
        wheel: ['K', 'F', 'A', 'W', 'L', 'P', 'O', 'E'],
        words: [
            {
                word: 'WALK', row: 0, col: 4, dir: 'down', art: 'walk',
                hint: 'مجهود يومي بسيط، وممكن يبقى اختبار تحمّل.',
                fact: 'المشي والتمارين ممكن تفتح الأعراض (exercise-induced bronchoconstriction). بتتحسن بتسخين قبل المجهود وبموسّع قبل التمرين.',
            },
            {
                word: 'FLOW', row: 0, col: 1, dir: 'across', art: 'flow',
                hint: 'اللي البيك فلو ميتر بيقيسه: سرعة الهواء.',
                fact: 'قيس البيك فلو قبل وبعد موسّع الشعب: التحسن الواضح بيأكد إن الضيق قابل للعلاج (reversible).',
            },
            {
                word: 'PEAK', row: 3, col: 1, dir: 'across', art: 'peak',
                hint: 'أعلى نقطة في أي قياس — في الجبل أو في المنحنى.',
                fact: 'البيك فلو بيقيس أقصى سرعة زفير. الرقم الواحد مش المهم؛ المهم مقارنته بأفضل رقم للمريض نفسه.',
            },
        ],
        bonus: ['LAKE', 'POKE', 'FLAKE', 'POLE', 'WOLF'],
        question: {
            prompt: 'أنهي كلمة في الشبكة بتشاور على القياس اللي بيتقارن بأفضل رقم للمريض؟',
            options: ['PEAK', 'FLOW', 'WALK'],
            answer: 'PEAK',
            note: 'أفضل رقم للمريض هو المرجع. الأرقام بتتقارن بيه، مش بأرقام شخص تاني.',
        },
    },
];

const HINT_CAP = 3;
const KEY = 'mw-game-v1';

const EMPTY = { unlocked: 1, solved: {}, bonus: {}, done: [], reveals: {} };

function load() {
    try {
        const raw = JSON.parse(localStorage.getItem(KEY) || 'null');
        if (!raw || typeof raw !== 'object') return { ...EMPTY };
        return {
            unlocked: typeof raw.unlocked === 'number' ? raw.unlocked : 1,
            solved: raw.solved && typeof raw.solved === 'object' ? raw.solved : {},
            bonus: raw.bonus && typeof raw.bonus === 'object' ? raw.bonus : {},
            done: Array.isArray(raw.done) ? raw.done : [],
            reveals: raw.reveals && typeof raw.reveals === 'object' ? raw.reveals : {},
        };
    } catch (error) {
        return { ...EMPTY };
    }
}

function save(progress) {
    try {
        localStorage.setItem(KEY, JSON.stringify(progress));
        return true;
    } catch (error) {
        return false;
    }
}

const S = {
    progress: load(),
    levelIndex: 0,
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

function clearTimers() {
    timers.forEach((id) => window.clearTimeout(id));
    timers = [];
}

const level = () => LEVELS[S.levelIndex];
const solvedWords = () => S.progress.solved[level().id] || [];
const revealsOf = (word) => (S.progress.reveals[level().id] || {})[word] || 0;
const hintsUsed = () => Object.values(S.progress.reveals[level().id] || {}).reduce((sum, n) => sum + n, 0);
const hintsLeft = () => Math.max(0, HINT_CAP - hintsUsed());

function persist() {
    S.savedOk = save(S.progress);
}

function setLevel(index) {
    const target = LEVELS[index];
    const open = index + 1 <= S.progress.unlocked || S.progress.done.includes(target.id);
    if (!open) return;
    S.levelIndex = index;
    S.input = [];
    S.fact = null;
    S.hintOpen = false;
    S.wrong = [];
    S.toast = '';
    S.shake = false;
    S.stage = S.progress.done.includes(target.id) ? 'complete' : 'play';
    render();
}

function shakeOff() {
    S.shake = true;
    S.input = [];
    render();
    later(() => {
        S.shake = false;
        render();
    }, 430);
}

function flash(message) {
    S.toast = message;
    render();
    later(() => {
        S.toast = '';
        render();
    }, 2000);
}

function commit(entry) {
    S.progress.solved[level().id] = [...solvedWords(), entry.word];
    persist();
    S.fact = entry;
    S.justPlaced = cellKeysOf(entry);
    render();
    later(() => {
        S.justPlaced = [];
    }, 400);
}

function resolve(word) {
    const remaining = level().words.filter((entry) => !solvedWords().includes(entry.word));
    const target = remaining.find((entry) => entry.word === word);
    if (target) {
        S.input = [];
        commit(target);
        return true;
    }
    const found = S.progress.bonus[level().id] || [];
    if (level().bonus.includes(word) && !found.includes(word)) {
        S.input = [];
        S.progress.bonus[level().id] = [...found, word];
        persist();
        flash(`كلمة إضافية: ${word}`);
        return true;
    }
    return false;
}

function tapTile(index) {
    if (S.fact || S.stage !== 'play') return;
    if (S.input.includes(index)) return;
    const next = [...S.input, index];
    const word = next.map((tile) => level().wheel[tile]).join('');
    if (resolve(word)) return;
    S.input = next;
    const remaining = level().words.filter((entry) => !solvedWords().includes(entry.word));
    const longest = remaining.reduce((max, entry) => Math.max(max, entry.word.length), 0);
    if (next.length >= longest) {
        shakeOff();
        return;
    }
    render();
}

function submitTyped() {
    const word = S.input.map((tile) => level().wheel[tile]).join('');
    if (!word || S.fact) return;
    if (!resolve(word)) shakeOff();
}

function dismissFact() {
    S.fact = null;
    if (solvedWords().length >= level().words.length) S.stage = 'question';
    render();
}

function answer(option) {
    if (option !== level().question.answer) {
        S.wrong = [...S.wrong, option];
        render();
        return;
    }
    if (!S.progress.done.includes(level().id)) S.progress.done = [...S.progress.done, level().id];
    S.progress.unlocked = Math.max(S.progress.unlocked, Math.min(S.levelIndex + 2, LEVELS.length));
    persist();
    S.stage = 'complete';
    render();
}

function replayLevel() {
    S.progress.solved[level().id] = [];
    delete S.progress.reveals[level().id];
    persist();
    S.stage = 'play';
    S.input = [];
    S.fact = null;
    S.wrong = [];
    S.hintOpen = false;
    render();
}

function revealLetter(word) {
    if (hintsLeft() <= 0) return;
    const used = revealsOf(word);
    const entry = level().words.find((item) => item.word === word);
    if (!entry || used >= entry.word.length) return;
    const current = S.progress.reveals[level().id] || {};
    S.progress.reveals[level().id] = { ...current, [word]: used + 1 };
    persist();
    S.hintOpen = false;
    render();
}

function resetAll() {
    S.progress = { ...EMPTY, solved: {}, bonus: {}, done: [], reveals: {} };
    persist();
    S.levelIndex = 0;
    S.stage = 'play';
    S.input = [];
    S.fact = null;
    S.wrong = [];
    S.hintOpen = false;
    S.confirmReset = false;
    render();
}

function cellKeysOf(entry) {
    const keys = [];
    for (let i = 0; i < entry.word.length; i += 1) {
        const row = entry.dir === 'down' ? entry.row + i : entry.row;
        const col = entry.dir === 'across' ? entry.col + i : entry.col;
        keys.push(`${row}:${col}`);
    }
    return keys;
}

function gridModel() {
    const current = level();
    const solved = solvedWords();
    const cells = new Map();
    current.words.forEach((entry) => {
        cellKeysOf(entry).forEach((key, i) => {
            if (!cells.has(key)) cells.set(key, { letter: entry.word[i], state: 'empty' });
        });
    });
    current.words.forEach((entry) => {
        if (!solved.includes(entry.word)) return;
        cellKeysOf(entry).forEach((key, i) => {
            cells.set(key, { letter: entry.word[i], state: 'filled' });
        });
    });
    current.words.forEach((entry) => {
        if (solved.includes(entry.word)) return;
        const count = revealsOf(entry.word);
        cellKeysOf(entry).slice(0, count).forEach((key, i) => {
            const cell = cells.get(key);
            if (cell && cell.state === 'empty') cells.set(key, { letter: entry.word[i], state: 'hinted' });
        });
    });
    return cells;
}

function gridHTML() {
    const current = level();
    const cells = gridModel();
    let out = '';
    for (let row = 0; row < current.rows; row += 1) {
        for (let col = 0; col < current.cols; col += 1) {
            const key = `${row}:${col}`;
            const cell = cells.get(key);
            if (!cell) {
                out += '<div class="cell is-blank" aria-hidden="true"></div>';
                continue;
            }
            const fresh = S.justPlaced.includes(key) ? ' is-new' : '';
            out += `<div class="cell is-${cell.state}${fresh}">${cell.state === 'empty' ? '' : cell.letter}</div>`;
        }
    }
    return `<div class="grid" style="grid-template-columns:repeat(${current.cols}, var(--cell))" dir="ltr">${out}</div>`;
}

function wheelHTML() {
    const current = level();
    const tiles = current.wheel
        .map((letter, index) => {
            const angle = (360 / current.wheel.length) * index - 90;
            const rad = (angle * Math.PI) / 180;
            const left = 50 + 40 * Math.cos(rad);
            const top = 50 + 40 * Math.sin(rad);
            const used = S.input.includes(index);
            return `<button type="button" class="tile${used ? ' is-used' : ''}" style="left:${left}%;top:${top}%" data-action="tile" data-i="${index}"${used ? ' disabled' : ''}>${letter}</button>`;
        })
        .join('');
    return `<div class="wheel">${tiles}</div>`;
}

function hintSheetHTML() {
    const current = level();
    const remaining = current.words.filter((entry) => !solvedWords().includes(entry.word));
    const left = hintsLeft();
    if (!remaining.length) {
        return `<div class="sheet"><p class="hint-empty">مفيش كلمات فاضلة في المرحلة دي.</p></div>`;
    }
    const items = remaining
        .map((entry) => {
            const used = revealsOf(entry.word);
            const disabled = left <= 0 || used >= entry.word.length;
            const label = used >= entry.word.length ? 'الحروف كلها ظاهرة' : `اكشف حرف (${left})`;
            return `<div class="hint-item">
                <div class="hint-art">${ART[entry.art] || ''}</div>
                <div class="hint-body">
                    <div class="hint-meta"><span class="hint-len">${entry.word.length} حروف</span></div>
                    <p class="hint-text">${entry.hint}</p>
                    <button type="button" class="hint-reveal" data-action="reveal" data-word="${entry.word}"${disabled ? ' disabled' : ''}>${label}</button>
                </div>
            </div>`;
        })
        .join('');
    return `<div class="sheet"><div class="hint-list">${items}</div></div>`;
}

function render() {
    const current = level();
    const solved = solvedWords();
    const typed = S.input.map((tile) => current.wheel[tile]).join('');

    const chips = LEVELS.map((entry, index) => {
        const open = index + 1 <= S.progress.unlocked || S.progress.done.includes(entry.id);
        const classes = ['chip', index === S.levelIndex ? 'is-current' : '', open ? '' : 'is-locked'].filter(Boolean).join(' ');
        return `<button type="button" class="${classes}" role="tab" aria-selected="${index === S.levelIndex}" data-action="level" data-i="${index}"${open ? '' : ' disabled'}>
            <span class="chip-n">${index + 1}</span><span>${entry.name}</span>
        </button>`;
    }).join('');

    const helped = Object.keys(S.progress.reveals[current.id] || {}).length > 0;

    let body = '';
    if (S.stage === 'play') {
        body += gridHTML();
        if (S.fact) {
            body += `<div class="sheet">
                <div class="sheet-top"><span class="sheet-word">${S.fact.word}</span><span class="sheet-tag">معلومة</span></div>
                <p class="sheet-fact">${S.fact.fact}</p>
                <button type="button" class="btn is-primary" data-action="dismiss-fact">تمام</button>
            </div>`;
        } else {
            body += `<div class="typed${S.shake ? ' is-shaking' : ''}" aria-live="polite">${typed ? `<span dir="ltr">${typed}</span>` : '<span class="typed-hint">دوس على الحروف بالترتيب لتكوين الكلمة</span>'}</div>`;
            body += wheelHTML();
            body += `<div class="keys">
                <button type="button" class="key" data-action="back"${S.input.length ? '' : ' disabled'}>حذف حرف</button>
                <button type="button" class="key" data-action="clear"${S.input.length ? '' : ' disabled'}>مسح</button>
                <button type="button" class="key is-go" data-action="submit"${S.input.length ? '' : ' disabled'}>تأكيد</button>
            </div>`;
        }
    } else if (S.stage === 'question') {
        body += gridHTML();
        const options = current.question.options
            .map((option) => {
                const isWrong = S.wrong.includes(option);
                return `<button type="button" class="option${isWrong ? ' is-wrong' : ''}" data-action="answer" data-opt="${option}"${isWrong ? ' disabled' : ''}>${option}</button>`;
            })
            .join('');
        body += `<div class="panel">
            <p class="panel-label">سؤال المرحلة</p>
            <p class="panel-q">${current.question.prompt}</p>
            <div class="options">${options}</div>
            ${S.wrong.length ? '<p class="note">مش دي. جرّب تاني.</p>' : ''}
        </div>`;
    } else {
        body += gridHTML();
        body += `<div class="panel">
            <p class="panel-label">المرحلة خلصت${helped ? ' — بمساعدة' : ''}</p>
            <p class="panel-q">${current.question.note}</p>
            <div class="actions">
                ${S.levelIndex + 1 < LEVELS.length ? '<button type="button" class="btn is-primary" data-action="next">المرحلة اللي بعدها</button>' : ''}
                <button type="button" class="btn" data-action="replay">إعادة المرحلة</button>
            </div>
            ${S.levelIndex + 1 === LEVELS.length ? '<p class="note">دي آخر مرحلة في النموذج الأولي.</p>' : ''}
        </div>`;
    }

    const reset = S.confirmReset
        ? '<button type="button" class="link" data-action="reset-all">أيوه، امسح كل حاجة</button><button type="button" class="link" data-action="reset-cancel">لا</button>'
        : '<button type="button" class="link" data-action="reset">مسح التقدم</button>';

    app.innerHTML = `
        <div class="levels" role="tablist" aria-label="المراحل">${chips}</div>
        <div class="clue">
            <p class="clue-text">${current.name}: ${current.hint}</p>
            <div class="clue-side">
                <span class="count">${solved.length} من ${current.words.length}</span>
                <button type="button" class="hint-btn" data-action="hint-toggle" aria-expanded="${S.hintOpen}">تلميح</button>
            </div>
        </div>
        ${S.hintOpen ? hintSheetHTML() : ''}
        ${body}
        <div class="toast" role="status">${S.toast}</div>
        <div class="foot">${reset}<span class="saved">${S.savedOk ? 'التقدم محفوظ على الجهاز ده' : 'مش قادر أحفظ التقدم على الجهاز ده'}</span></div>
    `;
}

if (app) app.addEventListener('click', (event) => {
    const button = event.target.closest('[data-action]');
    if (!button) return;
    const action = button.dataset.action;
    if (action === 'level') setLevel(Number(button.dataset.i));
    else if (action === 'tile') tapTile(Number(button.dataset.i));
    else if (action === 'back') { S.input = S.input.slice(0, -1); render(); }
    else if (action === 'clear') { S.input = []; render(); }
    else if (action === 'submit') submitTyped();
    else if (action === 'dismiss-fact') dismissFact();
    else if (action === 'hint-toggle') { S.hintOpen = !S.hintOpen; render(); }
    else if (action === 'reveal') revealLetter(button.dataset.word);
    else if (action === 'answer') answer(button.dataset.opt);
    else if (action === 'next') setLevel(S.levelIndex + 1);
    else if (action === 'replay') replayLevel();
    else if (action === 'reset') { S.confirmReset = true; render(); }
    else if (action === 'reset-cancel') { S.confirmReset = false; render(); }
    else if (action === 'reset-all') resetAll();
});

window.addEventListener('pagehide', clearTimers);

if (app) {
    const firstOpen = LEVELS.findIndex((entry) => !S.progress.done.includes(entry.id));
    if (firstOpen === -1) {
        S.levelIndex = LEVELS.length - 1;
        S.stage = 'complete';
    } else {
        S.levelIndex = Math.max(0, Math.min(firstOpen, Math.max(S.progress.unlocked - 1, 0)));
    }
    render();
}
