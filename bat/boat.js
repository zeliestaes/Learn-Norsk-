// Fiche « anatomie du bateau » : schéma interactif d'une goélette à deux mâts + quiz.
import { h, shuffle } from './util.js';
import { speak, sfx } from './audio.js';

let DATA = null;
async function load() {
  if (DATA) return DATA;
  const r = await fetch('bateau.json', { cache: 'no-cache' });
  if (!r.ok) throw new Error('bateau.json ' + r.status);
  return (DATA = await r.json());
}

const WOOD = '#b98b4f';
const ART = `
<rect x="0" y="0" width="400" height="176" fill="#eef6fb"/>
<rect x="0" y="172" width="400" height="68" fill="#bfdff5"/>
<path d="M0 186 q12 -5 24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0" fill="none" stroke="#9cc8e6" stroke-width="1.5"/>
<path d="M0 204 q12 -5 24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0" fill="none" stroke="#a9d2ec" stroke-width="1.5"/>
<!-- voiles (derrière) -->
<polygon id="p-stagseil" points="143,100 246,28 246,98" fill="#efe9dc" stroke="#cfc8b8"/>
<polygon id="p-klyver" points="8,111 116,45 100,108" fill="#f6f3ec" stroke="#cfc8b8"/>
<polygon id="p-fokk" points="62,124 134,42 124,118" fill="#ece7dc" stroke="#cfc8b8"/>
<polygon id="p-storseil" points="252,44 317,37 336,105 252,110" fill="#f3efe6" stroke="#cfc8b8"/>
<!-- mâts -->
<line x1="140" y1="129" x2="140" y2="26" stroke="${WOOD}" stroke-width="4.5" stroke-linecap="round"/>
<line x1="250" y1="128" x2="250" y2="20" stroke="${WOOD}" stroke-width="5" stroke-linecap="round"/>
<line x1="68" y1="126" x2="6" y2="112" stroke="#d2a45f" stroke-width="4.5" stroke-linecap="round"/>
<line x1="250" y1="44" x2="318" y2="36" stroke="${WOOD}" stroke-width="3" stroke-linecap="round"/>
<line x1="250" y1="111" x2="336" y2="106" stroke="${WOOD}" stroke-width="3.5" stroke-linecap="round"/>
<!-- voile carrée -->
<polygon id="p-raseil" points="112,64 168,64 174,96 106,96" fill="#e9cb90" stroke="#b99252"/>
<g stroke="#b99252" stroke-width=".8" opacity=".7"><line x1="124" y1="64" x2="121" y2="96"/><line x1="140" y1="64" x2="140" y2="96"/><line x1="156" y1="64" x2="159" y2="96"/></g>
<line x1="108" y1="64" x2="172" y2="64" stroke="${WOOD}" stroke-width="3" stroke-linecap="round"/>
<!-- gréement -->
<g stroke="#5b6573" stroke-width="1" fill="none">
<line x1="140" y1="30" x2="6" y2="112"/><line x1="250" y1="22" x2="142" y2="52"/><line x1="250" y1="22" x2="344" y2="120"/>
<line x1="138" y1="56" x2="116" y2="128"/><line x1="142" y1="56" x2="168" y2="128"/><line x1="248" y1="50" x2="226" y2="127"/>
</g>
<!-- coque -->
<path d="M62 124 Q200 140 346 118 L342 150 Q335 170 300 176 L118 176 Q72 160 62 124 Z" fill="#27323f"/>
<g stroke="#3d4b5c" stroke-width="1">${[100,120,140,160,180,200,220,240,260,280,300,320].map((x) => `<line x1="${x}" y1="134" x2="${x}" y2="172"/>`).join('')}</g>
<path d="M64 134 Q200 150 345 128" fill="none" stroke="#f3ecd9" stroke-width="2.5"/>
<path d="M60 124 Q200 140 348 118" fill="none" stroke="${WOOD}" stroke-width="4"/>
<path d="M120 176 L300 178 L296 187 L126 187 Z" fill="#5b4636"/>
<polygon points="338,140 350,140 354,184 340,176" fill="#5b4636"/>
<line x1="344" y1="124" x2="318" y2="118" stroke="${WOOD}" stroke-width="3" stroke-linecap="round"/>
<rect x="172" y="114" width="46" height="16" rx="2" fill="#d9b07a" stroke="#8b6a3d"/>
<rect x="100" y="125" width="22" height="5" rx="1" fill="#d9b07a" stroke="#8b6a3d"/>
<ellipse cx="200" cy="137" rx="3" ry="6" fill="#f6f3ec"/><ellipse cx="284" cy="133" rx="3" ry="6" fill="#f6f3ec"/>
<rect x="0" y="172" width="400" height="68" fill="#bfdff5" opacity=".55"/>
<line x1="0" y1="172" x2="400" y2="172" stroke="#5a9bc4" stroke-width="1" stroke-dasharray="4 3"/>
`;

