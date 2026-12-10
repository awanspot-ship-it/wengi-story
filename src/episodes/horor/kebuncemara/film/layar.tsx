import React from "react";

// Close-up layar HP (ruang layar, di atas latar yang dikaburkan). UI generik netral: putih/abu, tanpa logo,
// tanpa header biru, gelembung abu/putih. Biru pucat HANYA saat pesan/getar arwah (kunci warna).
export const BIRU_ARWAH = "#a9dcf5";
const PUTIH = "#eef0f0";
const ABU = "#c9cccc";
const TINTA = "#2b2d30";
const HURUF = "Poppins, 'Segoe UI', sans-serif";

export type IsiLayar =
  | { jenis: "fb"; teks: string; komentar?: string; hapus?: number }
  | { jenis: "catatan"; nama: string[]; ketik?: { teks: string; u: number }; sorot?: number }
  | { jenis: "chat"; dari: string; pesan: { teks: string; masuk: boolean; t: number; arwah?: boolean; centang?: number }[] }
  | { jenis: "tumpuk"; pesan: { dari: string; teks: string; t: number }[] }
  | { jenis: "panggil"; nama: string; tersambung?: boolean }
  | { jenis: "pin"; dari: string; teks: string[] }
  | { jenis: "jadul"; ke: string; teks: string; u: number }
  | { jenis: "mati" };

// t = detik lokal shot (untuk animasi muncul); kilas = 0..1 kekuatan biru arwah saat ini
export const LayarHP: React.FC<{ isi: IsiLayar; t: number; skala?: number; x?: number; y?: number; miring?: number; kilas?: number }> = ({ isi, t, skala = 1, x = 960, y = 560, miring = -4, kilas = 0 }) => {
  const jadul = isi.jenis === "jadul";
  const W = jadul ? 300 : 430;
  const H = jadul ? 560 : 860;
  const layarH = jadul ? 230 : 800;
  const latar = isi.jenis === "mati" ? "#0c0d0f" : PUTIH;
  return (
    <div style={{ position: "absolute", left: x - (W * skala) / 2, top: y - (H * skala) / 2, width: W, height: H, transform: `scale(${skala}) rotate(${miring}deg)`, transformOrigin: "0 0" }}>
      {/* cahaya layar memantul ke sekitar */}
      {isi.jenis !== "mati" ? (
        <div style={{ position: "absolute", left: -260, top: -260, width: W + 520, height: H + 520, borderRadius: "50%", background: `radial-gradient(closest-side, ${kilas > 0.05 ? BIRU_ARWAH : "#f4f5f2"}55, transparent)`, opacity: 0.55 + kilas * 0.4 }} />
      ) : null}
      {/* badan HP */}
      <div style={{ position: "absolute", inset: 0, background: "#0a0b0d", borderRadius: jadul ? 46 : 54, boxShadow: "0 30px 80px rgba(0,0,0,0.8)" }} />
      <div style={{ position: "absolute", left: jadul ? 30 : 18, top: jadul ? 40 : 30, width: W - (jadul ? 60 : 36), height: layarH, background: latar, borderRadius: jadul ? 8 : 38, overflow: "hidden", fontFamily: HURUF, color: TINTA }}>
        {isi.jenis !== "mati" ? <Isi isi={isi} t={t} /> : null}
        {/* kilas biru pucat arwah */}
        {kilas > 0 ? <div style={{ position: "absolute", inset: 0, background: BIRU_ARWAH, opacity: kilas * 0.85, mixBlendMode: "multiply" }} /> : null}
      </div>
      {jadul ? (
        // papan tombol HP jadul
        <div style={{ position: "absolute", left: 40, top: 300, width: 220, display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12 }}>
          {Array.from({ length: 12 }, (_, i) => (
            <div key={i} style={{ height: 40, borderRadius: 12, background: "#1d1f23" }} />
          ))}
        </div>
      ) : null}
      {/* jempol (siluet) */}
      <svg width={W + 200} height={H + 200} style={{ position: "absolute", left: -100, top: H * 0.45 }}>
        <path d={`M ${W * 0.62 + 100} ${H * 0.55 + 60} C ${W * 0.7 + 100} ${H * 0.35} ${W * 0.95 + 100} ${H * 0.3} ${W + 140} ${H * 0.4} L ${W + 200} ${H + 200} L ${W * 0.4 + 100} ${H + 200} Z`} fill="#07080c" />
      </svg>
    </div>
  );
};

