import { getReviewProfile } from "@/features/showcase/review/profile/service";
import { getUserBadges } from "@/features/showcase/user-badges/service";
import { Avatar, AvatarBadge, AvatarFallback, AvatarImage } from "../ui/avatar";
import Image from "next/image";
import Link from "next/link";
import { Button } from "../ui/button";
import { MessageCircleMore } from "lucide-react";

export default async function SellerProfileCard() {
  const [profile, badges] = await Promise.all([
    getReviewProfile(),
    getUserBadges(),
  ]);

  return (
    <section
      id="seller-profile-card"
      className="w-full bg-[#1F2937] p-5 flex flex-col gap-5 border border-[#374151] rounded-lg"
    >
      <div className="flex flex-col items-center justify-center gap-3">
        <Avatar className="w-24.5 h-24.5">
          <AvatarImage src={profile.data.avatar_url} alt="seller profile" />
          <AvatarFallback>ER</AvatarFallback>
          <AvatarBadge
            className={`${profile.data.status === "active" ? "bg-green-600 dark:bg-green-800 ring ring-[#1F2937]" : "bg-gray-600 dark:bg-gray-800"} w-4! h-4! bottom-1.25 right-1.25`}
          />
        </Avatar>
        <div className="flex flex-col gap-2 items-center justify-center">
          <h2 className="text-white font-semibold text-2xl text-center leading-8 truncate tracking-tight">
            {profile.data.username}
          </h2>
          <div className="flex flex-row items-center justify-center gap-0.5">
            <div className="flex">
              <Image
                src={"/icons/star-100.svg"}
                width={16}
                height={16}
                priority
                alt="rating"
              />
            </div>
            <div className="flex">
              <span className="text-[#FBBF24] text-sm leading-5 font-semibold">
                {(
                  Math.floor(profile.data.seller.review_stats.avg_rating * 10) /
                  10
                ).toFixed(1)}
              </span>
            </div>
            <div className="flex">
              <span className="text-[#9CA3AF] text-xs leading-5">
                ({profile.data.seller.review_stats.total_reviews} reviews)
              </span>
            </div>
          </div>
          <span className="text-[#9CA3AF] text-xs text-center leading-5">
            Member sience {new Date(profile.data.created_at).getFullYear()}
          </span>
        </div>
        <div className="p-[0.1px] cursor-pointer bg-linear-to-r from-[#00A8E9]/50 to-[#5961F3]/50 rounded-lg hover:bg-none">
          <Button
            variant="default"
            className="px-3 py-1.5 w-34 shadow-sm bg-linear-to-br from-[#5961F3]/30 to-[#00A8E9]/30 rounded-lg cursor-pointer text-[#F9FAFB] text-xs leading-3.5 font-medium"
          >
            <MessageCircleMore width={16} height={16} /> Chat seller
          </Button>
        </div>
      </div>
      <div className="border border-[#374151] w-full"></div>
      <div className="flex flex-col gap-3">
        <h3 className="text-[#F9FAFB] font-semibold text-xl leading-7 tracking-tight">
          About
        </h3>
        <span className="whitespace-pre-line text-[#D1D5DB] text-sm leading-5">
          {profile.data.seller.about}
        </span>
      </div>
      <div className="flex flex-col gap-3">
        <div className="flex flex-row items-center justify-between">
          <h3 className="text-[#F9FAFB] font-semibold text-xl leading-7 tracking-tight">
            Badges
          </h3>
          <Link
            href="/"
            className="text-[#00A8E9] hover:text-[#0180b2] text-xs leading-5 font-normal underline"
          >
            See all badges
          </Link>
        </div>
        <div className="flex flex-row items-center gap-3">
          <div className="relative">
            <div className="absolute bg-white rounded-md bottom-0 px-2 gap-1 shadow-[#111827] shadow-xl flex flex-row left-1/2 -translate-x-1/2">
              <div className="flex">
                <span className="text-[#374151] text-xs">Level</span>
              </div>
              <div className="flex">
                <span className="text-[#5961F3] font-semibold text-xs">
                  {badges.data.verification_badge.current_level}
                </span>
              </div>
            </div>
            <Image
              src={"/icons/verified-user.svg"}
              width={62}
              height={62}
              alt="verified user"
            />
          </div>
          <div className="relative">
            <div className="absolute bg-white rounded-md bottom-0 px-2 gap-1 shadow-[#111827] shadow-xl flex flex-row left-1/2 -translate-x-1/2">
              <div className="flex">
                <span className="text-[#374151] text-xs">Level</span>
              </div>
              <div className="flex">
                <span className="text-[#5961F3] font-semibold text-xs">
                  {badges.data.spending_badge.current_level}
                </span>
              </div>
            </div>
            <Image
              src={"/icons/elite-buyer.svg"}
              width={62}
              height={62}
              alt="elite buyer"
            />
          </div>
          <div className="relative">
            <div className="absolute bg-white rounded-md bottom-0 px-2 gap-1 shadow-[#111827] shadow-xl flex flex-row left-1/2 -translate-x-1/2">
              <div className="flex">
                <span className="text-[#374151] text-xs">Level</span>
              </div>
              <div className="flex">
                <span className="text-[#5961F3] font-semibold text-xs">
                  {badges.data.topup_badge.current_level}
                </span>
              </div>
            </div>
            <Image
              src={"/icons/topup-streak.svg"}
              width={62}
              height={62}
              alt="topup-strak"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
