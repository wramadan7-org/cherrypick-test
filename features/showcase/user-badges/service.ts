import { userBadgesMock } from "./mock";
import { UserBadgesResponse } from "./type";

export async function getUserBadges(): Promise<UserBadgesResponse> {
  await new Promise((res) => setTimeout(res, 800));
  return userBadgesMock;
}
