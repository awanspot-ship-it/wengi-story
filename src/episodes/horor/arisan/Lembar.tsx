import React from "react";
import { AbsoluteFill, Composition, useCurrentFrame } from "remotion";
import { Siluet } from "./rig";
import type { Ciri, Pose } from "./rig";
import { C, G, W } from "./gestur";

// Lembar penilaian rig baru (Visual, tahap 2): tokoh, gestur dari shot.md, pose hantu.
const LATAR = "radial-gradient(circle at 50% 35%, #8a3a16 0%, #3a120a 45%, #0c0406 100%)";
const Label: React.FC<{ x: number; y: number; t: string; ukuran?: number }> = ({ x, y, t, ukuran = 20 }) => (
  <text x={x} y={y} textAnchor="middle" fill="#f0dcc0" fontFamily="sans-serif" fontSize={ukuran} fontWeight={600}>{t}</text>
);
const Kursi: React.FC<{ x: number; y: number; s: number; tinggi?: number }> = ({ x, y, s, tinggi = 1 }) => (
  <g fill="#1a0806">
    <rect x={x - 40 * s} y={y - 89 * s * tinggi} width={70 * s} height={7 * s} />
    <rect x={x - 38 * s} y={y - 89 * s * tinggi} width={6 * s} height={89 * s * tinggi} />
    <rect x={x + 22 * s} y={y - 89 * s * tinggi} width={6 * s} height={89 * s * tinggi} />
  </g>
);
const Orang: React.FC<{ c: Ciri; p: Pose; x: number; y: number; s: number; hantu?: boolean; arah?: 1 | -1 }> = ({ c, p, x, y, s, hantu, arah = 1 }) =>
  hantu ? (
    <g>
      <defs>
        <radialGradient id="lb-pendar"><stop offset="0" stopColor="#bfe8d4" stopOpacity={0.28} /><stop offset="1" stopColor="#bfe8d4" stopOpacity={0} /></radialGradient>
      </defs>
      <ellipse cx={x} cy={y - 170 * s} rx={120 * s} ry={220 * s} fill="url(#lb-pendar)" />
      <Siluet ciri={c} pose={p} x={x} y={y} s={s} arah={arah} isi="#e4efe9" rim="#ffffff" rimDari={-1} rimTebal={1.4} rambutJatuh={c.nama === "Wulan" ? 125 : 40} tutupWajah={c.nama === "Wulan"} kilauMata={c.nama === "Wulan" && (p.hadapKepala ?? 1) < 1} />
    </g>
  ) : (
    <Siluet ciri={c} pose={p} x={x} y={y} s={s} arah={arah} rimDari={-1} />
  );

const LembarTokoh: React.FC = () => {
  const daftar = ["sekar", "bagas", "ratmi", "darsih", "endang", "yati", "ibuA", "ibuB", "ibuC", "penagih"];
  return (
    <AbsoluteFill style={{ background: LATAR }}>
      <svg width={1920} height={1080}>
        <Label x={960} y={60} t="Rig siluet ramping Arisan Malam Jumat: pemeran (berdiri, skala sama)" ukuran={30} />
        {daftar.map((k, i) => (
          <g key={k}>
            <Orang c={C[k]} p={G.berdiri} x={130 + i * 185} y={820} s={1.35} />
            <Label x={130 + i * 185} y={880} t={C[k].nama} />
          </g>
        ))}
      </svg>
    </AbsoluteFill>
  );
};