const muncul = (t: number, a: number) => Math.max(0, Math.min(1, (t - a) / 0.35));

const Isi: React.FC<{ isi: IsiLayar; t: number }> = ({ isi, t }) => {
  if (isi.jenis === "fb") {
    const hapus = isi.hapus ?? 99;
    return (
      <div style={{ padding: "54px 26px 0" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 18 }}>
          <div style={{ width: 54, height: 54, borderRadius: "50%", background: ABU }} />
          <div>
            <div style={{ fontWeight: 700, fontSize: 24 }}>Padepokan Watugede</div>
            <div style={{ fontSize: 18, color: "#777" }}>2 jam</div>
          </div>
        </div>
        <div style={{ fontSize: 25, lineHeight: 1.35, fontWeight: 600, marginBottom: 16 }}>{isi.teks}</div>
        {/* foto: tumpukan uang + wajah tersenyum (abu, tanpa warna) */}
        <div style={{ height: 300, borderRadius: 18, background: "#d6d8d6", position: "relative", overflow: "hidden" }}>
          {Array.from({ length: 7 }, (_, i) => (
            <div key={i} style={{ position: "absolute", left: 30 + i * 46, top: 150 - (i % 3) * 20, width: 120, height: 60, background: "#9a9d9b", border: "4px solid #7d807e", transform: `rotate(${(i % 4) * 7 - 10}deg)` }} />
          ))}
          {[60, 190, 300].map((xx, i) => (
            <div key={i} style={{ position: "absolute", left: xx, top: 30, width: 70, height: 70, borderRadius: "50%", background: "#b9bcba" }}>
              <div style={{ position: "absolute", left: 18, top: 40, width: 34, height: 14, borderBottom: "5px solid #6e716f", borderRadius: "0 0 30px 30px" }} />
            </div>
          ))}
        </div>
        {isi.komentar ? (
          <div style={{ marginTop: 20, display: "flex", gap: 12, opacity: t < hapus ? 1 : Math.max(0, 1 - (t - hapus) / 0.4) }}>
            <div style={{ width: 44, height: 44, borderRadius: "50%", background: ABU, flexShrink: 0 }} />
            <div style={{ background: "#e2e4e3", borderRadius: 18, padding: "12px 16px", fontSize: 22 }}>
              <b>Rina</b>
              <br />
              {isi.komentar}
            </div>
          </div>
        ) : null}
        {isi.komentar && t > hapus - 1.4 && t < hapus ? (
          <div style={{ marginTop: 14, alignSelf: "end", background: TINTA, color: PUTIH, borderRadius: 12, padding: "10px 18px", fontSize: 22, width: 150, textAlign: "center" }}>Hapus</div>
        ) : null}
      </div>
    );
  }
  if (isi.jenis === "catatan") {
    return (
      <div style={{ padding: "60px 34px 0" }}>
        <div style={{ fontSize: 30, fontWeight: 700, marginBottom: 22 }}>Pasien</div>
        {isi.nama.map((n, i) => (
          <div key={n} style={{ fontSize: 27, padding: "9px 0", borderBottom: "1px solid #d4d6d5", background: isi.sorot !== undefined && i <= isi.sorot ? "#e3e5e4" : undefined }}>
            {i + 1}. {n}
          </div>
        ))}
        {isi.ketik ? (
          <div style={{ fontSize: 27, padding: "9px 0", fontWeight: 600 }}>
            {isi.nama.length + 1}. {isi.ketik.teks.slice(0, Math.round(isi.ketik.teks.length * Math.min(1, isi.ketik.u)))}
            <span style={{ opacity: Math.floor(t * 2) % 2 ? 1 : 0 }}>|</span>
          </div>
        ) : null}
      </div>
    );
  }
  if (isi.jenis === "chat") {
    return (
      <div style={{ padding: "50px 22px 0" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14, borderBottom: "1px solid #d0d2d1", paddingBottom: 16, marginBottom: 20 }}>
          <div style={{ width: 52, height: 52, borderRadius: "50%", background: ABU }} />
          <div style={{ fontWeight: 700, fontSize: 27 }}>{isi.dari}</div>
        </div>
        {isi.pesan.map((p, i) => (
          <div key={i} style={{ display: "flex", justifyContent: p.masuk ? "flex-start" : "flex-end", marginBottom: 14, opacity: muncul(t, p.t), transform: `translateY(${(1 - muncul(t, p.t)) * 14}px)` }}>
            <div style={{ maxWidth: 300, background: p.masuk ? "#e3e5e4" : "#cfd2d1", borderRadius: 20, padding: "13px 18px", fontSize: 25 }}>
              {p.teks}
              {!p.masuk ? <span style={{ fontSize: 18, color: "#888", marginLeft: 10 }}>{"✓".repeat(p.centang ?? 1)}</span> : null}
            </div>
          </div>
        ))}
      </div>
    );
  }
  if (isi.jenis === "tumpuk") {
    return (
      <div style={{ padding: "60px 18px 0" }}>
        {isi.pesan.map((p, i) => (
          <div key={i} style={{ background: "#e6e8e7", borderRadius: 18, padding: "14px 18px", marginBottom: 12, opacity: muncul(t, p.t), transform: `translateY(${(1 - muncul(t, p.t)) * -16}px)` }}>
            <div style={{ fontWeight: 700, fontSize: 22 }}>{p.dari}</div>
            <div style={{ fontSize: 24 }}>{p.teks}</div>
          </div>
        ))}
      </div>
    );
  }
  if (isi.jenis === "panggil") {
    return (
      <div style={{ textAlign: "center", paddingTop: 170 }}>
        <div style={{ width: 150, height: 150, borderRadius: "50%", background: ABU, margin: "0 auto 30px" }} />
        <div style={{ fontSize: 38, fontWeight: 700 }}>{isi.nama}</div>
        <div style={{ fontSize: 26, color: "#666", marginTop: 12 }}>{isi.tersambung ? "00:0" + Math.min(9, Math.floor(t)) : "Memanggil" + ".".repeat(1 + (Math.floor(t * 2) % 3))}</div>
        <div style={{ width: 96, height: 96, borderRadius: "50%", background: TINTA, margin: "220px auto 0" }} />
      </div>
    );
  }
  if (isi.jenis === "pin") {
    return (
      <div style={{ padding: "50px 22px 0" }}>
        <div style={{ fontWeight: 700, fontSize: 27, borderBottom: "1px solid #d0d2d1", paddingBottom: 16, marginBottom: 20 }}>{isi.dari}</div>
        <div style={{ background: "#e3e5e4", borderRadius: 20, overflow: "hidden", marginBottom: 14 }}>
          <div style={{ height: 210, position: "relative", background: "repeating-linear-gradient(0deg,#d4d6d5 0 2px,transparent 2px 40px),repeating-linear-gradient(90deg,#d4d6d5 0 2px,transparent 2px 40px),#e9ebea" }}>
            <div style={{ position: "absolute", left: 40, top: 120, width: 340, height: 10, background: "#bfc2c1", transform: "rotate(-18deg)" }} />
            <div style={{ position: "absolute", left: 175, top: 60, width: 40, height: 40, borderRadius: "50% 50% 50% 0", background: TINTA, transform: "rotate(-45deg)" }} />
          </div>
          <div style={{ padding: "10px 16px", fontSize: 20, color: "#555" }}>Lokasi dibagikan</div>
        </div>
        {isi.teks.map((x, i) => (
          <div key={i} style={{ background: "#e3e5e4", borderRadius: 20, padding: "13px 18px", fontSize: 24, marginBottom: 12, opacity: muncul(t, 0.5 + i * 1.6) }}>
            {x}
          </div>
        ))}
      </div>
    );
  }
  if (isi.jenis === "jadul") {
    const n = Math.round(isi.teks.length * Math.min(1, isi.u));
    return (
      <div style={{ padding: "16px 18px", fontFamily: "monospace", fontSize: 22, lineHeight: 1.3, background: "#dfe2dc", height: "100%" }}>
        <div style={{ borderBottom: "2px solid #9a9d98", paddingBottom: 6, marginBottom: 8 }}>Ke: {isi.ke}</div>
        {isi.teks.slice(0, n)}
        <span style={{ opacity: Math.floor(isi.u * 20) % 2 ? 1 : 0 }}>_</span>
      </div>
    );
  }
  return null;
};
