// Fiche « anatomie du bateau » : schéma interactif d'une goélette à deux mâts + quiz.
import { h, shuffle } from './util.js';
import { speak, sfx } from './audio.js';
import { DEFS, illus } from './illus.js';

let DATA = null;
async function load() {
  if (DATA) return DATA;
  const r = await fetch('bateau.json', { cache: 'no-cache' });
  if (!r.ok) throw new Error('bateau.json ' + r.status);
  return (DATA = await r.json());
}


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
    h('div', { html: `<svg class="boat-svg" viewBox="0 0 400 200" width="560" role="img" aria-label="Schéma d'une goélette"><use href="#boat-art"/>${dots}</svg>` }));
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
      h('div', { class: 'illus-wrap', html: illus(sel) }),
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
        h('div', { class: 'thumb', html: illus(p) }),
        h('div', { class: 'w' }, h('div', { class: 'no' }, p.en), h('div', null, p.no, h('span', { class: 'pron' }, '  ' + p.pron)), h('small', { class: 'muted' }, p.fr)),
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
    h('div', { html: DEFS }),
    h('h1', { style: { marginBottom: '4px' } }, '⚓ Båt'),
    h('p', { class: 'muted', style: { marginBottom: '12px' } }, 'Anatomie d\'une goélette en bois. Ton bateau sera un peu différent : on complétera sur place.'),
    photoBox, file,
    h('div', { class: 'card boat-card' }, svgWrap, hint), info, quizBtn,
    h('div', { style: { height: '14px' } }), tabs, list));
  drawPhoto(); drawInfo(); drawTabs(); drawList();
}
