import React from "react";
import { AbsoluteFill, Composition, Easing, Img, interpolate, random, staticFile, useCurrentFrame } from "remotion";

// Uji terbang drone: 2.5D dari panorama L1 (tanpa video). Lapisan dibuat oleh out/flannan/drone/pisah.py.
// Maju + naik: cakrawala bergeser ke atas, langit hampir diam, laut meluncur, pulau membesar, kabut lewat.
const DUR = 240;
const FOTO_W = 5091 / 2; // ukuran L1 di layar 1080p (zoom 1)
const GESER = -125; // potongan 16:9 awal
const CAKRAWALA = 587;
const DASAR = { x: 695, y: 765 }; // garis air tengah pulau pada frame awal

const lapis: React.CSSProperties = { position: "absolute", left: GESER, top: 0, width: FOTO_W, height: 1080 };

const Kilau: React.FC<{ maju: number; tinggi: number; hz: number; samping: number }> = ({ maju, tinggi, hz, samping }) => (
  <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
    {Array.from({ length: 170 }, (_, i) => {
      // titik pada bidang laut; z berkurang saat drone maju
      const z0 = random(`z${i}`) * 9;
      const z = ((((z0 - maju) % 9) + 9) % 9) + 0.45;
      const x = (random(`x${i}`) - 0.5) * 18 - samping;
      const sx = 960 + (x * 620) / z;
      const sy = hz + (230 * tinggi) / z;
      if (sy > 1100 || sx < -80 || sx > 2000) return null;
      const dekatBulan = Math.max(0, 1 - Math.abs(sx - 1460) / 420);
      const a = Math.min(1, (9.45 - z) / 2) * Math.min(1, (z - 0.45) / 0.8) * (0.07 + 0.2 * dekatBulan);
      return <ellipse key={i} cx={sx} cy={sy} rx={Math.min(60, 46 / z)} ry={Math.min(5, 3.2 / z)} fill="#b9c8e6" opacity={a} />;
    })}
  </svg>
);

