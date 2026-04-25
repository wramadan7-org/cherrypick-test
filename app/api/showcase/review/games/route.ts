import { getReviewGames } from "@/features/showcase/review/games/service";
import { NextResponse } from "next/server";

export async function GET() {
  const data = await getReviewGames();
  return NextResponse.json(data);
}
