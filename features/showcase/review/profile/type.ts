export interface SellerProfileResponse {
  success: boolean;
  message: string;
  data: SellerProfile;
}

export interface SellerProfile {
  uuid: string;
  username: string;
  last_active: string;
  status: string;
  status_reason: string;
  avatar_url: string;
  created_at: string;

  seller_ranking: SellerRanking;
  seller: Seller;
}

export interface SellerRanking {
  id: number;
  name: string;
  slug: string;
}

export interface Seller {
  uuid: string;
  about: string;
  status: string;
  created_at: string;
  review_stats: ReviewStats;
}

export interface ReviewStats {
  total_reviews: number;
  avg_rating: number;
}
