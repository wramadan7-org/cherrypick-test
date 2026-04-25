import { newestListing } from "./mock";
import { NewestListingResponse } from "./type";

export async function getListings(): Promise<NewestListingResponse> {
  await new Promise((res) => setTimeout(res, 800));
  return newestListing;
}
