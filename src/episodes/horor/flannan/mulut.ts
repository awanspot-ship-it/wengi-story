import { staticFile } from "remotion";

// Bukaan rahang 0..1 per frame, dari keras-pelan rekaman (bukan lip sync per huruf).
export const bacaMulut = async (berkas: string, fps: number): Promise<number[]> => {
  const data = await (await fetch(staticFile(berkas))).arrayBuffer();
  const audio = await new OfflineAudioContext(1, 1, 48000).decodeAudioData(data);
  const s = audio.getChannelData(0);
  const n = Math.round(audio.sampleRate / fps);
  const keras: number[] = [];
  for (let i = 0; i < s.length; i += n) {
    let j = 0;
    const m = Math.min(n, s.length - i);
    for (let k = 0; k < m; k++) j += s[i + k] * s[i + k];
    keras.push(Math.sqrt(j / m));
  }
  // patokan = bagian yang keras di baris itu sendiri, jadi suara pelan tetap membuka mulut
  const acuan = [...keras].sort((a, b) => a - b)[Math.floor(keras.length * 0.9)] || 1;
  const buka = keras.map((v) => Math.max(0, Math.min(1, (v / acuan - 0.12) / 0.75)));
  // membuka cepat, menutup sedikit lebih lambat supaya tidak bergetar
  let lalu = 0;
  return buka.map((v) => (lalu = Math.round((lalu + (v - lalu) * (v > lalu ? 0.75 : 0.5)) * 100) / 100));
};
