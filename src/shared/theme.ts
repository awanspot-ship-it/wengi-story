import { loadAnton } from "./fontLokal";
import { loadPoppins } from "./fontLokal";

export const ANTON = loadAnton("normal", { subsets: ["latin"] }).fontFamily;
export const POPPINS = loadPoppins("normal", {
  weights: ["600"],
  subsets: ["latin"],
}).fontFamily;

export const W = 1080;
export const H = 1920;
export const FPS = 30;
// detik pembuka sebelum suara mulai
export const PRE = 1;
export const CAP_W = 920;

// Durasi video = durasi suara + 1 detik pembuka + 1,5 detik penutup, dibulatkan ke atas.
export const episodeSeconds = (voSeconds: number): number => Math.ceil(voSeconds + 2.5);
export const episodeFrames = (voSeconds: number): number => episodeSeconds(voSeconds) * FPS;
