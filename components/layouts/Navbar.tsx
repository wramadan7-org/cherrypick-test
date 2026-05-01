"use client";

import Image from "next/image";
import {
  ChevronDown,
  ShoppingCart,
  Bell,
  MessageCircleMore,
  Menu,
} from "lucide-react";
import {
  InputGroup,
  InputGroupInput,
  InputGroupAddon,
} from "@/components/ui/input-group";
import ProfileImage from "@/assets/images/profile.jpg";

export default function Navbar() {
  return (
    <nav className="h-16 border-b border-[#1F2937] flex items-center justify-between px-5 lg:px-8 py-3 bg-[radial-gradient(ellipse_33%_100%_at_center,#363B9F_30%,#1F2937_80%)] gap-5 md:gap-19 z-50">
      <div className="w-full max-w-102.5">
        <button
          type="button"
          id="brand"
          className="cursor-pointer flex items-center justify-center"
        >
          <Image
            src="/brand.svg"
            alt="Game Market"
            width={55}
            height={40}
            priority
            style={{
              width: "auto",
              height: "auto",
            }}
          />
        </button>
      </div>
      <div className="w-full flex items-center justify-center">
        <InputGroup className="max-w-105 min-w-32 border border-[#374151] bg-[#111827] gap-3.5 shadow-sm h-10">
          <InputGroupInput
            id="search"
            placeholder="Browse 1.700+ game markets..."
            className="text-sm text-[#F9FAFB] leading-4 placeholder:text-[#F9FAFB] py-2 pl-3"
          />
          <InputGroupAddon align="inline-end" className="pr-3 py-2">
            <ChevronDown
              className="text-[#F3F4F6]"
              style={{
                width: "1.25rem",
                height: "1.25rem",
              }}
            />
          </InputGroupAddon>
        </InputGroup>
      </div>
      <div className="flex-row items-center justify-end gap-4 w-full max-w-98.5 hidden md:flex">
        <div className="max-w-27 flex flex-row gap-3">
          <button
            type="button"
            id="cart"
            className="relative w-7 h-7.25 flex items-end justify-center cursor-pointer"
          >
            <ShoppingCart width={20} height={20} className="text-[#F3F4F6]" />
            <span className="absolute w-5.5 h-4.5 text-center -top-0.5 -right-2 text-[8px] font-semibold text-white bg-linear-to-t from-[#A20915] to-[#E40C1E] rounded-full p-0.5 border border-white">
              10
            </span>
          </button>
          <button
            type="button"
            id="notification"
            className="relative w-7 h-7.25 flex items-end justify-center cursor-pointer"
          >
            <Bell width={20} height={20} className="text-[#F3F4F6]" />
            <span className="absolute w-5.5 h-4.5 text-center -top-0.5 -right-2 text-[8px] font-semibold text-white bg-linear-to-t from-[#A20920] to-[#E40C1E] rounded-full p-0.5 border border-white">
              99
            </span>
          </button>
          <button
            type="button"
            id="message"
            className="relative w-7 h-7.25 flex items-end justify-center cursor-pointer"
          >
            <MessageCircleMore
              width={20}
              height={20}
              className="text-[#F3F4F6]"
            />
            <span className="absolute w-5.5 h-4.5 text-center -top-0.5 -right-2 text-[8px] font-semibold text-white bg-linear-to-t from-[#A20915] to-[#E40C1E] rounded-full p-0.5 border border-white">
              99
            </span>
          </button>
        </div>
        <div className="w-31 px-2 py-2.5 bg-[#111827] border border-[#646464] gap-1 flex flex-row items-center justify-center rounded-xl">
          <Image src={"/balance.svg"} width={20} height={20} alt="Balance" />
          <span className="text-white text-sm font-semibold">$99,999.00</span>
        </div>
        <button
          type="button"
          id="profile"
          className="max-w-15 gap-1 flex flex-row items-center justify-center cursor-pointer"
        >
          <Image
            src={ProfileImage}
            alt="Profile"
            priority
            style={{
              objectFit: "cover",
              objectPosition: "center",
              width: "2.25rem",
              height: "2.25rem",
              minWidth: "2rem",
              minHeight: "2rem",
            }}
            className="rounded-full bg-[#D9D9D9]"
          />
          <ChevronDown
            className="text-[#F3F4F6]"
            style={{
              width: "1.25rem",
              height: "1.25rem",
            }}
          />
        </button>
        <button
          type="button"
          id="currency"
          className="flex flex-row items-center justify-center gap-1 cursor-pointer"
        >
          <span className="text-sm font-semibold text-white">USD</span>
          <ChevronDown
            className="text-[#F3F4F6]"
            style={{
              width: "1.25rem",
              height: "1.25rem",
            }}
          />
        </button>
      </div>
      <div className="flex md:hidden items-center justify-end w-full">
        <button type="button" className="bg-transparent p-2 cursor-pointer">
          <Menu width={20} height={20} className="text-[#F3F4F6]" />
        </button>
      </div>
    </nav>
  );
}
