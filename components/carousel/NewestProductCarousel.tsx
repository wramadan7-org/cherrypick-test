import { ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "../ui/button";
import { Suspense } from "react";
import ProductCard from "../card/ProductCard";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "../ui/carousel";

export default function NewestProductCarousel() {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-row items-center justify-between">
        <span className="font-semibold text-xl text-[#F9FAFB]">
          Newest products
        </span>
        <div className="flex flex-row gap-1 items-center justify-center">
          <Button
            variant="outline"
            className="rounded-full w-6 h-6 p-1 border border-[#7BC5F5] cursor-not-allowed bg-linear-to-r from-[#00A8E9]/20 from-0% to-[#5961F3]/10 hover:bg-linear-grandient-to-r hover:from-[#00A8E9]/40 hover:to-[#5961F3]/20 opacity-10"
          >
            <ArrowLeft width={11} height={6} className="text-[#F9FAFB]" />
          </Button>
          <Button
            variant="outline"
            className="rounded-full w-6 h-6 p-1 border border-[#7BC5F5] cursor-pointer bg-linear-to-r from-[#00A8E9]/20 from-0% to-[#5961F3]/10 hover:bg-linear-grandient-to-r hover:from-[#00A8E9]/40 hover:to-[#5961F3]/20"
          >
            <ArrowRight width={11} height={6} className="text-[#F9FAFB]" />
          </Button>
        </div>
      </div>
      <Carousel
        opts={{
          align: "start",
        }}
        className="w-full sm:max-w-2xl md:max-w-xl lg:max-w-4xl"
      >
        <CarouselContent>
          {Array.from({ length: 5 }).map((_, index) => (
            <CarouselItem key={index} className="basis-9/12">
              <div className="p-1">
                <Suspense
                  fallback={
                    <div className="h-48 bg-[#1F2937] rounded-lg animate-pulse" />
                  }
                >
                  <ProductCard />
                </Suspense>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
    </div>
  );
}
