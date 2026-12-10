// Waktu kunci film "Jangan Pergi, Kang" (detik, linimasa FILM). VO 1,15x disisipi hening G detik setelah detik GAP_ASAL (waktu asli VO).
export const GAP_ASAL = 192.0; // setelah "Memejamkan mata."
export const GAP = 4.8; // hening 4,8 dtk (hanya hujan dan detak jam) sebelum "Dan tiba-tiba..."
export const AKHIR_VO_ASLI = 516.0;
export const fm = (asal: number) => (asal >= GAP_ASAL ? asal + GAP : asal); // waktu VO asli -> waktu film
export const AKHIR_ISI = 523.4;
export const DETIK_KARTU = 6;

export const T_BRAAK = 198.95; // pintu dibanting (jumpscare 2)
export const T_KILAT = 102.8 + 0; // kilat membuka sarung (jumpscare 1; VO asli 102.78)
export const T_CERMIN = 275.7; // sosok di cermin (jumpscare 3), VO asli ~270.9
export const T_KOREK_MUKA = 334.7; // wajah memohon di cahaya korek (jumpscare 4)
export const T_PADAM_API = 350.3; // api korek padam
export const T_HANTAM = 422.4; // kain wajah tersobek (jumpscare 5)
export const T_HUJAN_BERHENTI = 409.2;

// kalimat pemicu (dibisukan dari VO dan subtitle), waktu VO asli
export const BISU_ASLI: [number, number][] = [
  [270.5, 272.7], // "Dan di belakangnya di cermin lemari itu..."
  [327.7, 329.85], // "Ia mengangkatnya perlahan ke arah sudut kamar."
  [408.2, 418.15], // "Sosok itu melangkah ... Sampai kain di wajahnya tersobek."
];
export const BISU = BISU_ASLI.map(([a, b]) => [fm(a), fm(b)] as [number, number]);

// batas adegan (waktu film)
export const BATAS: number[] = [
  0, 16.5, 40.6, 52.6, 66.0, 91.0, 124.4, 158.5, 187.5, 198.95, 223.4, 236.4, 277.0, 294.2, 318.0, 332.5, 356.8, 366.6, 409.2, 422.4, 431.9, 468.0, 490.4, 505.0, AKHIR_ISI,
];
