import React from "react";
import { AbsoluteFill, Img, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { MerekWengi } from "../../logo-wengi-story";
import { BARIS, Jadwal, ke, Nomor, Waktu, WARNA } from "./dasar";
import { WAKTU_KATA } from "./kata";

export const LEBAR = 2546; // dunia 21:9
export const TINGGI = 1080;

export type Bidik = { t: number; cx: number; cy: number; z: number; dorong?: number; gx?: number; gy?: number };

export const kamera = (t: number, daftar: Bidik[]) => {
  const k = [...daftar].reverse().find((b) => t >= b.t) ?? daftar[0];
  const dt = t - k.t;
  const z = Math.max(1, k.z * (1 + dt * (k.dorong ?? 0.014)));
  const cx = Math.max(960 / z, Math.min(LEBAR - 960 / z, k.cx + (k.gx ?? 0) * dt));
  const cy = Math.max(540 / z, Math.min(TINGGI - 540 / z, k.cy + (k.gy ?? 0) * dt));
  return { cx, cy, z };
};

export const Kabut: React.FC<{ t: number; y: number; warna: string; a?: number; v?: number }> = ({ t, y, warna, a = 0.3, v = 16 }) => {
  const id = `kabut-${warna.slice(1)}`;
  return (
    <g opacity={a}>
      <radialGradient id={id}><stop offset="0%" stopColor={warna} stopOpacity={0.55} /><stop offset="100%" stopColor={warna} stopOpacity={0} /></radialGradient>
      {Array.from({ length: 9 }, (_, i) => (
        <ellipse key={i} cx={((i * 340 + t * v) % 3060) - 240} cy={y + Math.sin(i * 2.3) * 26} rx={260} ry={34} fill={`url(#${id})`} />
      ))}
    </g>
  );
};

export const Cahaya: React.FC<{ x: number; y: number; r: number; a?: number; t: number; warna?: string }> = ({ x, y, r, a = 1, t, warna = "#ffbf5a" }) => {
  const id = `cahaya-${warna.slice(1)}`;
  return (
    <g>
      <radialGradient id={id}><stop offset="0%" stopColor={warna} stopOpacity={0.55} /><stop offset="100%" stopColor={warna} stopOpacity={0} /></radialGradient>
      <ellipse cx={x} cy={y} rx={r} ry={r * 0.85} fill={`url(#${id})`} opacity={Math.max(0, a * (0.85 + 0.1 * Math.sin(t * 11) + 0.05 * Math.sin(t * 23)))} />
    </g>
  );
};

export const bicara = (t: number, j: Jadwal, ...nomor: Nomor[]) =>
  nomor.some((n) => {
    const w = j.baris[n];
    if (!w || t < w[0] || t > w[1]) return false;
    const kata = WAKTU_KATA[n];
    return kata ? kata.some(([, a, z]) => t - w[0] >= a - 0.03 && t - w[0] <= z + 0.06) : t < w[1] - 0.35;
  }) ? Math.abs(Math.sin(t * 13) * Math.sin(t * 5.3)) : 0;

const WARNA_TEKS = { narator: "#f3e9d2", tokoh: "#ffc766", gaib: "#a9dcf5" };
const pecah = (s: string) => {
  if (s.length <= 62) return [s];
  const kata = s.split(" ");
  let a = "";
  while (kata.length && (a + " " + kata[0]).trim().length <= Math.ceil(s.length / 2) + 4) a = (a + " " + kata.shift()).trim();
  return [a, kata.join(" ")];
};

export const Teks: React.FC<{ t: number; jadwal: Jadwal }> = ({ t, jadwal }) => {
  // yang paling baru mulai menang, supaya teks dialog yang menimpa langsung muncul
  const aktif = Object.entries(jadwal.baris).filter(([, [a, b]]) => t >= a && t <= b + 0.3).sort((x, y) => x[1][0] - y[1][0]).pop();
  if (!aktif) return null;
  const [siapa, teks] = BARIS[aktif[0]];
  const baris = pecah(teks);
  // baris 90 tanpa suara (keputusan user): kartu penutup di tengah layar
  if (aktif[0] === "90") return <text x={960} y={560} fontSize={58} textAnchor="middle" fill={WARNA_TEKS.narator} fontFamily="sans-serif">{teks}</text>;
  return (
    <g fontSize={44} textAnchor="middle" fill={WARNA_TEKS[siapa]} fontFamily="sans-serif" stroke="#000" strokeWidth={7} paintOrder="stroke">
      {baris.map((s, i) => (
        <text key={i} x={960} y={1018 - (baris.length - 1 - i) * 54}>{s}</text>
      ))}
    </g>
  );
};

// Mode short vertikal (Short.tsx): kamera diganti, layar 1080x1920, tanpa teks/merek film. null = film biasa.
export type KameraTegak = (t: number) => { cx: number; cy: number; z: number };
export const Tegak = React.createContext<KameraTegak | null>(null);

// Satu adegan: latar + dunia (koordinat 2546x1080) lewat kamera + lapisan layar + subtitle.
export const Panggung: React.FC<{
  latar: string; waktu: Waktu; t: number; bidik: Bidik[]; jadwal: Jadwal; terang?: number; saring?: string;
  gelap?: number; kam?: { cx: number; cy: number; z: number }; masuk?: number; keluar?: number; children?: React.ReactNode; atas?: React.ReactNode;
}> = ({ latar, waktu, t, bidik, jadwal, terang = 1.18, saring = "", gelap = 0, kam, masuk = 0.5, keluar = 0.35, children, atas }) => {
  const { durationInFrames, fps } = useVideoConfig();
  const frame = useCurrentFrame();
  const tegak = React.useContext(Tegak);
  const { cx, cy, z } = tegak ? tegak(t) : kam ?? kamera(t, bidik);
  const [W, H] = tegak ? [1080, 1920] : [1920, 1080];
  const sisa = (durationInFrames - frame) / fps;
  const hitam = Math.max(masuk > 0 ? 1 - ke(t, 0, masuk) : 0, keluar > 0 ? 1 - ke(sisa, 0, keluar) : 0);
  return (
    <AbsoluteFill style={{ background: "#010206" }}>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
        <g transform={`translate(${W / 2} ${H / 2}) scale(${z}) translate(${-cx} ${-cy})`}>
          <foreignObject x={0} y={0} width={LEBAR} height={TINGGI}>
            <Img src={staticFile(`wengi/panggilan-ketiga/latar/${latar}.jpg`)} style={{ width: LEBAR, height: TINGGI, objectFit: "cover", filter: `brightness(${terang}) ${saring}` }} />
          </foreignObject>
          {gelap > 0 ? <rect width={LEBAR} height={TINGGI} fill="#01020a" opacity={gelap} /> : null}
          {children}
          <Kabut t={t} y={1010} warna={WARNA[waktu].kabut} a={0.3} v={26} />
        </g>
        <radialGradient id="vinyet"><stop offset="55%" stopColor="#000" stopOpacity={0} /><stop offset="100%" stopColor="#000" stopOpacity={0.7} /></radialGradient>
        <rect width={W} height={H} fill="url(#vinyet)" />
        {tegak && atas ? <g transform="translate(-1166.7 0) scale(1.7778)">{atas}</g> : atas}
        {hitam > 0 && !tegak ? <rect width={W} height={H} fill="#000" opacity={hitam} /> : null}
        {tegak ? null : (
          <>
            <foreignObject x={1520} y={30} width={370} height={110}>
              <div style={{ display: "flex", justifyContent: "flex-end", opacity: 0.75 }}><MerekWengi tinggi={58} /></div>
            </foreignObject>
            <Teks t={t} jadwal={jadwal} />
          </>
        )}
      </svg>
    </AbsoluteFill>
  );
};

export const useDetik = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return frame / fps;
};
