// Voix québécoise : lecture des étapes. Les boutons restent cachés tant que audio/manifest.json ne liste aucun clip.
let clips = new Set();
let onState = () => {};
const player = { audio: null, current: null, order: [], autoNext: false, session: 0 };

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
export const voiceAuto = () => player.autoNext;
export function setVoiceAuto(v) { player.autoNext = !!v; }
export function setVoiceListener(fn) { onState = fn; }
export const voiceCurrent = () => player.current;

function clearCurrent() {
  const prev = player.current;
  player.current = null;
  if (prev) onState(prev, false);
  return prev;
}

export function stopVoice() {
  player.session++;
  if (player.audio) {
    try { player.audio.pause(); } catch {}
    player.audio.removeAttribute('src');
  }
  clearCurrent();
}

function ensureAudio() {
  if (player.audio) return player.audio;
  const audio = new Audio();
  audio.preload = 'none';
  player.audio = audio;
  audio.addEventListener('ended', () => {
    if (!audio.getAttribute('src')) return;
    const done = clearCurrent();
    if (player.autoNext && done && !document.hidden) {
      const list = player.order;
      const k = list.indexOf(done);
      const next = k >= 0 ? list.slice(k + 1).find(voiceHas) : null;
      if (next) playVoice(next, list);
    }
  });
  audio.addEventListener('error', () => {
    if (audio.getAttribute('src') && audio.error) clearCurrent();
  });
  return audio;
}

// ids : liste ordonnée des clips de la vue, pour l’enchaînement automatique.
export function playVoice(id, ids = []) {
  if (!voiceHas(id)) return;
  if (player.current === id && player.audio && !player.audio.paused) { stopVoice(); return; }
  const list = [...ids];
  stopVoice();
  const audio = ensureAudio();
  const session = player.session;
  player.order = list;
  audio.src = 'audio/' + id + '.mp3';
  player.current = id;
  onState(id, true);
  audio.play().catch(() => {
    if (session === player.session) clearCurrent();
  });
}

document.addEventListener('visibilitychange', () => {
  if (document.hidden) stopVoice();
});
