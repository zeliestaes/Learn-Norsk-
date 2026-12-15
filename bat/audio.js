// Voix norvégienne (synthèse vocale du téléphone) + petits sons.
const synth = 'speechSynthesis' in window ? window.speechSynthesis : null;
let voices = [];
const refresh = () => { if (synth) voices = synth.getVoices().filter((v) => /^(nb|no|nn)([-_]|$)/i.test(v.lang) || /norw|norsk|nora|henrik|iselin/i.test(v.name)); };
if (synth) { refresh(); synth.addEventListener?.('voiceschanged', refresh); }
export const hasVoice = () => voices.length > 0;
let keep = null;
export function speak(text, { slow = false } = {}) {
  if (!synth) return;
  synth.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = 'nb-NO';
  const v = voices.find((x) => /nora/i.test(x.name)) || voices.find((x) => /^nb/i.test(x.lang)) || voices[0];
  if (v) u.voice = v;
  u.rate = slow ? 0.55 : 0.9;
  keep = u;
  setTimeout(() => synth.speak(u), 30);
}
let ctx = null;
function tone(freq, start, dur, type = 'sine', vol = 0.12) {
  try {
    ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
    if (ctx.state === 'suspended') ctx.resume();
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type; o.frequency.value = freq;
    const t = ctx.currentTime + start;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(ctx.destination);
    o.start(t); o.stop(t + dur + 0.05);
  } catch { /* ignoré */ }
}
export const sfx = {
  good: () => { tone(660, 0, 0.12); tone(880, 0.1, 0.18); },
  bad: () => tone(220, 0, 0.22, 'triangle', 0.1),
  win: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.12, 0.25)),
};