const Kabut: React.FC<{ p: number; x: number; y: number; mulai: number; akhir: number; kuat: number }> = ({ p, x, y, mulai, akhir, kuat }) => {
  const q = interpolate(p, [mulai, akhir], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  if (q <= 0 || q >= 1) return null;
  const s = 0.5 + q * q * 3;
  const cx = 960 + (x - 960) * s;
  const cy = 600 + (y - 600) * s;
  return (
    <div
      style={{
        position: "absolute",
        left: cx - 450 * s,
        top: cy - 130 * s,
        width: 900 * s,
        height: 260 * s,
        background: "radial-gradient(closest-side, rgba(128,146,184,0.9), rgba(128,146,184,0.35) 55%, rgba(128,146,184,0))",
        opacity: Math.sin(q * Math.PI) * kuat,
      }}
    />
  );
};

// karang di depan pulau: dihitung dari posisi di bidang laut, jadi yang dekat melintas paling cepat
const BENTUK = "M-104,6 L-88,-10 L-70,-14 L-63,-31 L-48,-34 L-44,-58 L-31,-63 L-27,-82 L-17,-79 L-9,-97 L-1,-88 L6,-71 L17,-74 L23,-52 L37,-47 L41,-33 L58,-36 L66,-18 L84,-13 L108,6 Z";
const Karang: React.FC<{ p: number; hz: number; x: number; z: number; tinggi: number; balik?: boolean }> = ({ p, hz, x, z, tinggi, balik }) => {
  const zz = z - 1.9 * p;
  if (zz < 0.25) return null;
  const sx = 960 + ((x - 1.2 * p) * 600) / zz;
  const sy = hz + (1.49 * (1 + 0.4 * p) * 600) / zz;
  const s = (tinggi * 600) / zz / 100;
  if (sx + 100 * s < -50 || sx - 100 * s > 1970 || sy - 100 * s > 1130) return null;
  return (
    <svg width={1920} height={1080} style={{ position: "absolute", inset: 0, overflow: "visible", filter: zz < 1.3 ? `blur(${(1.3 - zz) * 5}px)` : undefined }}>
      <g transform={`translate(${sx} ${sy}) scale(${balik ? -s : s} ${s})`}>
        <defs>
          <radialGradient id="busa">
            <stop offset="0%" stopColor="#5b6c99" stopOpacity={0.55} />
            <stop offset="100%" stopColor="#5b6c99" stopOpacity={0} />
          </radialGradient>
        </defs>
        <path d={BENTUK} fill="#0c0f1c" />
        <path d="M-9,-97 L-1,-88 L6,-71 L17,-74 L23,-52 L37,-47 L41,-33 L58,-36 L66,-18 L84,-13 L108,6 L70,4 L48,-16 L30,-20 L22,-40 L6,-46 L2,-70 Z" fill="#181f36" />
        <path d="M-44,-58 L-31,-63 L-33,-34 L-46,-20 L-50,6 L-62,6 L-58,-22 L-48,-34 Z" fill="#121729" />
        <ellipse cx={0} cy={5} rx={150} ry={19} fill="url(#busa)" />
      </g>
    </svg>
  );
};

// Dipakai untuk shot pembuka (1.2); dur = panjang shot dalam frame.
export const TerbangDrone: React.FC<{ dur?: number }> = ({ dur = DUR }) => {
  const f = useCurrentFrame();
  // berangkat dan berhenti halus, tengahnya melaju rata
  const p = interpolate(f, [0, dur - 1], [0, 1], { easing: Easing.bezier(0.4, 0.1, 0.55, 0.95) });
  const hz = interpolate(p, [0, 1], [CAKRAWALA, 480]);
  const dz = hz - CAKRAWALA;
  const skala = 1 / (1 - 0.34 * p); // makin dekat makin cepat membesar
  const ix = interpolate(p, [0, 1], [1010, 800]);
  const iy = interpolate(p, [0, 1], [DASAR.y, 905]);
  // goyang kecil khas drone
  const gx = Math.sin(f / 37) * 4 + Math.sin(f / 13) * 1.2;
  const gy = Math.sin(f / 29) * 3;
  const miring = Math.sin(f / 61) * 0.25 - Math.sin(p * Math.PI) * 0.7;

  return (
    <AbsoluteFill style={{ backgroundColor: "#12172e", overflow: "hidden" }}>
      <AbsoluteFill style={{ transform: `translate(${gx}px, ${gy}px) rotate(${miring}deg) scale(1.04)` }}>
        {/* langit: paling jauh, hanya ikut cakrawala */}
        <div style={{ position: "absolute", inset: 0, transform: `translateY(${dz}px)` }}>
          <Img src={staticFile("wengi/flannan/latar/L1_bersih.jpg")} style={{ ...lapis, transformOrigin: `${1840 - GESER}px ${CAKRAWALA}px`, transform: `scale(${1 + 0.05 * p})`, clipPath: `inset(0 0 ${1080 - CAKRAWALA - 1}px 0)` }} />
        </div>
        {/* laut: ditarik dari cakrawala, bagian dekat bergerak paling cepat */}
        <div style={{ position: "absolute", inset: 0, transform: `translateY(${dz}px)` }}>
          <Img src={staticFile("wengi/flannan/latar/L1_bersih.jpg")} style={{ ...lapis, transformOrigin: `${960 - GESER}px ${CAKRAWALA}px`, transform: `scale(${1 + 0.18 * p}, ${(1080 - hz + 40) / (1080 - CAKRAWALA)})`, clipPath: `inset(${CAKRAWALA}px 0 0 0)` }} />
        </div>
        <Kilau maju={p * 3.2} tinggi={1 + 0.7 * p} hz={hz} samping={p * 1.6} />
        {/* pulau */}
        <div style={{ position: "absolute", left: ix - DASAR.x, top: iy - DASAR.y, width: 1920, height: 1080, transformOrigin: `${DASAR.x}px ${DASAR.y}px`, transform: `scale(${skala}, ${skala * (1 + 0.06 * p)})` }}>
          <Img src={staticFile("wengi/flannan/latar/L1_pulau.png")} style={lapis} />
        </div>
        {/* kabut di kaki pulau */}
        <div style={{ position: "absolute", left: ix - 820 * skala, top: iy - 90 * skala, width: 1640 * skala, height: 170 * skala, background: "radial-gradient(closest-side, rgba(90,108,148,0.5), rgba(90,108,148,0))" }} />
        <Karang p={p} hz={hz} x={2.7} z={3.4} tinggi={0.8} balik />
        <Karang p={p} hz={hz} x={-1.55} z={2.4} tinggi={0.8} />
        {/* gumpalan kabut yang diterobos drone */}
        <Kabut p={p} x={430} y={860} mulai={-0.25} akhir={0.5} kuat={0.5} />
        <Kabut p={p} x={1500} y={900} mulai={0.1} akhir={0.78} kuat={0.42} />
        <Kabut p={p} x={720} y={980} mulai={0.42} akhir={1.15} kuat={0.5} />
      </AbsoluteFill>
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 58%, rgba(3,4,10,0.6) 100%)" }} />
      <AbsoluteFill style={{ backgroundColor: "#000", opacity: interpolate(f, [0, 30], [1, 0], { extrapolateRight: "clamp" }) }} />
    </AbsoluteFill>
  );
};

export const FlannanDroneComposition: React.FC = () => (
  <Composition id="Wengi-Flannan-Drone" component={TerbangDrone} defaultProps={{}} durationInFrames={DUR} fps={30} width={1920} height={1080} />
);
