import { NextResponse } from "next/server";
import { getListings } from "@/features/showcase/newest-listing/service";

export async function GET() {
  const data = await getListings();
  return NextResponse.json(data);
}
