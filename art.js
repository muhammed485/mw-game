/* Line art for the word game: one large glyph plus a small marker, drawn with
   a single stroke weight in the palette's two colours. Everything is inline SVG,
   so the illustrations ship with the app and work offline. */

const INK = '#4d3533';
const SEA = '#7f9c7d';
const TERRA = '#c95f5b';
const BLUE = '#5c76ad';

const BASE = {
    chest: `<rect x="24" y="14" width="48" height="44" rx="12"/><path d="M24 36h48"/>`,
    heart: `<path d="M48 74S16 54 16 34a16 16 0 0 1 32-6 16 16 0 0 1 32 6c0 20-32 40-32 40z"/>`,
    chair: `<path d="M34 16v36M34 52h32M66 52v24M34 52v24"/><path d="M34 30h14M34 42h14" stroke="${SEA}"/>`,
    monitor: `<rect x="12" y="14" width="72" height="46" rx="7"/><path d="M40 74h16M48 60v14"/><path d="M20 40h10l6-10 6 20 6-10h10" stroke="${SEA}"/>`,
    chart: `<path d="M16 76V16M16 76h64"/><path d="M30 62V44M46 62V30M62 62V50" stroke="${SEA}"/>`,
    eye: `<path d="M8 44c11-14 25-21 40-21s29 7 40 21c-11 14-25 21-40 21S19 58 8 44z"/><circle cx="48" cy="44" r="9"/>`,
    arm: `<path d="M34 12v30l-9 26a8 8 0 0 0 14 4l9-22 15 7a8 8 0 0 0 6-14L46 28V12"/>`,
    battery: `<rect x="12" y="30" width="56" height="30" rx="7"/><path d="M76 40v10"/><rect x="20" y="38" width="12" height="14" rx="2" fill="${TERRA}" stroke="none"/><path d="M40 38v14M52 38v14" stroke="${SEA}"/>`,
    lungs: `<path d="M48 12v24"/><path d="M48 36c-9 0-15 8-17 18-2 9-3 18-1 22 3 5 11 2 13-6l5-16"/><path d="M48 36c9 0 15 8 17 18 2 9 3 18 1 22-3 5-11 2-13-6l-5-16"/>`,
    clock: `<circle cx="48" cy="44" r="28"/><path d="M48 28v16l12 8"/>`,
    airway: `<path d="M48 12v24"/><path d="M48 36c-9 6-13 14-13 24"/><path d="M48 36c9 6 13 14 13 24"/><circle cx="35" cy="66" r="5" stroke="${SEA}"/><circle cx="61" cy="66" r="5" stroke="${SEA}"/>`,
    moon: `<path d="M62 12a34 34 0 1 0 0 64" stroke-width="10" stroke-linecap="round"/>`,
    lips: `<path d="M12 44c11-10 25-15 36-15s25 5 36 15c-11 13-25 19-36 19S23 57 12 44z"/><path d="M12 44h72"/>`,
    mouth: `<path d="M16 38h64c-6 18-18 28-32 28S22 56 16 38z"/><path d="M30 46h36"/>`,
    brain: `<circle cx="48" cy="42" r="26"/><path d="M34 34c6-6 14-4 16 2M62 34c-6-6-14-4-16 2M34 52c8 6 18 6 26 0" stroke="${SEA}"/>`,
    hand: `<path d="M34 78V46a7 7 0 0 1 14 0V28a7 7 0 0 1 14 0v18a7 7 0 0 1 14 0v32z"/>`,
    skin: `<path d="M12 30c11-8 20 8 32 0s21 8 32 0"/><path d="M12 48c11-8 20 8 32 0s21 8 32 0" stroke="${SEA}"/><path d="M12 66c11-8 20 8 32 0s21 8 32 0"/>`,
    pill: `<rect x="16" y="32" width="64" height="28" rx="14"/><path d="M48 32v28"/>`,
    body: `<circle cx="48" cy="18" r="10"/><path d="M48 28v26M48 38l-15 9M48 38l15 9M48 54l-11 22M48 54l11 22"/>`,
    cross: `<path d="M48 18v56M20 46h56" stroke-width="10" stroke-linecap="round"/>`,
    drop: `<path d="M48 12c14 18 22 27 22 39a22 22 0 0 1-44 0c0-12 8-21 22-39z"/>`,
    bag: `<path d="M32 22h32v36a10 10 0 0 1-10 10H42a10 10 0 0 1-10-10z"/><path d="M48 68v10M40 34h16" stroke="${SEA}"/>`,
    air: `<path d="M12 28c11-9 19 9 30 0s19 9 30 0"/><path d="M12 46c11-9 19 9 30 0s19 9 30 0" stroke="${SEA}"/><path d="M12 64c11-9 19 9 30 0"/>`,
    spine: `<path d="M48 10v76"/><path d="M39 22h18M37 36h22M39 50h18M37 64h22M39 76h18" stroke="${SEA}"/>`,
    flame: `<path d="M48 10c12 15 21 24 21 36a21 21 0 0 1-42 0c0-9 4-14 9-20 2 7 6 9 9 9 4 0 3-15 3-25z"/>`,
    smoke: `<path d="M30 74c-9-7-5-18 3-20-6-10 4-19 12-15 2-10 16-12 20-2 10-2 14 12 4 18 8 4 6 16-4 19z"/>`,
    bottle: `<path d="M36 12h24v10l7 9v40a9 9 0 0 1-9 9H38a9 9 0 0 1-9-9V31l7-9z"/><path d="M36 44h24" stroke="${SEA}"/>`,
    spoon: `<ellipse cx="48" cy="30" rx="13" ry="17"/><path d="M48 47v33"/>`,
    bug: `<circle cx="48" cy="46" r="17"/><path d="M33 32l-8-8M63 32l8-8M31 46H14M65 46h17M33 60l-8 8M63 60l8 8"/>`,
    snake: `<path d="M64 16c-16 0-16 14 0 14s16 14 0 14-16 14 0 14 12 8 8 14"/><circle cx="70" cy="18" r="5" stroke="${SEA}"/>`,
    vial: `<path d="M38 14h20v46a10 10 0 0 1-20 0z"/><path d="M34 14h28M38 40h20" stroke="${SEA}"/>`,
    paddles: `<circle cx="32" cy="38" r="16"/><circle cx="32" cy="38" r="7" stroke="${SEA}"/><circle cx="64" cy="38" r="16"/><circle cx="64" cy="38" r="7" stroke="${SEA}"/><path d="M26 54l-6 22M70 54l6 22"/>`,
    head: `<circle cx="48" cy="36" r="23"/><path d="M38 59v17M58 59v17"/>`,
    ear: `<path d="M62 20c-16-7-30 2-30 20 0 16 11 22 11 32 0 9 11 11 15 2"/><path d="M54 34c-7-2-13 2-13 10" stroke="${SEA}"/>`,
    kidney: `<path d="M40 16C24 16 14 28 14 44s10 28 26 28c10 0 13-8 13-16V32c0-8-3-16-13-16z"/><path d="M46 34c9-3 16 1 18 8" stroke="${SEA}"/>`,
    liver: `<path d="M12 34c16-11 38-13 56-7 9 3 12 11 7 18-7 11-22 19-37 21-9 1-15-4-17-13-2-8-2-13-9-19z"/><path d="M42 40c7 5 9 12 7 21" stroke="${SEA}"/>`,
    sugar: `<path d="M28 36h26v26H28z"/><path d="M28 36l11-9h26l-11 9M54 36l11-9v26l-11 9" stroke="${SEA}"/>`,
    gland: `<path d="M48 18c-11 0-17 6-17 13 0 9 8 13 17 13s17-4 17-13c0-7-6-13-17-13z"/><path d="M48 44v30M39 27c-6 5-6 15 0 20M57 27c6 5 6 15 0 20" stroke="${SEA}"/>`,
    bone: `<path d="M36 24a9 9 0 1 0-9 9l28 28a9 9 0 1 0 9 9 9 9 0 1 0 9-9L45 33a9 9 0 1 0-9-9z"/>`,
    scale: `<rect x="16" y="30" width="64" height="40" rx="9"/><path d="M32 54a16 16 0 0 1 32 0" stroke="${SEA}"/><path d="M48 54l10-10" stroke="${TERRA}"/><path d="M34 40h28" stroke="${SEA}"/>`,
    foot: `<path d="M34 78c-8 0-12-6-12-14 0-9 4-14 4-24 0-11 6-18 15-18s14 7 14 17c0 6-2 10-2 16 0 7 5 9 5 15 0 5-3 8-8 8z"/><path d="M40 30c4 3 4 9 0 12" stroke="${SEA}"/>`,
};

