import { Avatar, AvatarBadge, AvatarFallback, AvatarImage } from "../ui/avatar";
import { formatTimeAgoIntl } from "@/lib/formatTime";
import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Listing } from "@/features/showcase/newest-listing/type";
import LogoGM from "@/assets/images/logo-gm.png";

interface Props {
  product: Listing;
}

export default async function ProductCard({ product }: Props) {
  return (
    <div className="flex flex-col gap-3 p-3 border border-[#374151] bg-linear-to-r from-[#1F293700] to-[#484EC9]/30 rounded-lg min-h-[253.2px] relative overflow-hidden">
      <div className="absolute -right-2/3 -z-10 top-0 h-full w-full">
        <Image
          src={LogoGM}
          alt="Logo GM"
          height={253.2}
          width={300}
          className="object-cover object-center bg-no-repeat w-auto h-auto"
        />
      </div>
      <div className="flex flex-row w-full items-center justify-between">
        <div className="flex flex-row flex-1 gap-1 items-center justify-start">
          <Avatar className="border border-white w-5! h-5!">
            <AvatarImage
              src={product.game.thumbnail_url}
              width={20}
              height={20}
              alt="game profile"
              className="object-cover object-center"
            />
          </Avatar>
          <span className="text-white text-xs leading-5 font-semibold">
            {product.game.name}
          </span>
        </div>
        <div className="flex">
          <span className="text-[#E5E7EB] text-xs leading-5">
            {formatTimeAgoIntl(product.created_at)}
          </span>
        </div>
      </div>
      <div className="flex flex-col md:flex-row gap-3">
        <div className="relative">
          <div className="w-full md:h-auto md:w-49.75 max-h-49.5! overflow-hidden">
            <Image
              src={product.thumbnail}
              alt={`${product.game.name}-${product.user.username}`}
              width={400.2}
              height={198.2}
              loading="eager"
              className="object-cover object-center rounded-lg overflow-hidden mask-b-from-50%"
            />
          </div>
          <div className="absolute bottom-1 w-full flex flex-row items-center justify-center gap-0.5">
            <div className="flex flex-row gap-1.5 items-center justify-end">
              <Avatar className="w-3.5 h-3.5 border border-[#FFFFFF]">
                <AvatarImage
                  src={product.user.avatar_url}
                  alt="seller profile"
                  width={14}
                  height={14}
                />
                <AvatarFallback>ER</AvatarFallback>
                <AvatarBadge className="bg-[#22C55E] ring ring-white w-1.5! h-1.5! bottom-0 right-0" />
              </Avatar>
              <span className="text-white text-xs leading-3.5 font-semibold">
                {product.user.username}
              </span>
            </div>
            <div className="flex flex-row gap-1 items-center justify-start">
              <div className="flex flex-row gap-0.5 items-center justify-center">
                <Image
                  src={"/icons/star-100.svg"}
                  width={12}
                  height={12}
                  priority
                  alt="rating"
                />
                <span className="text-[#FBBF24] text-[10px] font-semibold leading-5">
                  {(Math.floor(product.user.avg_rating * 10) / 10).toFixed(1)}
                </span>
              </div>
              <span className="text-[#9CA3AF] text-[10px] leading-5">
                ({product.user.total_reviews})
              </span>
            </div>
          </div>
        </div>
        <div className="flex flex-col w-full gap-3">
          <span className="font-semibold text-sm text-white line-clamp-3 leading-5 tracking-normal">
            {product.title}
          </span>
          <Link
            href={"/"}
            className="text-[10px] font-semibold text-[#E5E7EB] underline hover:text-[#a9aaac] w-fit leading-3.5"
          >
            Show description
          </Link>
          <div className="border border-[#4B5563] w-full h-0"></div>
          <div className="flex flex-row gap-3">
            {product.game_type && (
              <div className="flex flex-col">
                <span className="text-[#D1D5DB] text-[8px] leading-2">
                  Type
                </span>
                <div className="flex flex-row gap-0.5 text-[#E5E7EB] text-[10px] leading-3.5">
                  <span>...</span>
                  <ChevronRight width={12} height={12} />
                  <span className="font-semibold">
                    {product.game_type.name}
                  </span>
                </div>
              </div>
            )}
            {product.game_config && (
              <div className="flex flex-col">
                <span className="text-[#D1D5DB] text-[8px] leading-2">
                  Delivery method
                </span>
                <div className="flex flex-row gap-0.5 text-[#E5E7EB] text-[10px] leading-3.5">
                  <span className="font-semibold">
                    {product.game_config.delivery_methods.replace(/-/g, " ")}
                  </span>
                </div>
              </div>
            )}
            {product.game_options?.length > 0 && (
              <div className="flex flex-col">
                <span className="text-[#D1D5DB] text-[8px] leading-2">
                  Server
                </span>
                <div className="flex flex-row gap-0.5 text-[#E5E7EB] text-[10px] leading-3.5">
                  <span className="font-semibold">
                    {product?.game_options?.find(
                      (gop) => gop?.parent?.name?.toLowerCase() === "server",
                    )?.name ?? "-"}
                  </span>
                </div>
              </div>
            )}
          </div>
          <div className="p-3 gap-3 bg-[#111827] h-14 rounded-lg">
            <span className="text-[#FCD34D] text-xl font-semibold tracking-tight leading-7">
              ${product.price}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
