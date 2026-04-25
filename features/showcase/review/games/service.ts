import { reviewGamesMock } from "./mock";
import { ReviewGamesResponse } from "./type";

export async function getReviewGames(): Promise<ReviewGamesResponse> {
  await new Promise((res) => setTimeout(res, 800));
  return reviewGamesMock;
}
