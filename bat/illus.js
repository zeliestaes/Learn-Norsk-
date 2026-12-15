// Illustrations SVG du vocabulaire : dessins d'objets + zooms sur le schéma de la goélette.
const W = '#b98b4f', WD = '#8b6a3d', WL = '#d9b07a', ST = '#7b8794', DK = '#27323f', RP = '#c9a96a', OR = '#c9783f';
const ART = `
<rect x="0" y="0" width="400" height="176" fill="#eef6fb"/>
<rect x="0" y="172" width="400" height="68" fill="#bfdff5"/>
<path d="M0 186 q12 -5 24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0" fill="none" stroke="#9cc8e6" stroke-width="1.5"/>
<path d="M0 204 q12 -5 24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0" fill="none" stroke="#a9d2ec" stroke-width="1.5"/>
<!-- voiles (derrière) -->
<polygon points="143,100 246,28 246,98" fill="#efe9dc" stroke="#cfc8b8"/>
<polygon points="8,111 116,45 100,108" fill="#f6f3ec" stroke="#cfc8b8"/>
<polygon points="62,124 134,42 124,118" fill="#ece7dc" stroke="#cfc8b8"/>
<polygon points="252,44 317,37 336,105 252,110" fill="#f3efe6" stroke="#cfc8b8"/>
<!-- mâts -->
<line x1="140" y1="129" x2="140" y2="26" stroke="#b98b4f" stroke-width="4.5" stroke-linecap="round"/>
<line x1="250" y1="128" x2="250" y2="20" stroke="#b98b4f" stroke-width="5" stroke-linecap="round"/>
<line x1="68" y1="126" x2="6" y2="112" stroke="#d2a45f" stroke-width="4.5" stroke-linecap="round"/>
<line x1="250" y1="44" x2="318" y2="36" stroke="#b98b4f" stroke-width="3" stroke-linecap="round"/>
<line x1="250" y1="111" x2="336" y2="106" stroke="#b98b4f" stroke-width="3.5" stroke-linecap="round"/>
<!-- voile carrée -->
<polygon points="112,64 168,64 174,96 106,96" fill="#e9cb90" stroke="#b99252"/>
<g stroke="#b99252" stroke-width=".8" opacity=".7"><line x1="124" y1="64" x2="121" y2="96"/><line x1="140" y1="64" x2="140" y2="96"/><line x1="156" y1="64" x2="159" y2="96"/></g>
<line x1="108" y1="64" x2="172" y2="64" stroke="#b98b4f" stroke-width="3" stroke-linecap="round"/>
<!-- gréement -->
<g stroke="#5b6573" stroke-width="1" fill="none">
<line x1="140" y1="30" x2="6" y2="112"/><line x1="250" y1="22" x2="142" y2="52"/><line x1="250" y1="22" x2="344" y2="120"/>
<line x1="138" y1="56" x2="116" y2="128"/><line x1="142" y1="56" x2="168" y2="128"/><line x1="248" y1="50" x2="226" y2="127"/>
</g>
<!-- coque -->
<path d="M62 124 Q200 140 346 118 L342 150 Q335 170 300 176 L118 176 Q72 160 62 124 Z" fill="#27323f"/>
<g stroke="#3d4b5c" stroke-width="1"><line x1="100" y1="134" x2="100" y2="172"/><line x1="120" y1="134" x2="120" y2="172"/><line x1="140" y1="134" x2="140" y2="172"/><line x1="160" y1="134" x2="160" y2="172"/><line x1="180" y1="134" x2="180" y2="172"/><line x1="200" y1="134" x2="200" y2="172"/><line x1="220" y1="134" x2="220" y2="172"/><line x1="240" y1="134" x2="240" y2="172"/><line x1="260" y1="134" x2="260" y2="172"/><line x1="280" y1="134" x2="280" y2="172"/><line x1="300" y1="134" x2="300" y2="172"/><line x1="320" y1="134" x2="320" y2="172"/></g>
<path d="M64 134 Q200 150 345 128" fill="none" stroke="#f3ecd9" stroke-width="2.5"/>
<path d="M60 124 Q200 140 348 118" fill="none" stroke="#b98b4f" stroke-width="4"/>
<path d="M120 176 L300 178 L296 187 L126 187 Z" fill="#5b4636"/>
<polygon points="338,140 350,140 354,184 340,176" fill="#5b4636"/>
<line x1="344" y1="124" x2="318" y2="118" stroke="#b98b4f" stroke-width="3" stroke-linecap="round"/>
<rect x="172" y="114" width="46" height="16" rx="2" fill="#d9b07a" stroke="#8b6a3d"/>
<rect x="100" y="125" width="22" height="5" rx="1" fill="#d9b07a" stroke="#8b6a3d"/>
<ellipse cx="200" cy="137" rx="3" ry="6" fill="#f6f3ec"/><ellipse cx="284" cy="133" rx="3" ry="6" fill="#f6f3ec"/>
<rect x="0" y="172" width="400" height="68" fill="#bfdff5" opacity=".55"/>
<line x1="0" y1="172" x2="400" y2="172" stroke="#5a9bc4" stroke-width="1" stroke-dasharray="4 3"/>
`;
export const DEFS = `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><g id="boat-art">${ART}</g></defs></svg>`;

