"use client";

import { Suspense, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { HOTEL_LISTINGS } from "@/data/platformData";
import { HOTEL_CITIES } from "@/data/travelData";
import { PortalPageShell } from "@/components/PortalPageShell";

function HotelSearchContent() {
  const searchParams = useSearchParams();
  const initialCity = searchParams.get("city") || "All Cities";
  const checkin = searchParams.get("checkin") || "2026-06-22";
  const checkout = searchParams.get("checkout") || "2026-06-24";

  const [cityFilter, setCityFilter] = useState(
    HOTEL_CITIES.includes(initialCity) ? initialCity : "All Cities"
  );
  const [minStars, setMinStars] = useState<number>(0);
  const [breakfastOnly, setBreakfastOnly] = useState(false);
  const [sortBy, setSortBy] = useState<"rating" | "price-asc" | "price-desc">("rating");

  const hotels = useMemo(() => {
    const filtered = HOTEL_LISTINGS.filter((h) => {
      if (cityFilter !== "All Cities" && h.city.toLowerCase() !== cityFilter.toLowerCase()) {
        return false;
      }
      if (h.stars < minStars) return false;
      if (breakfastOnly && !h.rooms.some((r) => r.breakfastIncluded)) return false;
      return true;
    });

    return [...filtered].sort((a, b) => {
      if (sortBy === "price-asc") return a.price - b.price;
      if (sortBy === "price-desc") return b.price - a.price;
      return b.rating - a.rating;
    });
  }, [breakfastOnly, cityFilter, minStars, sortBy]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <aside className="lg:col-span-3 rounded-[24px] bg-white p-5 flex flex-col gap-5">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-medium text-[#171717]">Filter Stays</h2>
          <button
            type="button"
            onClick={() => {
              setCityFilter("All Cities");
              setMinStars(0);
              setBreakfastOnly(false);
            }}
            className="text-xs font-medium text-[#0072ed] hover:underline cursor-pointer"
          >
            Reset
          </button>
        </div>

        <div>
          <label className="block text-xs font-medium text-[#8b8b8b] mb-1.5">Destination City</label>
          <select
            value={cityFilter}
            onChange={(e) => setCityFilter(e.target.value)}
            className="w-full rounded-[14px] bg-[#f4f4f7] px-3 py-2.5 text-sm font-medium"
          >
            <option value="All Cities">All Cities</option>
            {HOTEL_CITIES.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-medium text-[#8b8b8b] mb-1.5">Star Rating</label>
          <select
            value={minStars}
            onChange={(e) => setMinStars(Number(e.target.value))}
            className="w-full rounded-[14px] bg-[#f4f4f7] px-3 py-2.5 text-sm font-medium"
          >
            <option value={0}>Any Star Rating</option>
            <option value={4}>4★ & Above</option>
            <option value={5}>5★ Luxury Only</option>
          </select>
        </div>

        <label className="flex items-center gap-2.5 text-sm font-medium text-[#2b2b2b] cursor-pointer">
          <input
            type="checkbox"
            checked={breakfastOnly}
            onChange={(e) => setBreakfastOnly(e.target.checked)}
            className="h-4 w-4 accent-[#0072ed]"
          />
          <span>Breakfast Included Option</span>
        </label>
      </aside>

      <div className="lg:col-span-9 flex flex-col gap-4">
        <div className="rounded-[24px] bg-white p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-[#555555]">
            <strong className="text-[#171717]">{hotels.length}</strong> properties in{" "}
            <strong className="text-[#171717]">{cityFilter}</strong> • {checkin} → {checkout}
          </p>
          <select
            aria-label="Sort hotels"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as "rating" | "price-asc" | "price-desc")}
            className="rounded-[14px] bg-[#f4f4f7] px-4 py-2.5 text-sm font-medium"
          >
            <option value="rating">Guest Rating: High to Low</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {hotels.map((hotel) => (
            <article
              key={hotel.id}
              className="rounded-[28px] bg-white overflow-hidden flex flex-col justify-between"
            >
              <div>
                <div className="h-[220px] w-full overflow-hidden bg-[#ffd88e]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={hotel.image}
                    alt={hotel.name}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="p-5 flex flex-col gap-3">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="text-xs font-bold uppercase tracking-wider text-[#0072ed]">
                        {hotel.city} • {hotel.stars}★
                      </span>
                      <h3 className="text-xl font-medium text-[#171717] mt-0.5">{hotel.name}</h3>
                      <p className="text-xs text-[#8b8b8b] mt-0.5">{hotel.address}</p>
                    </div>
                    <span className="inline-flex items-center rounded-full bg-black px-2.5 py-1 text-xs font-bold text-white shrink-0">
                      {hotel.rating}
                    </span>
                  </div>

                  <p className="text-sm text-[#555555] line-clamp-2">{hotel.description}</p>

                  <div className="flex flex-wrap gap-1.5">
                    {hotel.amenities.slice(0, 3).map((am) => (
                      <span key={am} className="rounded-full bg-[#f4f4f7] px-2.5 py-1 text-[11px] font-medium text-[#2b2b2b]">
                        {am}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-[#f0f0f0] px-5 py-4">
                <div>
                  <p className="text-xs text-[#8b8b8b]">Per night + taxes</p>
                  <p className="text-xl font-bold text-[#171717]">
                    ₹{hotel.price.toLocaleString("en-IN")}
                  </p>
                </div>
                <Link
                  href={`/hotels/${hotel.id}?checkin=${encodeURIComponent(checkin)}&checkout=${encodeURIComponent(checkout)}`}
                  className="inline-flex h-11 items-center rounded-[43px] bg-[#0072ed] px-5 text-sm font-medium text-white pill-gloss-shadow hover:bg-[#0062cc]"
                >
                  Choose Room →
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function HotelsSearchPage() {
  return (
    <PortalPageShell
      activeMode="hotels"
      eyebrow="Best Price Guarantee"
      title="Explore Hotels & Stays"
      subtitle="Compare curated luxury suites, boutique stays, and refundable room rates."
      breadcrumbs={[
        { label: "Hotels", href: "/hotels" },
        { label: "Search Results" },
      ]}
    >
      <Suspense fallback={<div className="rounded-[24px] bg-white p-8 text-center text-sm text-[#8b8b8b]">Finding available hotels...</div>}>
        <HotelSearchContent />
      </Suspense>
    </PortalPageShell>
  );
}
