import React from "react";
import { POPPINS } from "../../../shared/theme";

// Subtitle Hitungan Kelima: narator krem miring tanpa nama; tokoh amber dengan nama kecil abu-abu di atas baris pertama tiap giliran bicara
export const Teks: React.FC<{ teks: string; siapa: string; o: number; nama?: string | null }> = ({ teks, siapa, o, nama }) => {
  const narator = siapa === "NARATOR";
  const gaib = siapa.startsWith("SUARA");
  const warna = narator ? "#f2ece0" : gaib ? "#a9dcf5" : "#ffc266";
  return (
    <>
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 300, background: "linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0.78) 100%)" }} />
      <div style={{ position: "absolute", left: 220, right: 220, bottom: 60, textAlign: "center", opacity: o, fontFamily: POPPINS }}>
        {nama ? <div style={{ fontWeight: 500, fontSize: 24, letterSpacing: 3, color: "#a4a8b3", textShadow: "0 2px 8px rgba(0,0,0,0.95)", marginBottom: 4 }}>{nama}</div> : null}
        <div style={{ fontWeight: 600, fontStyle: narator ? "italic" : "normal", fontSize: 46, lineHeight: 1.35, color: warna, textShadow: gaib ? "0 0 18px rgba(111,184,224,0.55), 0 3px 12px rgba(0,0,0,0.95)" : "0 3px 12px rgba(0,0,0,0.95)" }}>{teks}</div>
      </div>
    </>
  );
};
