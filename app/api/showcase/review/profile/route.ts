import { getReviewProfile } from "@/features/showcase/review/profile/service";
import { NextResponse } from "next/server";

export async function GET() {
  const data = await getReviewProfile();
  return NextResponse.json(data);
}
