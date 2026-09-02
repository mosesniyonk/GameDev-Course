/**
 * Asset loader with progress reporting and Web Audio playback.
 *
 * const assets = createAssets();
 * await assets.load({
 *   images: { tower: 'sprites/tower.png' },
 *   sounds: { shoot: 'audio/shoot.ogg' },
 *   json:   { waves: 'data/waves.json' },
 * }, (done, total) => drawProgressBar(done / total));
 *
 * assets.image('tower'), assets.json('waves'), assets.play('shoot')
 *
 * Audio: browsers refuse to start an AudioContext before the user interacts
 * with the page. Call assets.unlockAudio() from your first click handler.
 */
export function createAssets() {
  const images = new Map();
  const buffers = new Map();
  const json = new Map();
  let audioCtx = null;

  function ensureAudio() {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    return audioCtx;
  }

  function loadImage(url) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = () => reject(new Error(`Failed to load image ${url}`));
      img.src = url;
    });
  }

  async function loadSound(url) {
    const res = await fetch(url);
    const data = await res.arrayBuffer();
    return ensureAudio().decodeAudioData(data);
  }

  async function loadJson(url) {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`Failed to load ${url}: ${res.status}`);
    return res.json();
  }

  return {
    async load(manifest, onProgress = () => {}) {
      const jobs = [];
      for (const [key, url] of Object.entries(manifest.images ?? {}))
        jobs.push(loadImage(url).then((v) => images.set(key, v)));
      for (const [key, url] of Object.entries(manifest.sounds ?? {}))
        jobs.push(loadSound(url).then((v) => buffers.set(key, v)));
      for (const [key, url] of Object.entries(manifest.json ?? {}))
        jobs.push(loadJson(url).then((v) => json.set(key, v)));

      let done = 0;
      onProgress(0, jobs.length);
      await Promise.all(
        jobs.map((p) =>
          p.then(() => {
            done += 1;
            onProgress(done, jobs.length);
          }),
        ),
      );
    },
    image: (key) => images.get(key),
    json: (key) => json.get(key),
    unlockAudio() {
      const ctx = ensureAudio();
      if (ctx.state === 'suspended') ctx.resume();
    },
    play(key, { volume = 1, rate = 1 } = {}) {
      const buffer = buffers.get(key);
      if (!buffer || !audioCtx) return;
      const src = audioCtx.createBufferSource();
      src.buffer = buffer;
      src.playbackRate.value = rate;
      const gain = audioCtx.createGain();
      gain.gain.value = volume;
      src.connect(gain).connect(audioCtx.destination);
      src.start();
    },
  };
}
