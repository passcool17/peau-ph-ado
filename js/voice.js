// Voix québécoise : lecture des étapes. Les boutons restent cachés tant que audio/manifest.json ne liste aucun clip.
let clips = new Set();
let audio = null;
let current = null;
let autoNext = false;
let onState = () => {};
let order = [];

export async function loadVoice() {
  try {
    const r = await fetch('audio/manifest.json');
    if (!r.ok) return;
    const j = await r.json();
    clips = new Set((Array.isArray(j.clips) ? j.clips : []).map((c) => String(typeof c === 'string' ? c : c.file || '').replace(/^audio\//, '')));
  } catch { clips = new Set(); }
}
export const voiceHas = (id) => clips.has(id + '.mp3');
export const voiceAny = (ids) => ids.some(voiceHas);
export const voiceAuto = () => autoNext;
export function setVoiceAuto(v) { autoNext = !!v; }
export function setVoiceListener(fn) { onState = fn; }
export const voiceCurrent = () => current;

export function stopVoice() {
  if (audio) { try { audio.pause(); } catch {} audio.removeAttribute('src'); }
  if (current) { const prev = current; current = null; onState(prev, false); }
}

// ids : liste ordonnée des clips de la vue, pour l’enchaînement automatique.
export function playVoice(id, ids = []) {
  if (!voiceHas(id)) return;
  if (current === id && audio && !audio.paused) { stopVoice(); return; }
  stopVoice();
  if (!audio) {
    audio = new Audio();
    audio.preload = 'none';
    audio.addEventListener('ended', () => {
      const done = current;
      current = null;
      if (done) onState(done, false);
      if (autoNext && done) {
        const k = order.indexOf(done);
        const next = k >= 0 ? order.slice(k + 1).find(voiceHas) : null;
        if (next) playVoice(next, ids);
      }
    });
    audio.addEventListener('error', () => { const prev = current; current = null; if (prev) onState(prev, false); });
  }
  order = ids;
  audio.src = 'audio/' + id + '.mp3';
  current = id;
  onState(id, true);
  audio.play().catch(() => { const prev = current; current = null; if (prev) onState(prev, false); });
}
