// Kerumunan warga dari rig tokoh (SVG), lapisan jauh tanpa suara.
import { Orang, Pose, Spek, WARGA1, WARGA2 } from "../tokoh";
import { TERANG } from "./cahaya";
import { Lapis, skala, Waktu } from "./dasar";

const WARGA: Spek[] = [
  WARGA1,
  WARGA2,
  { ...WARGA1, tinggi: 1.03, badan: 0.94, atasan: "#4d5a46", bawahan: "#3a2c26", kulit: "#855436" },
  { ...WARGA2, tinggi: 0.89, atasan: "#7a4a52", bawahan: "#3f4a5a", motif: "#b0a080", kulit: "#96603f" },
  { ...WARGA1, tinggi: 0.95, badan: 1.18, atasan: "#6d6a62", bawahan: "#2f3a2e", kulit: "#a06a48" },
  { ...WARGA2, tinggi: 0.95, atasan: "#8a7340", bawahan: "#54342c", motif: "#d0b070" },
  { ...WARGA1, tinggi: 0.91, badan: 0.9, bungkuk: 12, rambut: "#77716b", atasan: "#5a4a5e", bawahan: "#2d3440" },
];

const POSE: Pose[] = [
  {},
  { tangan: [46, -78], tunjuk: true },
  { tangan: [16, -118], condong: 7 },
  { kepala: 8, condong: 4 },
  { tangan: [26, -62], tangan2: [18, -56] },
  {},
  { condong: 10, tangan: [30, -40] },
];

/** x = tengah, y = garis kaki, l = lebar kelompok di dunia */
export const kerumunan = (waktu: Waktu, x: number, y: number, l: number, balik = false, jalan = false): Lapis => ({
  dasar: y,
  jauh: true,
  gambar: ({ t, lok = "L1" }) => {
    const s = skala(lok, y); // sama dengan tokoh utama di kedalaman yang sama
    const n = Math.max(3, Math.round(l / (150 * s)));
    const terang = TERANG[waktu];
    const orang = Array.from({ length: n }, (_, i) => {
      const belakang = i % 2 === 1;
      const acak = Math.sin(i * 91.7 + l) * 0.5 + 0.5;
      const px = x - l / 2 + ((i + 0.5) * l) / n + (acak - 0.5) * 22;
      const kaki = y - (belakang ? 26 * s : 0) + (acak - 0.5) * 6;
      const kali = skala(lok, kaki);
      const menghadap = (px < x ? 1 : -1) * (acak > 0.82 ? -1 : 1) * (balik ? -1 : 1);
      const dasarPose = POSE[(i * 3 + 1) % POSE.length];
      return {
        belakang,
        el: (
          <Orang
            key={i}
            spek={WARGA[(i * 5 + 2) % WARGA.length]}
            pose={jalan ? { langkah: (t * 84) / (30 * kali) + i * 1.3 } : dasarPose}
            mimik={{ alis: acak > 0.5 ? -0.5 : 0, lirik: acak - 0.5 }}
            x={px}
            y={kaki}
            s={kali}
            arah={jalan ? 1 : (menghadap as 1 | -1)}
            t={t + i * 0.7}
            rim={terang.rim}
            rimTebal={2.4}
            redup={Math.min(0.9, terang.redup + (belakang ? 0.4 : 0.3))}
            isiTokoh={terang.nada}
          />
        ),
      };
    });
    return (
      <g>
        <ellipse cx={x} cy={y + 2} rx={l * 0.52} ry={l * 0.025} fill="#000" opacity={0.45} />
        {orang.filter((o) => o.belakang).map((o) => o.el)}
        {orang.filter((o) => !o.belakang).map((o) => o.el)}
      </g>
    );
  },
});
