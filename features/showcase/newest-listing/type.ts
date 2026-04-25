export interface NewestListingResponse {
  success: boolean;
  message: string;
  data: Listing[];
}

export interface Listing {
  slug: string;
  title: string;
  description: string;
  delivery_method: string;
  price: number;
  min_order: number;
  thumbnail: string;
  available_stock: number;
  created_at: string;

  game: Game;
  game_type: GameType;
  game_options: GameOption[];
  user: User;
  game_config: GameConfig;
}

export interface Game {
  thumbnail_url: string;
  name: string;
  slug: string;
}

export interface GameType {
  id: number;
  name: string;
  slug: string;
  parent_id: number | null;
  parent?: {
    id: number;
    name: string;
    slug: string;
    parent_id: number | null;
  };
}

export interface GameOption {
  id: number;
  name: string;
  parent_id: number | null;
  parent: {
    id: number;
    name: string;
    parent_id: number | null;
  };
}

export interface User {
  username: string;
  avatar_url: string;
  avg_rating: number;
  total_reviews: number;
  last_active: string;
}

export interface GameConfig {
  default_title: string | null;
  price_unit: string;
  stock_unit: string | null;
  show_displays: string;
  delivery_methods: string;
}
