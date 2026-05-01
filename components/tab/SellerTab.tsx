import { Search } from "lucide-react";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "../ui/input-group";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import SellerMarketCard from "../card/SellerMarketCard";
import { getReviewGames } from "@/features/showcase/review/games/service";
import { Field, FieldLabel } from "@/components/ui/field";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default async function SellerTab() {
  const games = await getReviewGames();

  return (
    <Tabs
      defaultValue="best-speed-markets"
      className="text-[#D1D5DB] gap-3 relative"
    >
      <div className="absolute top-[31.5px] w-full border-b border-[#374151]"></div>
      <TabsList variant="line">
        <TabsTrigger
          value="best-speed-markets"
          className="text-[#D1D5DB] font-medium text-sm leading-4 data-[state=active]:font-semibold data-[state=active]:text-transparent data-[state=active]:bg-transparent data-[state=active]:bg-linear-to-r from-[#5961F3] to-[#00A8E9] data-[state=active]:bg-clip-text data-[state=active]:after:bg-linear-to-r data-[state=active]:after:from-[#5961F3] data-[state=active]:after:to-[#00A8E9] data-[state=active]:after:shadow-[0_-3px_10px_rgba(89,97,243,1)]"
        >
          BestSpeed markets
        </TabsTrigger>
        <TabsTrigger
          value="recent-reviews"
          className="text-[#D1D5DB] font-medium text-sm leading-4 data-[state=active]:font-semibold data-[state=active]:text-transparent data-[state=active]:bg-transparent data-[state=active]:bg-linear-to-r from-[#5961F3] to-[#00A8E9] data-[state=active]:bg-clip-text data-[state=active]:after:bg-linear-to-r data-[state=active]:after:from-[#5961F3] data-[state=active]:after:to-[#00A8E9] data-[state=active]:after:shadow-[0_-3px_10px_rgba(89,97,243,1)]"
        >
          Recent reviews
        </TabsTrigger>
      </TabsList>
      <TabsContent value="best-speed-markets">
        <div className="p-5 border border-[#374151] bg-[#1F2937] rounded-lg gap-5 flex flex-col">
          <div className="flex flex-col sm:flex-row text-start sm:items-center justify-between gap-2">
            <h3 className="text-[#F9FAFB] text-xl font-semibold leading-7 tracking-tight">
              BestSpeed markets
            </h3>
            <div className="flex flex-1 items-center sm:justify-end">
              <InputGroup className="w-full sm:max-w-58 bg-[#111827] border border-[#374151] py-1.5 px-3 gap-3">
                <InputGroupInput
                  placeholder="Search markets..."
                  className="placeholder:text-[#6B7280] text-sm px-0"
                />
                <InputGroupAddon align={"inline-end"}>
                  <Search color="#F3F4F6" width={20} height={20} />
                </InputGroupAddon>
              </InputGroup>
            </div>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 max-md:grid-cols-1 gap-5">
            {games.data.data.map((game, index) => (
              <div className="col-span-1" key={`${game.game.name}-${index}`}>
                <SellerMarketCard game={game} />
              </div>
            ))}
          </div>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Field orientation="horizontal" className="w-fit">
              <Select defaultValue="10">
                <SelectTrigger
                  className="w-17! h-10! px-3 py-2 bg-[#111827] border border-[#374151] text-[#6B7280] [&_svg]:text-[#F3F4F6] [&_svg]:w-5! [&_svg]:h-5! shadow-sm"
                  id="select-rows-per-page"
                >
                  <SelectValue />
                </SelectTrigger>
                <SelectContent align="start">
                  <SelectGroup>
                    <SelectItem value="10">10</SelectItem>
                    <SelectItem value="25">25</SelectItem>
                    <SelectItem value="50">50</SelectItem>
                    <SelectItem value="100">100</SelectItem>
                  </SelectGroup>
                </SelectContent>
              </Select>
              <FieldLabel htmlFor="select-rows-per-page">
                <span className="text-sm leading-4 font-normal text-[#9CA3AF]">
                  Showing <span className="font-semibold">1</span> of{" "}
                  <span className="font-semibold">10</span> from{" "}
                  <span className="font-semibold">20</span> Results
                </span>
              </FieldLabel>
            </Field>
            <Pagination className="mx-0 w-auto text-[#9CA3AF]!">
              <PaginationContent>
                <PaginationItem>
                  <PaginationPrevious
                    className="[&_svg]:w-5! [&_svg]:h-5! text-[#E5E7EB] text-sm font-normal leading-4"
                    href="#"
                  />
                </PaginationItem>
                <PaginationItem>
                  <PaginationLink
                    href="#"
                    className="data-[active=true]:bg-[#374151] border-none ring-0 data-[active=true]:text-[#F9FAFB] text-[#9CA3AF] p-2 w-9 h-9 text-sm font-normal leading-4"
                  >
                    1
                  </PaginationLink>
                </PaginationItem>
                <PaginationItem>
                  <PaginationLink
                    href="#"
                    className="data-[active=true]:bg-[#374151] border-none ring-0 data-[active=true]:text-[#F9FAFB] text-[#9CA3AF] p-2 w-9 h-9 text-sm font-normal leading-4"
                    isActive
                  >
                    2
                  </PaginationLink>
                </PaginationItem>
                <PaginationItem>
                  <PaginationLink
                    href="#"
                    className="data-[active=true]:bg-[#374151] border-none ring-0 data-[active=true]:text-[#F9FAFB] text-[#9CA3AF] p-2 w-9 h-9 text-sm font-normal leading-4"
                  >
                    3
                  </PaginationLink>
                </PaginationItem>
                <PaginationItem>
                  <PaginationEllipsis className="text-[#9CA3AF] p-2" />
                </PaginationItem>
                <PaginationItem className="gap-2">
                  <PaginationNext
                    className="[&_svg]:w-5! [&_svg]:h-5! [&_svg]:font-semibold! text-[#E5E7EB] text-sm font-normal leading-4"
                    href="#"
                  />
                </PaginationItem>
              </PaginationContent>
            </Pagination>
          </div>
        </div>
      </TabsContent>
      <TabsContent value="recent-reviews">
        <p className="text-[#D1D5DB]">Content for Recent reviews</p>
      </TabsContent>
    </Tabs>
  );
}