export function Boat(app) {
  app.replaceChildren(h('div', { class: 'screen' }, h('h1', null, 'Båt'), h('p', { class: 'muted' }, 'Chargement…')));
  load().then((d) => render(app, d)).catch((e) => {
    app.replaceChildren(h('div', { class: 'screen' }, h('div', { class: 'card' }, h('h2', null, 'Contenu introuvable'), h('p', null, e.message))));
  });
}

function render(app, data) {
  const parts = data.parts;
  const byId = new Map(parts.map((p) => [p.id, p]));
  const spots = parts.filter((p) => p.x != null);
  let group = 'all';
  let sel = null;
  let quiz = null; // { order, i, score, tries, hint, done }

  const dots = spots.map((p) => `<g class="spot" data-id="${p.id}" transform="translate(${p.x} ${p.y})"><circle class="hit" r="10"/><circle class="ring" r="6.5"/><circle class="dot" r="3.6"/></g>`).join('');
  const svgWrap = h('div', { class: 'boat-scroll' },
    h('div', { html: `<svg class="boat-svg" viewBox="0 0 400 200" width="560" role="img" aria-label="Schéma d'une goélette">${ART}${dots}</svg>` }));
  const hint = h('p', { class: 'muted boat-hint' }, '← Fais glisser le schéma, puis touche une pièce →');
  const info = h('div', { class: 'card boat-info' });
  const tabs = h('div', { class: 'boat-tabs' });
  const list = h('div', { class: 'list' });
  const quizBtn = h('button', { class: 'btn secondary', onclick: startQuiz }, '🎯 Quiz : touche la bonne pièce');

  const spotEl = (id) => svgWrap.querySelector(`.spot[data-id="${id}"]`);
  svgWrap.querySelectorAll('.spot').forEach((g) => g.addEventListener('click', () => onSpot(+g.dataset.id)));

  function mark() {
    svgWrap.querySelectorAll('.spot').forEach((g) => g.classList.remove('sel', 'ok', 'ko'));
    if (!quiz && sel) spotEl(sel.id)?.classList.add('sel');
  }
  function reveal(p) {
    sel = p; mark(); drawInfo(); speak(p.no);
    const g = spotEl(p.id);
    if (g) {
      const box = svgWrap, scale = box.scrollWidth / 400;
      box.scrollTo({ left: Math.max(0, p.x * scale - box.clientWidth / 2), behavior: 'smooth' });
    }
  }
  function drawInfo() {
    if (quiz) return drawQuiz();
    if (!sel) {
      info.replaceChildren(h('b', null, 'Touche une pièce du bateau'), h('p', { class: 'muted' }, 'Tu verras son nom en norvégien, en français et en anglais. Pour ce schéma, le bateau regarde vers la gauche.'));
      return;
    }
    info.replaceChildren(
      h('div', { class: 'row' },
        h('div', { style: { flex: 1 } },
          h('div', { class: 'en', style: { fontSize: '1.4rem', fontWeight: 800 } }, sel.en),
          h('div', { class: 'no2' }, sel.no, h('span', { class: 'pron' }, '  ' + sel.pron))),
        h('button', { class: 'icon-btn mint', 'aria-label': 'Écouter', onclick: () => speak(sel.no) }, '🔊'),
        h('button', { class: 'icon-btn lilac', 'aria-label': 'Écouter lentement', onclick: () => speak(sel.no, { slow: true }) }, '🐢')),
      h('div', { style: { marginTop: '6px' } }, h('b', null, sel.fr)),
      h('p', null, sel.desc),
      ...(sel.x == null ? [h('p', { class: 'muted' }, 'Pas dessiné sur le schéma : cherche-le sur le vrai bateau.')] : []));
  }
  function onSpot(id) {
    const p = byId.get(id);
    if (quiz) return answer(p);
    reveal(p);
  }

  function drawTabs() {
    const g = data.groupes;
    tabs.replaceChildren(...[['all', 'Tout'], ...Object.entries(g)].map(([k, label]) =>
      h('button', { class: 'chip' + (group === k ? ' on' : ''), onclick: () => { group = k; drawTabs(); drawList(); } }, label)));
  }
  function drawList() {
    const rows = parts.filter((p) => group === 'all' || p.g === group);
    list.replaceChildren(...rows.map((p) => h('div', { class: 'word', onclick: () => { if (quiz) return; sel = p; mark(); drawInfo(); speak(p.no); if (p.x != null) reveal(p); window.scrollTo({ top: 0, behavior: 'smooth' }); } },
      h('div', { class: 'top' },
        h('div', { class: 'w' }, h('div', { class: 'no' }, p.en), h('div', null, p.no, h('span', { class: 'pron' }, '  ' + p.pron)), h('small', { class: 'muted' }, p.fr)),
        p.x == null ? h('small', { class: 'muted' }, 'liste') : h('small', { class: 'muted' }, '📍'),
        h('button', { class: 'icon-btn', 'aria-label': 'Écouter', onclick: (e) => { e.stopPropagation(); speak(p.no); } }, '🔊')))));
  }

  // ----- Quiz -----
  function startQuiz() {
    quiz = { order: shuffle(spots).slice(0, 10), i: 0, score: 0, tries: 0, hint: false, done: false };
    sel = null; mark(); quizBtn.style.display = 'none'; drawInfo();
    speak(quiz.order[0].no);
  }
  function stopQuiz() { quiz = null; quizBtn.style.display = ''; mark(); drawInfo(); }
  function answer(p) {
    if (!quiz || quiz.done || quiz.locked) return;
    const target = quiz.order[quiz.i];
    if (p.id === target.id) {
      sfx.good(); if (quiz.tries === 0) quiz.score++;
      spotEl(p.id)?.classList.add('ok'); quiz.locked = true;
      setTimeout(() => { quiz.locked = false; next(); }, 650);
    } else {
      sfx.bad(); quiz.tries++; quiz.hint = true;
      const g = spotEl(p.id); g?.classList.add('ko'); setTimeout(() => g?.classList.remove('ko'), 500);
      if (quiz.tries >= 3) {
        spotEl(target.id)?.classList.add('ok'); quiz.locked = true;
        setTimeout(() => { quiz.locked = false; next(); }, 1400);
      }
      drawQuiz();
    }
  }
  function next() {
    quiz.i++; quiz.tries = 0; quiz.hint = false;
    svgWrap.querySelectorAll('.spot').forEach((g) => g.classList.remove('ok', 'ko'));
    if (quiz.i >= quiz.order.length) { quiz.done = true; sfx.win(); }
    else speak(quiz.order[quiz.i].no);
    drawQuiz();
  }
  function drawQuiz() {
    if (!quiz) return;
    if (quiz.done) {
      info.replaceChildren(h('h2', null, `Score : ${quiz.score} / ${quiz.order.length}`),
        h('p', { class: 'muted' }, quiz.score >= 8 ? 'Du kan båten din ! ⚓' : 'Encore un tour pour fixer les noms.'),
        h('button', { class: 'btn', onclick: startQuiz }, 'Rejouer'), h('button', { class: 'btn ghost', onclick: stopQuiz }, 'Retour à la fiche'));
      return;
    }
    const t = quiz.order[quiz.i];
    info.replaceChildren(
      h('small', { class: 'muted' }, `Question ${quiz.i + 1} / ${quiz.order.length}`),
      h('div', { class: 'row' },
        h('div', { style: { flex: 1 } }, h('div', { class: 'en', style: { fontSize: '1.4rem', fontWeight: 800 } }, t.en), h('div', { class: 'no2' }, t.no, h('span', { class: 'pron' }, '  ' + t.pron))),
        h('button', { class: 'icon-btn mint', 'aria-label': 'Écouter', onclick: () => speak(t.no) }, '🔊')),
      quiz.hint ? h('p', null, '💡 ', t.fr) : h('p', { class: 'muted' }, 'Touche cette pièce sur le schéma.'),
      h('button', { class: 'btn ghost small', onclick: stopQuiz }, 'Arrêter'));
  }

  // ----- Photo du bateau (gardée sur l'appareil, jamais envoyée) -----
  const KEY = 'bat-photo';
  const photoBox = h('div', { class: 'card photo-card' });
  const file = h('input', { type: 'file', accept: 'image/*', style: { display: 'none' } });
  function drawPhoto() {
    let src = null;
    try { src = localStorage.getItem(KEY); } catch { /* ignoré */ }
    photoBox.replaceChildren(
      src ? h('img', { class: 'photo', src, alt: 'Photo du bateau' }) : h('div', { class: 'photo-empty' }, h('div', { style: { fontSize: '2.2rem' } }, '📷'), h('p', { class: 'muted' }, 'Ajoute une photo du bateau pour la garder sous les yeux avec le schéma.')),
      h('div', { class: 'row', style: { marginTop: '10px' } },
        h('button', { class: 'btn secondary small', onclick: () => file.click() }, src ? 'Changer la photo' : 'Ajouter une photo'),
        src ? h('button', { class: 'btn ghost small', onclick: () => { try { localStorage.removeItem(KEY); } catch { /* ignoré */ } drawPhoto(); } }, 'Retirer') : null));
  }
  file.addEventListener('change', () => {
    const f = file.files[0]; if (!f) return;
    const img = new Image(), url = URL.createObjectURL(f);
    img.onload = () => {
      const k = Math.min(1, 1200 / Math.max(img.width, img.height));
      const c = document.createElement('canvas'); c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
      c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
      URL.revokeObjectURL(url);
      try { localStorage.setItem(KEY, c.toDataURL('image/jpeg', 0.82)); } catch { alert('Photo trop lourde pour être gardée.'); }
      file.value = ''; drawPhoto();
    };
    img.src = url;
  });

  app.replaceChildren(h('div', { class: 'screen' },
    h('h1', { style: { marginBottom: '4px' } }, '⚓ Båt'),
    h('p', { class: 'muted', style: { marginBottom: '12px' } }, 'Anatomie d\'une goélette en bois. Ton bateau sera un peu différent : on complétera sur place.'),
    photoBox, file,
    h('div', { class: 'card boat-card' }, svgWrap, hint), info, quizBtn,
    h('div', { style: { height: '14px' } }), tabs, list));
  drawPhoto(); drawInfo(); drawTabs(); drawList();
}
