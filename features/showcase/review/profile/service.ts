import { sellerProfileMock } from "./mock";
import { SellerProfileResponse } from "./type";

export async function getReviewProfile(): Promise<SellerProfileResponse> {
  await new Promise((res) => setTimeout(res, 800));
  return sellerProfileMock;
}
