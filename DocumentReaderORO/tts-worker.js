// Worker de voz neuronal (Piper): descarga la voz una vez, la guarda en el móvil
// y genera el audio de cada frase sin bloquear la pantalla.
import { TtsSession, stored, remove } from './piper-bundle.js';

let session = null, current = '';

self.onmessage = async ({ data: m }) => {
  try {
    if (m.type === 'stored') {
      self.postMessage({ id: m.id, ok: true, list: await stored() });
    } else if (m.type === 'remove') {
      await remove(m.voice);
      if (current === m.voice) { session = null; current = ''; TtsSession._instance = null; }
      self.postMessage({ id: m.id, ok: true });
    } else if (m.type === 'init') {
      if (current !== m.voice || !session) {
        TtsSession._instance = null;
        session = null;
        session = await TtsSession.create({
          voiceId: m.voice,
          progress: p => self.postMessage({ type: 'progress', loaded: p.loaded, total: p.total, url: p.url })
        });
        current = m.voice;
      }
      self.postMessage({ id: m.id, ok: true });
    } else if (m.type === 'predict') {
      globalThis.__piperSpeaker = m.speaker || 0;
      globalThis.__piperRate = m.rate || 1;
      const wav = await session.predict(m.text);
      self.postMessage({ id: m.id, ok: true, wav });
    }
  } catch (e) {
    self.postMessage({ id: m.id, ok: false, error: String(e && e.message || e) });
  }
};