const ACCENT = {
    dot: `<circle cx="78" cy="76" r="5" fill="${INK}" stroke="none"/>`,
    dots: `<circle cx="70" cy="78" r="4" fill="${SEA}" stroke="none"/><circle cx="80" cy="70" r="4" fill="${SEA}" stroke="none"/><circle cx="84" cy="82" r="3" fill="${SEA}" stroke="none"/>`,
    wave: `<path d="M64 76c5-8 9 8 14 0" stroke="${SEA}"/>`,
    waves: `<path d="M62 72c5-7 9 7 14 0" stroke="${SEA}"/><path d="M64 82c5-7 9 7 14 0" stroke="${SEA}"/>`,
    bolt: `<path d="M80 60l-12 16h9l-5 14 14-18h-9z" fill="${TERRA}" stroke="none"/>`,
    loop: `<path d="M70 84c-10 0-11-14 0-14s9 12 0 12" stroke="${SEA}"/>`,
    bang: `<circle cx="76" cy="72" r="11" stroke="${TERRA}"/><path d="M76 65v7M76 78v1" stroke="${TERRA}"/>`,
    ring: `<circle cx="76" cy="74" r="9" stroke="${SEA}"/>`,
    up: `<path d="M76 86V64M69 71l7-7 7 7" stroke="${SEA}"/>`,
    down: `<path d="M76 62v22M69 77l7 7 7-7" stroke="${SEA}"/>`,
    out: `<path d="M64 82l18-18M76 62h7v7" stroke="${SEA}"/>`,
    slash: `<path d="M66 84L86 62" stroke="${TERRA}"/>`,
    blue: `<circle cx="78" cy="76" r="6" fill="${BLUE}" stroke="none"/>`,
    cross: `<path d="M76 64v22M65 75h22" stroke="${SEA}"/>`,
};