const frame = (inner, bg = '#e6f1f8') => `<svg class="illus" viewBox="0 0 120 80" role="img"><rect width="120" height="80" fill="${bg}"/>${inner}</svg>`;
const rope = (d, w = 3) => `<path d="${d}" fill="none" stroke="${RP}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="#a88a4a" stroke-width="${w}" stroke-linecap="round" stroke-dasharray="1.5 3" opacity=".6"/>`;
const arrow = (x1, y1, x2, y2, c = OR, w = 3) => {
  const a = Math.atan2(y2 - y1, x2 - x1), L = 8;
  const p = (da) => `${x2 - L * Math.cos(a + da)},${y2 - L * Math.sin(a + da)}`;
  return `<g stroke="${c}" fill="${c}" stroke-width="${w}" stroke-linecap="round"><line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/><polygon points="${x2},${y2} ${p(0.5)} ${p(-0.5)}" stroke="none"/></g>`;
};

// vue de dessus (étrave en haut)
const top = (left = '', right = '', extra = '') => frame(`
<rect width="120" height="80" fill="#bfdff5"/>
<path d="M60 4 Q84 26 82 56 L82 70 Q60 77 38 70 L38 56 Q36 26 60 4 Z" fill="${WL}" stroke="${WD}" stroke-width="2"/>
<path d="M60 4 Q36 26 38 56 L38 70 Q49 74 60 74 Z" fill="${left || 'rgba(255,255,255,0)'}"/>
<path d="M60 4 Q84 26 82 56 L82 70 Q71 74 60 74 Z" fill="${right || 'rgba(255,255,255,0)'}"/>
<line x1="60" y1="4" x2="60" y2="74" stroke="${WD}" stroke-width="1" stroke-dasharray="3 3"/>
<circle cx="60" cy="32" r="3" fill="${WD}"/><circle cx="60" cy="52" r="3" fill="${WD}"/>${extra}`, '#bfdff5');
const wind = (x = 6, dim = 1) => [14, 36, 58].map((y) => arrow(x, y, x + 24, y + 4, '#2f6f9f', 2.5)).join('').replace(/<g /g, `<g opacity="${dim}" `);

// zoom sur le schéma principal
const CROP = { 1: [84, 137, 120], 2: [336, 136, 120], 3: [240, 153, 230], 6: [210, 184, 150], 7: [347, 166, 110], 8: [322, 114, 110], 9: [108, 172, 140],
  13: [232, 129, 130], 14: [195, 121, 110], 15: [111, 121, 100], 16: [301, 124, 120], 22: [40, 119, 130], 23: [140, 40, 200], 24: [250, 72, 200],
  25: [294, 109, 140], 26: [284, 40, 140], 27: [168, 64, 120], 28: [46, 87, 150], 29: [162, 112, 130], 34: [292, 78, 170], 35: [140, 80, 150],
  36: [70, 98, 150], 37: [112, 106, 150], 38: [205, 82, 160] };
function crop(id, p) {
  const [x, y, w] = CROP[id], h = w * 2 / 3;
  const vx = Math.max(0, Math.min(400 - w, x - w / 2)), vy = Math.max(0, Math.min(240 - h, y - h / 2));
  const r = w / 11;
  return `<svg class="illus" viewBox="${vx} ${vy} ${w} ${h}" role="img"><use href="#boat-art"/><circle cx="${x}" cy="${y}" r="${r * 1.7}" fill="${OR}" opacity=".18"/><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${OR}" stroke-width="${w / 45}"/><circle cx="${x}" cy="${y}" r="${w / 50}" fill="${OR}"/></svg>`;
}

