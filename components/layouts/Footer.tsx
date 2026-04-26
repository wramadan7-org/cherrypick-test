import Image from "next/image";

export default function Footer() {
  return (
    <footer className="px-5 lg:px-8 bg-transparent flex items-center justify-center py-7 text-sm z-10">
      <div className="flex flex-col xl:flex-row w-full max-w-6xl gap-16">
        <div className="flex flex-col gap-3 max-w-88 w-full">
          <button type="button" id="brand-footer" className="cursor-pointer">
            <Image
              src={"/brand.svg"}
              alt="footer-brand"
              width={57}
              height={42}
              priority
              style={{
                width: "auto",
                height: "auto",
              }}
            />
          </button>
          <span className="text-[#D1D5DB] font-normal leading-5">
            <span className="font-bold">GameMarket.gg</span> is a crypto-powered
            marketplace to buy and sell game accounts, items, services, top-up,
            and other digital assets.
          </span>
        </div>
        <div className="flex flex-col md:flex-row flex-1 justify-between gap-8">
          <div className="w-full max-w-50 flex flex-col gap-3">
            <span className="text-[#F9FAFB] font-semibold">Info</span>
            <div className="flex flex-col gap-2 text-[#D1D5DB] font-medium">
              <span>FAQ</span>
              <span>About</span>
              <span>News</span>
              <span>Terms of Service</span>
              <span>Privacy Policy</span>
            </div>
          </div>
          <div className="w-full max-w-50 flex flex-col gap-3">
            <span className="text-[#F9FAFB] font-semibold">Quick Links</span>
            <div className="flex flex-col gap-2 text-[#D1D5DB] font-medium">
              <span>Submit a Request</span>
              <span>Bug Bounty Hunter</span>
              <span>GM Coins Merchants</span>
              <span>support@gamemarket.gg</span>
            </div>
          </div>
          <div className="w-full max-w-50 flex flex-col gap-3">
            <span className="text-[#F9FAFB] font-semibold">Follow us</span>
            <div className="flex flex-row gap-4">
              <Image
                src={"/icons/facebook.svg"}
                alt="Facebook"
                width={20}
                height={20}
              />
              <Image src={"/icons/X.svg"} alt="X" width={20} height={20} />
              <Image
                src={"/icons/instagram.svg"}
                alt="Instagram"
                width={20}
                height={20}
              />
            </div>
            <div className="flex flex-col gap-2 text-[#D1D5DB] font-normal text-sm">
              <span>© 2025 GameMarket.gg</span>
              <span>All rights reserved.</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
