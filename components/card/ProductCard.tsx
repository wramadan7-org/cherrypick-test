import { getListings } from "@/features/showcase/newest-listing/service";
import { Avatar, AvatarBadge, AvatarFallback, AvatarImage } from "../ui/avatar";
import { formatTimeAgoIntl } from "@/lib/formatTime";
import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

export default async function ProductCard() {
  const product = await getListings();
  const currentProduct = product.data[0];

  return (
    <div className="flex flex-col gap-3 p-3 border bg-linear-to-bl from-[#1F293700] to-[#484EC9]">
      <div className="flex flex-row w-full items-center justify-betwee">
        <div className="flex flex-row flex-1 gap-1 items-center justify-start">
          <Avatar className="border border-white">
            <AvatarImage
              src={currentProduct.game.thumbnail_url}
              width={20}
              height={20}
              alt="game profile"
              className="object-cover object-center"
            />
          </Avatar>
          <span className="text-white text-xs font-semibold">
            {currentProduct.game.name}
          </span>
        </div>
        <div className="flex">
          <span className="text-[#E5E7EB] text-xs">
            {formatTimeAgoIntl(currentProduct.created_at)}
          </span>
        </div>
      </div>
      <div className="flex flex-row gap-3">
        <div className="relative">
          <div className="w-49.75 max-h-49.5 overflow-hidden">
            <Image
              src={currentProduct.thumbnail}
              alt={`${currentProduct.game.name}-${currentProduct.user.username}`}
              fill
              className="object-cover object-center rounded-lg"
            />
          </div>
          <div className="absolute inset-0 bg-linear-to-b from-[#1F293700] from-0% to-[#1F2937] rounded-lg"></div>
          <div className="absolute bottom-1 w-full flex flex-row items-center justify-center gap-0.5">
            <div className="flex flex-row gap-1.5 items-center justify-end">
              <Avatar className="w-3.5 h-3.5 border border-[#FFFFFF]">
                <AvatarImage
                  src={currentProduct.user.avatar_url}
                  alt="seller profile"
                  width={14}
                  height={14}
                />
                <AvatarFallback>ER</AvatarFallback>
                <AvatarBadge className="bg-[#22C55E] ring ring-white w-1.5! h-1.5! bottom-0 right-0" />
              </Avatar>
              <span className="text-white text-xs font-semibold">
                {currentProduct.user.username}
              </span>
            </div>
            <div className="flex flex-row gap-1 items-center justify-start">
              <Image
                src={"/icons/star-100.svg"}
                width={12}
                height={12}
                priority
                alt="rating"
              />
              <span className="text-[#FBBF24] text-[10px] font-semibold">
                {(Math.floor(currentProduct.user.avg_rating * 10) / 10).toFixed(
                  1,
                )}
              </span>
              <span className="text-[#9CA3AF] text-[10px]">
                ({currentProduct.user.total_reviews})
              </span>
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-3">
          <span className="font-semibold text-sm text-white line-clamp-3">
            {currentProduct.title}
          </span>
          <Link
            href={"/"}
            className="text-[10px] font-semibold text-[#E5E7EB] underline hover:text-[#a9aaac] w-fit"
          >
            Show description
          </Link>
          <div className="border border-[#4B5563] w-full h-0"></div>
          <div className="flex flex-row gap-3">
            {currentProduct.game_type && (
              <div className="flex flex-col gap-1">
                <span className="text-[#D1D5DB] text-[8px] leading-2">
                  Type
                </span>
                <div className="flex flex-row gap-0.5 text-[#E5E7EB] text-[10px] leading-3.5">
                  <span>...</span>
                  <ChevronRight width={12} height={12} />
                  <span className="font-semibold">
                    {currentProduct.game_type.name}
                  </span>
                </div>
              </div>
            )}
            {currentProduct.game_config && (
              <div className="flex flex-col gap-1">
                <span className="text-[#D1D5DB] text-[8px] leading-2">
                  Delivery method
                </span>
                <div className="flex flex-row gap-0.5 text-[#E5E7EB] text-[10px] leading-3.5">
                  <span className="font-semibold">
                    {currentProduct.game_config.delivery_methods.replace(
                      /-/g,
                      " ",
                    )}
                  </span>
                </div>
              </div>
            )}
            {currentProduct.game_options?.length > 0 && (
              <div className="flex flex-col gap-1">
                <span className="text-[#D1D5DB] text-[8px] leading-2">
                  Server
                </span>
                <div className="flex flex-row gap-0.5 text-[#E5E7EB] text-[10px] leading-3.5">
                  <span className="font-semibold">
                    {currentProduct?.game_options?.find(
                      (gop) => gop?.parent?.name?.toLowerCase() === "server",
                    )?.name ?? "-"}
                  </span>
                </div>
              </div>
            )}
          </div>
          <div className="p-3 gap-3 bg-[#111827] h-14 rounded-lg">
            <span className="text-[#FCD34D] text-xl font-semibold tracking-tight">
              $49.99
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
