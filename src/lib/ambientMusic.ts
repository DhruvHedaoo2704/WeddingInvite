/**
 * Built-in ambient score: a soft tanpura-style drone with a gentle plucked
 * raag-Yaman-inspired melody and bell tones. It is synthesised in the browser as a
 * seamless 32-second WAV loop so the invitation works with no audio file.
 * To use real music instead, set `musicUrl` in src/data/wedding.ts.
 */
const SAMPLE_RATE = 16000;
const DURATION = 32;
const TAU = Math.PI * 2;

// Pluck start times (s) and pitches (Hz) — D major / Yaman colours
const MELODY: Array<[number, number]> = [
  [0, 440],
  [1, 493.88],
  [2, 554.37],
  [3.5, 493.88],
  [4.5, 440],
  [5.5, 415.3],
  [6.5, 369.99],
  [7.5, 415.3],
  [8, 440],
  [9, 554.37],
  [10, 587.33],
  [11.5, 554.37],
  [12.5, 493.88],
  [13.5, 440],
  [14.5, 493.88],
  [15.5, 554.37],
  [16, 659.25],
  [17, 587.33],
  [18, 554.37],
  [19.5, 493.88],
  [20.5, 440],
  [21.5, 415.3],
  [22.5, 369.99],
  [23.5, 329.63],
  [24, 369.99],
  [25, 415.3],
  [26, 440],
  [27, 415.3],
  [28, 369.99],
  [29.5, 329.63],
  [30.5, 293.66],
  [31, 293.66],
];

function encodeWav(samples: Float32Array, rate: number): Blob {
  const buffer = new ArrayBuffer(44 + samples.length * 2);
  const view = new DataView(buffer);
  const write = (offset: number, text: string) => {
    for (let i = 0; i < text.length; i++) view.setUint8(offset + i, text.charCodeAt(i));
  };
  write(0, "RIFF");
  view.setUint32(4, 36 + samples.length * 2, true);
  write(8, "WAVE");
  write(12, "fmt ");
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, 1, true);
  view.setUint32(24, rate, true);
  view.setUint32(28, rate * 2, true);
  view.setUint16(32, 2, true);
  view.setUint16(34, 16, true);
  write(36, "data");
  view.setUint32(40, samples.length * 2, true);
  for (let i = 0; i < samples.length; i++) {
    const s = Math.max(-1, Math.min(1, samples[i]));
    view.setInt16(44 + i * 2, s < 0 ? s * 0x8000 : s * 0x7fff, true);
  }
  return new Blob([buffer], { type: "audio/wav" });
}

let cachedUrl: string | null = null;
let inflight: Promise<string> | null = null;

/** Synthesises the loop in small slices, yielding to the browser so the page never janks. */
export function createAmbientWavUrl(): Promise<string> {
  if (cachedUrl) return Promise.resolve(cachedUrl);
  if (inflight) return inflight;
  inflight = (async () => {
    let last = performance.now();
    const breathe = async () => {
      if (performance.now() - last > 10) {
        await new Promise<void>((r) => setTimeout(r, 0));
        last = performance.now();
      }
    };

    const N = SAMPLE_RATE * DURATION;
    const drone = new Float32Array(N);
    const melody = new Float32Array(N);

    // Drone pad — frequencies snapped to whole cycles so the loop is seamless
    const snap = (f: number) => Math.round(f * DURATION) / DURATION;
    const voices: Array<[number, number]> = [
      [snap(73.42), 0.14],
      [snap(146.83), 0.15],
      [snap(220), 0.09],
      [snap(293.66), 0.06],
    ];
    for (let i = 0; i < N; i++) {
      const t = i / SAMPLE_RATE;
      const breath = 0.78 + 0.22 * Math.sin((TAU * t) / 8);
      let sum = 0;
      for (const [f, a] of voices) {
        sum += a * (Math.sin(TAU * f * t) + 0.28 * Math.sin(TAU * 2 * f * t) + 0.1 * Math.sin(TAU * 3 * f * t));
      }
      drone[i] = sum * breath;
      if ((i & 4095) === 0) await breathe();
    }

    // Plucked notes + soft bells (wrap around the loop end)
    for (const [t0, f] of MELODY) {
      const start = Math.floor(t0 * SAMPLE_RATE);
      const len = Math.floor(3.4 * SAMPLE_RATE);
      for (let j = 0; j < len; j++) {
        const tt = j / SAMPLE_RATE;
        const env = Math.exp(-tt * 1.3) * Math.min(1, tt / 0.006);
        const tone =
          Math.sin(TAU * f * tt) +
          0.5 * Math.sin(TAU * 2 * f * tt) * Math.exp(-tt * 0.8) +
          0.25 * Math.sin(TAU * 3 * f * tt) * Math.exp(-tt * 1.2) +
          0.12 * Math.sin(TAU * 4 * f * tt) * Math.exp(-tt * 1.6);
        melody[(start + j) % N] += tone * env * 0.2;
        if ((j & 4095) === 0) await breathe();
      }
      if (Math.abs(t0 % 8) < 0.01) {
        const bellLen = Math.floor(3 * SAMPLE_RATE);
        for (let j = 0; j < bellLen; j++) {
          const tt = j / SAMPLE_RATE;
          const env = Math.exp(-tt * 1.4) * Math.min(1, tt / 0.004);
          const bell = Math.sin(TAU * f * 2 * tt) + 0.5 * Math.sin(TAU * f * 5.4 * tt) * Math.exp(-tt * 2);
          melody[(start + j) % N] += bell * env * 0.05;
          if ((j & 4095) === 0) await breathe();
        }
      }
    }

    // Circular echo for a spacious, temple-like feel
    const out = new Float32Array(N);
    const delays = [0.43, 0.86, 1.29].map((d) => Math.floor(d * SAMPLE_RATE));
    const gains = [0.42, 0.24, 0.12];
    for (let i = 0; i < N; i++) {
      let m = melody[i];
      for (let k = 0; k < delays.length; k++) {
        m += melody[(i - delays[k] + N) % N] * gains[k];
      }
      out[i] = drone[i] + m;
      if ((i & 16383) === 0) await breathe();
    }

    let peak = 0;
    for (let i = 0; i < N; i++) peak = Math.max(peak, Math.abs(out[i]));
    const scale = peak > 0 ? 0.85 / peak : 1;
    for (let i = 0; i < N; i++) out[i] *= scale;

    cachedUrl = URL.createObjectURL(encodeWav(out, SAMPLE_RATE));
    return cachedUrl;
  })();
  return inflight;
}