const DUDUK = new Set(["duduk", "dingklik", "tepuk", "menepukDingklik", "kipasMulut", "bacaGulungan", "cengkeramTas", "tuangTeh", "tepiKasur"]);
const SIAPA: Record<string, string> = { kocokGelas: "ratmi", menepukDingklik: "ratmi", kipasMulut: "ratmi", berlututPeluk: "ratmi", bacaGulungan: "darsih", cengkeramTas: "endang", baring: "bagas", serah: "endang", tuangTeh: "ratmi", lari: "ratmi", tunjuk: "yati", pelukDiri: "endang" };
const LembarGestur: React.FC = () => {
  const t = useCurrentFrame() / 30;
  const nama = Object.keys(G) as (keyof typeof G)[];
  return (
    <AbsoluteFill style={{ background: LATAR }}>
      <svg width={1920} height={1080}>
        {nama.map((n, i) => {
          const kol = i % 6, bar = Math.floor(i / 6);
          const x = 160 + kol * 320, y = 190 + bar * 210;
          const g = G[n];
          const p: Pose = typeof g === "function" ? (g as (t: number, f?: number) => Pose)(t, 0) : (n === "naikTangga" ? G.naikTangga(1) : g);
          const pose = n === "naikTangga" ? G.naikTangga(1) : p;
          return (
            <g key={n}>
              {DUDUK.has(n) ? <Kursi x={x - 6} y={y} s={0.5} tinggi={n === "dingklik" ? 0.72 : 1} /> : null}
              {n === "naikTangga" ? <rect x={x + 4} y={y - 20} width={40} height={20} fill="#1a0806" /> : null}
              <Orang c={C[SIAPA[n] ?? "sekar"]} p={pose} x={x} y={y} s={0.5} />
              <Label x={x} y={y + 24} t={n} ukuran={17} />
            </g>
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};

const LembarHantu: React.FC = () => {
  const daftar: [string, Pose, string, boolean?, (1 | -1)?][] = [
    ["dudukMenunduk", W.dudukMenunduk, "kursi ke-13", true], ["berdiriMenunduk", W.berdiriMenunduk, "halaman"], ["dekatPintu", W.dekatPintu, "teras"],
    ["naikA", W.naikA, "naik tangga (a)"], ["naikB", W.naikB, "naik tangga (b)"], ["menengadah", W.menengadah, "menengadah"],
    ["putar1", W.putar1, "kepala berputar 1", true], ["putar2", W.putar2, "kepala berputar 2", true], ["putar3", W.putar3, "kepala berputar 3", true],
    ["berbalik", W.berdiriMenunduk, "berbalik turun", false, -1], ["menghadapRatmi", W.menghadapRatmi, "menghadap Bu Ratmi"],
  ];
  return (
    <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 40%, #2a1a14 0%, #0c0606 60%, #020102 100%)" }}>
      <svg width={1920} height={1080}>
        {daftar.map(([k, p, label, duduk, arah], i) => {
          const kol = i % 6, bar = Math.floor(i / 6);
          const x = 160 + kol * 320, y = 470 + bar * 500;
          return (
            <g key={k}>
              {duduk ? <Kursi x={x - 6} y={y} s={1} /> : null}
              {k.startsWith("naik") ? <rect x={x + 8} y={y - 40} width={80} height={40} fill="#1a0806" /> : null}
              <Orang c={C.wulan} p={p} x={x} y={y} s={1} hantu arah={arah ?? 1} />
              <Label x={x} y={y + 34} t={label} />
            </g>
          );
        })}
        <g>
          <Kursi x={160 + 5 * 320 - 6} y={970} s={1} />
          <Orang c={C.ratmiHantu} p={W.ratmiDuduk} x={160 + 5 * 320} y={970} s={1} hantu />
          <Label x={160 + 5 * 320} y={1004} t="Bu Ratmi (hantu, ekor)" />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

export const LembarRigCompositions: React.FC = () => (
  <>
    <Composition id="Arisan-LembarTokoh" component={LembarTokoh} durationInFrames={60} fps={30} width={1920} height={1080} />
    <Composition id="Arisan-LembarGestur" component={LembarGestur} durationInFrames={90} fps={30} width={1920} height={1080} />
    <Composition id="Arisan-LembarHantu" component={LembarHantu} durationInFrames={60} fps={30} width={1920} height={1080} />
  </>
);
