export type VideoCategory = 'Cerita' | 'Sosial & Promo' | 'Edukasi & Info';

export interface VideoStyleItem {
  id: string;
  name: string;
  category: VideoCategory;
  aspect: '9:16' | '16:9' | '9:16 & 16:9';
  description: string;
  featured?: boolean;
  badge?: string;
  /** Klip di public/media/klip, tanpa akhiran. Dibuat di RekaMotion Studio. */
  clip?: string;
  /** Bentuk klipnya. */
  shape?: 'tegak' | 'lebar';
}

export const videoStyles: VideoStyleItem[] = [
  {
    id: 'twist-story-9-16',
    clip: 'gaya-twist',
    shape: 'tegak',
    name: 'Twist Story 9:16',
    category: 'Cerita',
    aspect: '9:16',
    description: 'Cerita misteri sehari-hari dengan tokoh 3D bergaya kartun.',
    featured: true,
    badge: 'Paling matang',
  },
  {
    id: 'what-if-story-3d',
    clip: 'gaya-whatif',
    shape: 'tegak',
    name: 'What-If Story 3D',
    category: 'Cerita',
    aspect: '9:16 & 16:9',
    description: 'Cerita skenario bagaimana jika dengan visual animasi 3D.',
  },
  {
    id: 'stickman-story',
    clip: 'gaya-stickman',
    shape: 'tegak',
    name: 'Stickman Story',
    category: 'Cerita',
    aspect: '9:16 & 16:9',
    description: 'Cerita animasi karakter stickman yang ringan dan ekspresif.',
  },
  {
    id: 'social-reels-9-16',
    clip: 'kucing',
    shape: 'tegak',
    name: 'Social Reels 9:16',
    category: 'Sosial & Promo',
    aspect: '9:16',
    description: 'Video pendek vertikal yang dirancang untuk TikTok, Reels, dan Shorts.',
  },
  {
    id: 'flat-explainer',
    clip: 'gaya-explainer',
    shape: 'lebar',
    name: 'Flat Explainer',
    category: 'Edukasi & Info',
    aspect: '9:16 & 16:9',
    description: 'Penjelasan konsep dengan ilustrasi 2D datar yang bersih dan terstruktur.',
  },
  {
    id: '3d-showcase',
    clip: 'gaya-3d',
    shape: 'lebar',
    name: '3D Showcase',
    category: 'Sosial & Promo',
    aspect: '9:16 & 16:9',
    description: 'Presentasi objek atau produk dalam tampilan visual 3D.',
  },
  {
    id: 'kinetic-typography',
    name: 'Kinetic Typography',
    category: 'Sosial & Promo',
    aspect: '9:16 & 16:9',
    description: 'Tipografi bergerak yang mengikuti ritme narasi dan musik.',
  },
  {
    id: 'news-flash',
    clip: 'gaya-berita',
    shape: 'lebar',
    name: 'News Flash',
    category: 'Edukasi & Info',
    aspect: '9:16 & 16:9',
    description: 'Penyampaian informasi singkat bergaya laporan berita cepat.',
  },
  {
    id: 'product-promo',
    clip: 'kopi',
    shape: 'lebar',
    name: 'Product Promo',
    category: 'Sosial & Promo',
    aspect: '9:16 & 16:9',
    description: 'Video promosi singkat untuk menonjolkan keunggulan produk UMKM.',
  },
  {
    id: 'stats-infographic',
    name: 'Stats Infographic',
    category: 'Edukasi & Info',
    aspect: '9:16 & 16:9',
    description: 'Visualisasi data dan angka agar lebih mudah dipahami penonton.',
  },
  {
    id: 'tutorial-steps',
    name: 'Tutorial Steps',
    category: 'Edukasi & Info',
    aspect: '9:16 & 16:9',
    description: 'Panduan langkah demi langkah yang runtut dan mudah diikuti.',
  },
  {
    id: 'history-timeline',
    clip: 'gaya-sejarah',
    shape: 'lebar',
    name: 'History Timeline',
    category: 'Edukasi & Info',
    aspect: '9:16 & 16:9',
    description: 'Alur kronologis untuk menjelaskan sejarah atau perkembangan topik.',
  },
];

export const styleCategories: Array<'Semua' | VideoCategory> = [
  'Semua',
  'Cerita',
  'Sosial & Promo',
  'Edukasi & Info',
];
