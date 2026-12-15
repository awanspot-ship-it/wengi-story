import React from "react";
// Tiruan kecil API Remotion, HANYA untuk pratinjau tanpa Studio (scripts/pratinjau). Tanpa suara: Audio diabaikan,
// Sequence tidak menggeser waktu, calculateMetadata tidak jalan. Tambahkan API di sini bila komponen butuh.
declare const window: any;
export const useCurrentFrame = () => window.__FRAME as number;
export const useVideoConfig = () => ({ fps: 30, width: 1920, height: 1080, durationInFrames: 1 });
export const staticFile = (p: string) => "/public/" + p.replace(/^\//, "");
export const AbsoluteFill: React.FC<{ style?: React.CSSProperties; children?: React.ReactNode }> = ({ style, children }) => (
  <div style={{ position: "absolute", inset: 0, overflow: "hidden", ...style }}>{children}</div>
);
export const Img: React.FC<any> = (p) => <img {...p} />;
export const Audio: React.FC<any> = () => null;
export const Sequence: React.FC<any> = ({ children }) => <>{children}</>;
export const Composition: React.FC<any> = () => null;
export const getStaticFiles = () => [] as { name: string }[];
export const interpolate = (x: number, i: number[], o: number[], opt?: { extrapolateLeft?: string; extrapolateRight?: string }) => {
  let k = 0;
  while (k < i.length - 2 && x > i[k + 1]) k++;
  let u = (x - i[k]) / (i[k + 1] - i[k]);
  if (opt?.extrapolateLeft === "clamp") u = Math.max(u, 0);
  if (opt?.extrapolateRight === "clamp") u = Math.min(u, 1);
  return o[k] + (o[k + 1] - o[k]) * u;
};
