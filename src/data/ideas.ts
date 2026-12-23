/** Ide di panggung beranda. Teksnya prompt asli; klipnya hasil prompt itu di RekaMotion Studio. */
export interface Idea {
  clip: string;
  prompt: string;
  short: string;
  style: string;
  shape: 'tegak' | 'lebar';
  /** Warna latar panggung selama video ini diputar. */
  field: string;
}

export const ideas: Idea[] = [
  {
    clip: 'satpam',
    prompt: 'Kenapa satpam kompleks selalu telat 10 menit? Twist di akhir, 30 detik',
    short: 'Satpam telat',
    style: 'Twist Story',
    shape: 'tegak',
    field: '#8f6fd6',
  },
  {
    clip: 'kopi',
    prompt: 'Promo 15 detik untuk kopi susu gula aren "Kopi Senja", harga Rp18.000',
    short: 'Promo kopi',
    style: 'Product Promo',
    shape: 'lebar',
    field: '#dba276',
  },
  {
    clip: 'airlaut',
    prompt: 'Kalau kamu minum air laut, 30 detik',
    short: 'Minum air laut',
    style: 'Twist Story',
    shape: 'tegak',
    field: '#2f9fc4',
  },
  {
    clip: 'kucing',
    prompt: 'Shorts 15 detik fakta unik tentang kucing',
    short: 'Fakta kucing',
    style: 'Social Reels',
    shape: 'tegak',
    field: '#f4c22f',
  },
];
