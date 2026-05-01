import { Suspense } from "react";
import ProductCard from "../card/ProductCard";
import { Carousel, CarouselContent, CarouselItem } from "../ui/carousel";
import { getListings } from "@/features/showcase/newest-listing/service";
import { CarouselControl } from "./CarouselControl";

export default async function NewestProductCarousel() {
  const products = await getListings();

  return (
    <div className="flex flex-col gap-3 relative">
      <div className="flex flex-row items-center justify-between relative">
        <span className="font-semibold text-xl leading-7 tracking-tight text-[#F9FAFB]">
          Newest products
        </span>
      </div>
      <Carousel
        opts={{
          align: "start",
          containScroll: "trimSnaps",
        }}
        className="w-full max-w-lg sm:max-w-max static"
      >
        <CarouselContent>
          {products.data.map((product, index) => (
            <CarouselItem
              key={index}
              className="basis-full w-5 sm:w-auto md:basis-9/12 min-w-0"
            >
              <Suspense
                fallback={
                  <div className="h-48 bg-[#1F2937] rounded-lg animate-pulse" />
                }
              >
                <ProductCard product={product} />
                {/* <h1 className="text-white w-full bg-blue-500">{index}</h1> */}
              </Suspense>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselControl />
      </Carousel>
    </div>
  );
}
