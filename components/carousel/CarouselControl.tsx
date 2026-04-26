"use client";

import { Button } from "@/components/ui/button";
import { useCarousel } from "@/components/ui/carousel";
import { ArrowLeft, ArrowRight } from "lucide-react";

export function CarouselControl() {
  const { scrollPrev, scrollNext, canScrollPrev, canScrollNext } =
    useCarousel();

  return (
    <div className="flex flex-row gap-1 items-center justify-center absolute top-0.5 right-0">
      <Button
        variant="outline"
        className={`disabled:opacity-15 disabled:cursor-not-allowed cursor-pointer rounded-full w-6 h-6 p-1 border border-[#7BC5F5] bg-linear-to-r from-[#00A8E9]/20 from-0% to-[#5961F3]/10 hover:bg-linear-grandient-to-r hover:from-[#00A8E9]/40 hover:to-[#5961F3]/20`}
        onClick={scrollPrev}
        disabled={!canScrollPrev}
      >
        <ArrowLeft width={11} height={6} className="text-[#F9FAFB]" />
      </Button>
      <Button
        variant="outline"
        className={`disabled:opacity-15 disabled:cursor-not-allowed cursor-pointer rounded-full w-6 h-6 p-1 border border-[#7BC5F5] bg-linear-to-r from-[#00A8E9]/20 from-0% to-[#5961F3]/10 hover:bg-linear-grandient-to-r hover:from-[#00A8E9]/40 hover:to-[#5961F3]/20`}
        onClick={scrollNext}
        disabled={!canScrollNext}
      >
        <ArrowRight width={11} height={6} className="text-[#F9FAFB]" />
      </Button>
    </div>
  );
}
