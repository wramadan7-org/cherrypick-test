export interface UserBadgesResponse {
  success: boolean;
  message: string;
  data: UserBadges;
}

export interface UserBadges {
  verification_badge: BadgeGroup;
  spending_badge: BadgeGroup;
  topup_badge: BadgeGroup;
  seller_badge: BadgeGroup;
  buyer_badge: BadgeGroup;
  review_badge: BadgeGroup;
  review_out_badge: BadgeGroup;
}

export interface BadgeGroup {
  badges: Badge[];
  current_level: number;
  percentage: number;
}

export interface Badge {
  level: number;
  description: string;
}
