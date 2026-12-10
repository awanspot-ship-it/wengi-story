import React from "react";
import { POPPINS } from "../../../../shared/theme";

// Subtitle Flannan, dibedakan warna saja (tanpa nama): narator krem, tokoh amber, suara dari sosok biru pucat
export const Teks: React.FC<{ teks: string; siapa: string; o: number }> = ({ teks, siapa, o }) => {
  const narator = siapa === "NARATOR";
  const gaib = siapa.startsWith("SUARA");
  const warna = narator ? "#f2ece0" : gaib ? "#a9dcf5" : "#ffc266";
  return (
    <>
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 300, background: "linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0.78) 100%)" }} />
      <div style={{ position: "absolute", left: 220, right: 220, bottom: 60, textAlign: "center", opacity: o, fontFamily: POPPINS }}>
        <div style={{ fontWeight: 600, fontSize: 46, lineHeight: 1.35, color: warna, textShadow: gaib ? "0 0 18px rgba(111,184,224,0.55), 0 3px 12px rgba(0,0,0,0.95)" : "0 3px 12px rgba(0,0,0,0.95)" }}>{teks}</div>
      </div>
    </>
  );
};
