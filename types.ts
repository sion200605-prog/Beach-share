export enum ItemCategory {
  BOOKS = '本・雑誌',
  LEISURE = 'レジャー用品',
  TOYS = '砂遊び・おもちゃ',
  FURNITURE = 'ビーチチェア・家具',
  OTHER = 'その他'
}

export enum ItemCondition {
  NEW = '新品・未使用',
  GOOD = '目立った傷なし',
  FAIR = '使用感あり'
}

export interface DonationItem {
  id: string;
  title: string;
  description: string;
  category: ItemCategory;
  condition: ItemCondition;
  imageUrl?: string;
  createdAt: string;
}

export interface Beach {
  id: string;
  name: string;
  location: string;
  needs: ItemCategory[];
  description: string;
  imageUrl: string;
  distance?: string; // Mock distance
}

export interface UserStats {
  donationCount: number;
  totalImpactScore: number;
  badges: string[];
}