/** Ide di panggung beranda. Teksnya prompt asli; klipnya hasil prompt itu di RekaMotion Studio. */
export interface Idea {
  clip: string;
  prompt: string;
  short: string;
  style: string;
  shape: 'tegak' | 'lebar';
  /** Warna latar panggung selama video ini diputar. */
  field: string;
  /** Dekor dan tokoh di belakangnya, dari public/media/dunia. */
  world: { sky: [string, string]; near: string; far?: string; cast: string[] };
}

export const ideas: Idea[] = [
  {
    clip: 'satpam',
    prompt: 'Kenapa satpam kompleks selalu telat 10 menit? Twist di akhir, 30 detik',
    short: 'Satpam telat',
    style: 'Twist Story',
    shape: 'tegak',
    field: '#8f6fd6',
    world: { sky: ['#c3b4f2', '#ffe3d3'], near: 'satpam', far: 'satpam-jauh', cast: ['joko', 'raka'] },
  },
  {
    clip: 'kopi',
    prompt: 'Promo 15 detik untuk kopi susu gula aren "Kopi Senja", harga Rp18.000',
    short: 'Promo kopi',
    style: 'Product Promo',
    shape: 'lebar',
    field: '#dba276',
    world: { sky: ['#ffd9ae', '#fff3e2'], near: 'kopi', far: 'satpam-jauh', cast: ['barista'] },
  },
  {
    clip: 'airlaut',
    prompt: 'Kalau kamu minum air laut, 30 detik',
    short: 'Minum air laut',
    style: 'Twist Story',
    shape: 'tegak',
    field: '#efc98a',
    world: { sky: ['#9fdcf5', '#e9fbf6'], near: 'airlaut', far: 'airlaut-jauh', cast: ['haus'] },
  },
  {
    clip: 'kucing',
    prompt: 'Shorts 15 detik fakta unik tentang kucing',
    short: 'Fakta kucing',
    style: 'Social Reels',
    shape: 'tegak',
    field: '#f4c22f',
    world: { sky: ['#ffd873', '#fff6d3'], near: 'kucing', far: 'kucing-jauh', cast: ['meong', 'raka'] },
  },
];
