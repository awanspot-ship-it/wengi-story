import React from "react";
import { AbsoluteFill, Composition, useCurrentFrame } from "remotion";
import { DH, DW, RuangTamu } from "./latar";
import { Dapur, KamarAtas, KamarRatmi } from "./latar2";
import { JalanKompleks, Makam, Warung } from "./latar3";

// Lembar semua latar Mode 2 (Visual): panorama utuh, diperkecil.
const S = 960 / DW;
const Panel: React.FC<{ i: number; judul: string; children: React.ReactNode }> = ({ i, judul, children }) => {
  const x = (i % 2) * 960, y = Math.floor(i / 2) * (DH * S + 30);
  return (
    <g transform={`translate(${x} ${y})`}>
      <svg x={0} y={0} width={960} height={DH * S} viewBox={`0 0 ${DW} ${DH}`}>{children}</svg>
      <text x={14} y={DH * S + 22} fill="#f0dcc0" fontFamily="sans-serif" fontSize={18} fontWeight={600}>{judul}</text>
    </g>
  );
};
const Lembar: React.FC = () => {
  const t = useCurrentFrame() / 30;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <svg width={1920} height={1720}>
        <Panel i={0} judul="L1 jalan kompleks (sore)"><JalanKompleks t={t} w="sore" /></Panel>
        <Panel i={1} judul="L1 jalan kompleks (malam, teras Bu Endang)"><JalanKompleks t={t} w="malam" terasEndang benderaEndangBaru /></Panel>
        <Panel i={2} judul="L2 ruang tamu (siluet)"><RuangTamu t={t} siluet /></Panel>
        <Panel i={3} judul="L3 kamar atas (malam, jam 12.00)"><KamarAtas t={t} jam="12.00" /></Panel>
        <Panel i={4} judul="L4 kamar Bu Ratmi (lemari dan kotak terbuka)"><KamarRatmi t={t} lemariBuka kotakBuka /></Panel>
        <Panel i={5} judul="L5 warung Bu Yati (sore)"><Warung t={t} /></Panel>
        <Panel i={6} judul="L6 makam (pagi)"><Makam t={t} /></Panel>
        <Panel i={7} judul="L7 dapur dan ruang makan (pagi, kalender)"><Dapur t={t} coret={20} /></Panel>
      </svg>
    </AbsoluteFill>
  );
};
export const LembarLatarComposition: React.FC = () => <Composition id="Arisan-LembarLatar" component={Lembar} durationInFrames={30} fps={30} width={1920} height={1720} />;
