import { ReviewGameItem } from "@/features/showcase/review/games/type";
import Image from "next/image";

interface Props {
  game: ReviewGameItem;
}

export default async function SellerMarketCard({ game }: Props) {
  return (
    <div className="flex flex-row flex-nowrap items-center justify-between rounded-lg p-3 bg-[#111827]">
      <div className="flex flex-row items-center justify-start gap-3 min-w-0">
        <div className="w-11 h-11 shrink-0 bg-[#374151] overflow-hidden rounded-[8px]">
          <Image
            width={44}
            height={44}
            alt={game.game.name}
            src={game.game.thumbnail_url}
            className="object-cover rounded-[8px]"
          />
        </div>
        <div className="flex flex-col min-w-0">
          <h4 className="text-[#F9FAFB] text-sm font-semibold leading-5 truncate">
            {game.game.name}
          </h4>
          <p className="text-[#9CA3AF] text-xs leading-5">
            {game.total_listings} listing
          </p>
        </div>
      </div>
      <div className="min-w-20 text-end">
        <div className="flex flex-row items-start justify-end">
          {Array.from({ length: game.average_rating }, (_, i) => (
            <Image
              key={i}
              src={"/icons/star-100.svg"}
              alt="star"
              width={16}
              height={16}
            />
          ))}
        </div>
        <span className="text-[#9CA3AF] text-xs text-end leading-5">
          ({game.total_reviews} reviews)
        </span>
      </div>
    </div>
  );
}
