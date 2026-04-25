import { getUserBadges } from "@/features/showcase/user-badges/service";
import { NextResponse } from "next/server";

export async function GET() {
  const data = await getUserBadges();
  return NextResponse.json(data);
}