function icon(base, accent) {
    const glyph = BASE[base] || BASE.cross;
    const mark = ACCENT[accent] || ACCENT.dot;
    return `<svg viewBox="0 0 96 96" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${glyph}${mark}</svg>`;
}

/* The asthma module's illustrations were drawn before the glyph system and stay as they are. */
const CUSTOM_ART = {
    tightness: `<rect x="30" y="32" width="36" height="30" rx="9"/><path d="M8 47h14M74 47h14" stroke="${SEA}"/><path d="M26 39l-8 8 8 8M70 39l8 8-8 8" stroke="${SEA}"/>`,
    tight: `<path d="M18 22v52M78 22v52"/><path d="M28 48l7-9 7 18 7-18 7 18 7-18 7 9"/><path d="M8 48h6M82 48h6" stroke="${TERRA}"/>`,
    night: `<path d="M64 14a34 34 0 1 0 0 68" stroke-width="12" stroke-linecap="round"/><path d="M78 20l4 9-4 9-4-9z" fill="${SEA}" stroke="none"/><path d="M70 46l3 7-3 7-3-7z" fill="${SEA}" stroke="none"/>`,
    signs: `<path d="M48 14l34 60H14z"/><path d="M48 38v16" stroke="${TERRA}"/><circle cx="48" cy="63" r="3" fill="${TERRA}" stroke="none"/>`,
    allergy: `<circle cx="48" cy="30" r="11"/><path d="M48 41v41"/><path d="M48 62c-10 0-16-6-18-12 10-2 16 4 18 12z" stroke="${SEA}"/><circle cx="72" cy="20" r="3" fill="${TERRA}" stroke="none"/><circle cx="80" cy="32" r="2.5" fill="${TERRA}" stroke="none"/><circle cx="66" cy="34" r="2" fill="${TERRA}" stroke="none"/>`,
    early: `<path d="M10 70h76"/><path d="M30 70a18 18 0 0 1 36 0"/><path d="M48 34V22M30 42l-8-8M66 42l8-8" stroke="${TERRA}"/>`,
    age: `<rect x="16" y="24" width="64" height="58" rx="9"/><path d="M34 16v14M62 16v14"/><circle cx="34" cy="48" r="3" fill="${SEA}" stroke="none"/><circle cx="48" cy="48" r="3" fill="${SEA}" stroke="none"/><circle cx="62" cy="48" r="3" fill="${SEA}" stroke="none"/><circle cx="34" cy="64" r="3" fill="${SEA}" stroke="none"/><circle cx="48" cy="64" r="3" fill="${SEA}" stroke="none"/>`,
    steroid: `<rect x="12" y="26" width="72" height="44" rx="10"/><circle cx="32" cy="41" r="6" stroke="${SEA}"/><circle cx="48" cy="41" r="6" stroke="${SEA}"/><circle cx="64" cy="41" r="6" stroke="${SEA}"/><circle cx="32" cy="57" r="6" stroke="${SEA}"/><circle cx="48" cy="57" r="6" stroke="${SEA}"/><circle cx="64" cy="57" r="6" stroke="${SEA}"/>`,
    dose: `<path d="M28 22h40l-5 54H33z"/><path d="M30 40h36M31 54h34M32 66h32" stroke="${SEA}"/><path d="M33 78h30" stroke="${TERRA}"/>`,
    side: `<rect x="16" y="34" width="60" height="26" rx="13"/><path d="M46 34v26"/><path d="M52 78h28M74 72l6 6-6 6" stroke="${SEA}"/>`,
    rest: `<path d="M34 18v40M34 58h34M68 58v24M34 58v24"/><path d="M34 32h16M34 44h16" stroke="${SEA}"/>`,
    tired: `<rect x="12" y="34" width="58" height="28" rx="7"/><path d="M78 42v12"/><rect x="18" y="40" width="10" height="16" rx="2" fill="${TERRA}" stroke="none"/><path d="M36 40v16M50 40v16" stroke="${SEA}"/>`,
    peak: `<path d="M10 76l26-36 14 18 10-14 26 32z"/><path d="M50 40V18"/><path d="M50 18h16l-4 6 4 6H50" stroke="${TERRA}"/>`,
    flow: `<path d="M14 32c10-9 18 9 28 0s18 9 28 0"/><path d="M14 50c10-9 18 9 28 0s18 9 28 0"/><path d="M14 68c10-9 18 9 28 0" stroke="${SEA}"/><path d="M46 68h28M66 60l8 8-8 8" stroke="${SEA}"/>`,
    walk: `<path d="M32 20c6 0 10 6 10 14s-4 16-10 16-10-8-10-16 4-14 10-14z"/><path d="M64 46c6 0 10 6 10 14s-4 16-10 16-10-8-10-16 4-14 10-14z"/><circle cx="26" cy="14" r="2.5" fill="${SEA}" stroke="none"/><circle cx="34" cy="13" r="2.5" fill="${SEA}" stroke="none"/><circle cx="58" cy="40" r="2.5" fill="${SEA}" stroke="none"/><circle cx="66" cy="39" r="2.5" fill="${SEA}" stroke="none"/>`,
};

function artSVG(spec) {
    if (typeof spec === 'string') {
        const inner = CUSTOM_ART[spec] || CUSTOM_ART.tightness;
        return `<svg viewBox="0 0 96 96" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${inner}</svg>`;
    }
    return icon(spec[0], spec[1]);
}
