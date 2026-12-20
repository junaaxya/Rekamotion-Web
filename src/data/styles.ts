export type VideoCategory = 'Cerita' | 'Sosial & Promo' | 'Edukasi & Info';

export interface VideoStyleItem {
  id: string;
  name: string;
  category: VideoCategory;
  aspect: '9:16' | '16:9' | '9:16 & 16:9';
  description: string;
  featured?: boolean;
  badge?: string;
  todoLabel: string;
}

export const videoStyles: VideoStyleItem[] = [
  {
    id: 'twist-story-9-16',
    name: 'Twist Story 9:16',
    category: 'Cerita',
    aspect: '9:16',
    description: 'Cerita misteri sehari-hari dengan tokoh 3D bergaya kartun.',
    featured: true,
    badge: 'Paling matang',
    todoLabel: 'TODO: video contoh Twist Story 9:16 dari owner',
  },
  {
    id: 'what-if-story-3d',
    name: 'What-If Story 3D',
    category: 'Cerita',
    aspect: '9:16 & 16:9',
    description: 'Cerita skenario bagaimana jika dengan visual animasi 3D.',
    todoLabel: 'TODO: preview gaya What-If Story 3D dari owner',
  },
  {
    id: 'stickman-story',
    name: 'Stickman Story',
    category: 'Cerita',
    aspect: '9:16 & 16:9',
    description: 'Cerita animasi karakter stickman yang ringan dan ekspresif.',
    todoLabel: 'TODO: preview gaya Stickman Story dari owner',
  },
  {
    id: 'social-reels-9-16',
    name: 'Social Reels 9:16',
    category: 'Sosial & Promo',
    aspect: '9:16',
    description: 'Video pendek vertikal yang dirancang untuk TikTok, Reels, dan Shorts.',
    todoLabel: 'TODO: preview gaya Social Reels 9:16 dari owner',
  },
  {
    id: 'flat-explainer',
    name: 'Flat Explainer',
    category: 'Edukasi & Info',
    aspect: '9:16 & 16:9',
    description: 'Penjelasan konsep dengan ilustrasi 2D datar yang bersih dan terstruktur.',
    todoLabel: 'TODO: preview gaya Flat Explainer dari owner',
  },
  {
    id: '3d-showcase',
    name: '3D Showcase',
    category: 'Sosial & Promo',
    aspect: '9:16 & 16:9',
    description: 'Presentasi objek atau produk dalam tampilan visual 3D.',
    todoLabel: 'TODO: preview gaya 3D Showcase dari owner',
  },
  {
    id: 'kinetic-typography',
    name: 'Kinetic Typography',
    category: 'Sosial & Promo',
    aspect: '9:16 & 16:9',
    description: 'Tipografi bergerak yang mengikuti ritme narasi dan musik.',
    todoLabel: 'TODO: preview gaya Kinetic Typography dari owner',
  },
  {
    id: 'news-flash',
    name: 'News Flash',
    category: 'Edukasi & Info',
    aspect: '9:16 & 16:9',
    description: 'Penyampaian informasi singkat bergaya laporan berita cepat.',
    todoLabel: 'TODO: preview gaya News Flash dari owner',
  },
  {
    id: 'product-promo',
    name: 'Product Promo',
    category: 'Sosial & Promo',
    aspect: '9:16 & 16:9',
    description: 'Video promosi singkat untuk menonjolkan keunggulan produk UMKM.',
    todoLabel: 'TODO: preview gaya Product Promo dari owner',
  },
  {
    id: 'stats-infographic',
    name: 'Stats Infographic',
    category: 'Edukasi & Info',
    aspect: '9:16 & 16:9',
    description: 'Visualisasi data dan angka agar lebih mudah dipahami penonton.',
    todoLabel: 'TODO: preview gaya Stats Infographic dari owner',
  },
  {
    id: 'tutorial-steps',
    name: 'Tutorial Steps',
    category: 'Edukasi & Info',
    aspect: '9:16 & 16:9',
    description: 'Panduan langkah demi langkah yang runtut dan mudah diikuti.',
    todoLabel: 'TODO: preview gaya Tutorial Steps dari owner',
  },
  {
    id: 'history-timeline',
    name: 'History Timeline',
    category: 'Edukasi & Info',
    aspect: '9:16 & 16:9',
    description: 'Alur kronologis untuk menjelaskan sejarah atau perkembangan topik.',
    todoLabel: 'TODO: preview gaya History Timeline dari owner',
  },
];

export const styleCategories: Array<'Semua' | VideoCategory> = [
  'Semua',
  'Cerita',
  'Sosial & Promo',
  'Edukasi & Info',
];
