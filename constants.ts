import { Beach, ItemCategory } from './types';

export const MOCK_BEACHES: Beach[] = [
  {
    id: '1',
    name: '湘南・由比ヶ浜',
    location: '神奈川県鎌倉市',
    needs: [ItemCategory.BOOKS, ItemCategory.TOYS],
    description: '家族連れが多く、絵本や砂遊びセットが不足しています。',
    imageUrl: 'https://picsum.photos/800/600?random=1',
    distance: '12km'
  },
  {
    id: '2',
    name: '九十九里浜',
    location: '千葉県山武郡',
    needs: [ItemCategory.LEISURE, ItemCategory.FURNITURE],
    description: '広いビーチでくつろぐためのチェアやパラソルを募集中！',
    imageUrl: 'https://picsum.photos/800/600?random=2',
    distance: '45km'
  },
  {
    id: '3',
    name: 'エメラルドビーチ',
    location: '沖縄県国頭郡',
    needs: [ItemCategory.BOOKS, ItemCategory.LEISURE],
    description: '観光客向けに、海辺のライブラリーを充実させたいです。',
    imageUrl: 'https://picsum.photos/800/600?random=3',
    distance: '1200km'
  }
];

export const BADGES = [
  { id: 'first_step', name: 'First Splash', icon: '🌊', description: '初めての寄付' },
  { id: 'book_worm', name: 'Beach Librarian', icon: '📚', description: '本を5冊寄付' },
  { id: 'eco_warrior', name: 'Ocean Guardian', icon: '🛡️', description: '累計10回寄付' },
];