export interface ReviewGamesResponse {
  success: boolean;
  message: string;
  data: ReviewGamesPagination;
}

export interface ReviewGamesPagination {
  data: ReviewGameItem[];
  total: number;
  from: number;
  to: number;
  current_page: number;
  last_page: number;
  per_page: number;
}

export interface ReviewGameItem {
  total_reviews: number;
  total_listings: number;
  average_rating: number;
  game: Game;
}

export interface Game {
  name: string;
  slug: string;
  thumbnail_url: string;
}
