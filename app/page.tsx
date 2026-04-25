import SellerProfileCard from "@/components/card/SellerProfileCard";
import SellerProfileCardSkeleton from "@/components/card/SellerProfileCardSkeleton";
import NewestProductCarousel from "@/components/carousel/NewestProductCarousel";
import { Suspense } from "react";

export default async function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-transparent px-5 lg:px-8">
      <main className="flex flex-1 flex-row items-center justify-between sm:items-start w-full max-w-6xl gap-6 z-10">
        <div className="w-full max-w-63">
          <Suspense fallback={<SellerProfileCardSkeleton />}>
            <SellerProfileCard />
          </Suspense>
        </div>
        <div className="flex flex-1 flex-col gap-6 min-w-0">
          <Suspense
            fallback={
              <div className="h-48 bg-[#1F2937] rounded-lg animate-pulse" />
            }
          >
            <NewestProductCarousel />
          </Suspense>
          <div className="flex flex-col gap-3">
            <span>TABS</span>
            <div className="p-5 border border-[#374151] bg-[#1F2937] rounded-lg gap-5 flex flex-col">
              <div>Judul</div>
              <div>List</div>
              <div>Pagination</div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
