import { Spek, DIRMAN, HAJI, HARTONO, JOYO, KARTI, RANI, SURYO, WARGA1, WARGA2, YEM } from "../tokoh";
import { Aktor, Jalur } from "./dasar";

type Opsi = Partial<Omit<Aktor, "siapa" | "x" | "y">>;
const buat = (siapa: Spek) => (x: Jalur<number>, y: Jalur<number>, o: Opsi = {}): Aktor => ({ siapa, x, y, ...o });
export const karti = buat(KARTI);
export const rani = buat(RANI);
export const suryo = buat(SURYO);
export const haji = buat(HAJI);
export const dirman = buat(DIRMAN);
export const yem = buat(YEM);
export const hartono = buat(HARTONO);
export const joyo = buat(JOYO);
export const w1 = buat(WARGA1);
export const w2 = buat(WARGA2);