const ICONS = {
  4: () => frame(`${[0, 1, 2, 3, 4].map((i) => `<rect x="0" y="${6 + i * 14}" width="120" height="14" fill="${i % 2 ? '#c99a5b' : W}" stroke="${WD}" stroke-width="1.2"/>`).join('')}
    <rect x="1" y="34" width="118" height="14" fill="none" stroke="${OR}" stroke-width="3"/>
    ${[14, 44, 74, 104].map((x) => [13, 27, 41, 55, 69].map((y) => `<circle cx="${x}" cy="${y}" r="1.6" fill="${WD}"/>`).join('')).join('')}`),
  5: () => frame(`<path d="M12 10 Q14 66 60 72 Q106 66 108 10" fill="none" stroke="${WL}" stroke-width="9" stroke-linecap="round"/>
    <path d="M24 12 Q26 56 60 62 Q94 56 96 12" fill="none" stroke="${OR}" stroke-width="5"/>
    <path d="M32 14 Q34 50 60 55 Q86 50 88 14" fill="none" stroke="${OR}" stroke-width="5"/>
    <line x1="10" y1="16" x2="110" y2="16" stroke="${WD}" stroke-width="5" stroke-linecap="round"/>`),
  10: () => frame(`<g fill="none" stroke="#4a5563" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"><circle cx="60" cy="13" r="6"/><line x1="60" y1="19" x2="60" y2="64"/><line x1="46" y1="30" x2="74" y2="30"/><path d="M28 50 Q60 86 92 50"/></g>
    <g fill="#4a5563"><path d="M20 44 L36 46 L30 60 Z"/><path d="M100 44 L84 46 L90 60 Z"/></g>`),
  11: () => frame(`<rect y="34" width="120" height="46" fill="${DK}"/><rect y="46" width="120" height="3" fill="#f3ecd9"/><rect y="28" width="120" height="8" fill="${W}"/>
    <path d="M52 36 Q60 44 68 36" fill="none" stroke="${RP}" stroke-width="3"/><line x1="60" y1="40" x2="60" y2="46" stroke="${RP}" stroke-width="3"/>
    <rect x="46" y="44" width="28" height="34" rx="14" fill="#f6f3ec" stroke="#cfc8b8" stroke-width="2"/><ellipse cx="60" cy="48" rx="3" ry="2" fill="#cfc8b8"/>`),
  12: () => frame(`<rect x="50" y="26" width="16" height="44" rx="3" fill="${ST}"/><rect x="42" y="68" width="32" height="6" rx="2" fill="#4a5563"/>
    <line x1="22" y1="38" x2="96" y2="14" stroke="${WD}" stroke-width="5" stroke-linecap="round"/><circle cx="58" cy="26" r="4" fill="#4a5563"/>
    <path d="M66 52 H92 V60" fill="none" stroke="${ST}" stroke-width="7"/>
    ${[[92, 66], [94, 72], [90, 74]].map(([x, y]) => `<path d="M${x} ${y} q-3 4 0 6 q3 -2 0 -6" fill="#5a9bc4"/>`).join('')}`),
  17: () => frame(`<rect x="14" y="26" width="10" height="34" rx="2" fill="#4a5563"/><rect x="96" y="26" width="10" height="34" rx="2" fill="#4a5563"/>
    <rect x="24" y="32" width="72" height="22" fill="${ST}"/>${[30, 42, 54, 66, 78, 88].map((x) => `<line x1="${x}" y1="32" x2="${x}" y2="54" stroke="#4a5563" stroke-width="1.5"/>`).join('')}
    <line x1="106" y1="43" x2="114" y2="14" stroke="${WD}" stroke-width="4" stroke-linecap="round"/>
    ${[56, 62, 68, 74].map((y, i) => `<ellipse cx="60" cy="${y}" rx="${i % 2 ? 3 : 5}" ry="${i % 2 ? 5 : 3}" fill="none" stroke="#4a5563" stroke-width="2.4"/>`).join('')}`),
  18: () => frame(`<rect y="58" width="120" height="22" fill="#9aa5b1"/><rect y="58" width="120" height="3" fill="#7b8794"/>
    <rect x="50" y="26" width="20" height="34" rx="2" fill="${DK}"/><ellipse cx="60" cy="26" rx="17" ry="6" fill="#3d4b5c"/><rect x="45" y="55" width="30" height="5" rx="1" fill="#3d4b5c"/>
    ${rope('M20 70 Q40 46 52 40 Q60 36 68 40 Q80 46 96 30')}${rope('M52 42 Q60 48 68 42')}`),
  19: () => frame(`<rect y="54" width="120" height="26" fill="${WL}"/><line y1="67" x2="120" y2="67" stroke="${WD}" stroke-width="1"/>
    <path d="M22 50 Q28 34 58 40 L62 40 Q92 34 98 50 L92 54 Q86 44 60 47 Q34 44 28 54 Z" fill="#4a5563"/><rect x="56" y="46" width="8" height="10" fill="#4a5563"/>
    ${rope('M10 72 L46 44 L76 40 L40 40 L84 46 L110 66')}`),
  20: () => frame(`<rect x="6" y="14" width="108" height="10" rx="3" fill="${WL}" stroke="${WD}"/>
    ${[22, 46, 70, 94].map((x) => `<rect x="${x - 2.5}" y="22" width="5" height="26" fill="${W}" stroke="${WD}"/><circle cx="${x}" cy="49" r="4.5" fill="${W}" stroke="${WD}"/>`).join('')}
    ${rope('M46 25 Q30 44 40 60 Q60 72 74 60 Q80 44 70 25')}${rope('M44 36 Q60 46 72 36')}`),
  21: () => frame(`<ellipse cx="60" cy="68" rx="26" ry="6" fill="#4a5563"/><rect x="42" y="30" width="36" height="38" fill="${ST}"/><ellipse cx="60" cy="68" rx="18" ry="4" fill="#9aa5b1" opacity=".0"/>
    <ellipse cx="60" cy="30" rx="18" ry="6" fill="#9aa5b1"/><rect x="56" y="18" width="8" height="12" fill="#4a5563"/>
    ${[40, 48, 56].map((y) => `<path d="M40 ${y} Q60 ${y + 6} 80 ${y}" fill="none" stroke="${RP}" stroke-width="4"/>`).join('')}
    <line x1="64" y1="20" x2="104" y2="10" stroke="#4a5563" stroke-width="4" stroke-linecap="round"/><circle cx="106" cy="9" r="4" fill="${WD}"/>${rope('M8 64 Q30 60 42 58', 3.5)}`),
  30: () => frame(`<line x1="38" y1="4" x2="38" y2="78" stroke="${W}" stroke-width="5" stroke-linecap="round"/>
    <polygon points="42,12 42,64 98,64" fill="#f3efe6" stroke="#cfc8b8"/><circle cx="36" cy="10" r="5" fill="${WL}" stroke="${WD}"/>
    ${rope('M33 12 Q28 40 30 60')}<rect x="24" y="58" width="12" height="5" rx="2" fill="#4a5563"/>${arrow(14, 52, 14, 22)}`),
  31: () => frame(`<polygon points="8,8 94,8 94,26 8,28" fill="#f3efe6" stroke="#cfc8b8"/><line x1="6" y1="29" x2="96" y2="29" stroke="${W}" stroke-width="5" stroke-linecap="round"/>
    <rect y="66" width="120" height="14" fill="${WL}"/><circle cx="90" cy="56" r="5" fill="${WD}"/>${rope('M96 31 L90 52 M90 60 Q70 62 52 58 L30 52')}${arrow(40, 56, 18, 50)}`),
  32: () => frame(`<circle cx="60" cy="8" r="5" fill="none" stroke="#4a5563" stroke-width="2.5"/>
    <rect x="42" y="14" width="36" height="52" rx="16" fill="${WL}" stroke="${WD}" stroke-width="2"/><circle cx="60" cy="38" r="13" fill="${WD}"/><circle cx="60" cy="38" r="3" fill="#4a5563"/>
    ${rope('M52 78 L52 40 Q52 30 60 28 Q68 30 68 40 L68 78', 3.5)}`),
  33: () => frame(`${[[38, 26], [30, 20], [22, 15], [14, 10]].map(([rx, ry]) => `<ellipse cx="58" cy="42" rx="${rx}" ry="${ry}" fill="none" stroke="${RP}" stroke-width="6"/><ellipse cx="58" cy="42" rx="${rx}" ry="${ry}" fill="none" stroke="#a88a4a" stroke-width="6" stroke-dasharray="2 5" opacity=".5"/>`).join('')}
    ${rope('M96 46 Q108 56 112 72', 5)}`),
  39: () => top('', 'rgba(63,143,107,.7)', `<text x="92" y="42" font-size="12" font-weight="800" fill="#1f6b49">→</text>`),
  40: () => top('rgba(200,87,87,.7)', '', `<text x="14" y="42" font-size="12" font-weight="800" fill="#a03a3a">←</text>`),
  41: () => top('', '', `<path d="M60 4 Q48 14 46 26 L74 26 Q72 14 60 4 Z" fill="rgba(201,120,63,.8)"/>${arrow(60, 62, 60, 12, '#1f3347', 5)}`),
  42: () => top('', '', `<path d="M40 62 L80 62 L82 70 Q60 77 38 70 Z" fill="rgba(201,120,63,.8)"/>${arrow(60, 14, 60, 68, '#1f3347', 5)}`),
  43: () => top('rgba(201,120,63,.75)', '', wind(2)),
  44: () => top('', 'rgba(201,120,63,.75)', wind(2)),
};
export function illus(p) {
  if (ICONS[p.id]) return ICONS[p.id]();
  if (CROP[p.id]) return crop(p.id, p);
  return '';
}
