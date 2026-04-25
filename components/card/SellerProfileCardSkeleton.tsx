export default function SellerProfileCardSkeleton() {
  return (
    <section className="w-full bg-[#1F2937] p-5 flex flex-col gap-5 border border-[#374151] rounded-lg animate-pulse">
      {/* HEADER */}
      <div className="flex flex-col items-center justify-center gap-3">
        {/* Avatar */}
        <div className="w-24 h-24 rounded-full bg-gray-700" />

        {/* Username */}
        <div className="h-6 w-40 bg-gray-700 rounded" />

        {/* Rating */}
        <div className="flex gap-2 items-center">
          <div className="w-4 h-4 bg-gray-700 rounded" />
          <div className="h-4 w-10 bg-gray-700 rounded" />
          <div className="h-4 w-20 bg-gray-700 rounded" />
        </div>

        {/* Member since */}
        <div className="h-3 w-32 bg-gray-700 rounded" />

        {/* Button */}
        <div className="h-9 w-40 bg-gray-700 rounded-lg" />
      </div>

      {/* Divider */}
      <div className="border border-[#374151] w-full"></div>

      {/* ABOUT */}
      <div className="flex flex-col gap-3">
        <div className="h-5 w-20 bg-gray-700 rounded" />
        <div className="flex flex-col gap-2">
          <div className="h-4 w-full bg-gray-700 rounded" />
          <div className="h-4 w-full bg-gray-700 rounded" />
          <div className="h-4 w-5/6 bg-gray-700 rounded" />
        </div>
      </div>

      {/* BADGES */}
      <div className="flex flex-col gap-3">
        <div className="flex justify-between items-center">
          <div className="h-5 w-20 bg-gray-700 rounded" />
          <div className="h-4 w-24 bg-gray-700 rounded" />
        </div>

        <div className="flex gap-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="flex flex-col items-center gap-2">
              <div className="w-15.5 h-15.5 bg-gray-700 rounded-md" />
              <div className="h-4 w-12 bg-gray-700 rounded" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
