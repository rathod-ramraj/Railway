"use client";

import { Suspense, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { BUS_LISTINGS } from "@/data/platformData";
import { BUS_CITIES } from "@/data/travelData";
import { PortalPageShell } from "@/components/PortalPageShell";

function BusSearchContent() {
  const searchParams = useSearchParams();
  const initialFrom = searchParams.get("from") || "Ahmedabad";
  const initialTo = searchParams.get("to") || "Takhatgarh";
  const dateParam = searchParams.get("date") || "Sat, 13 June";

  const [fromCity, setFromCity] = useState(initialFrom);
  const [toCity, setToCity] = useState(initialTo);
  const [acOnly, setAcOnly] = useState(false);
  const [sleeperOnly, setSleeperOnly] = useState(false);
  const [sortBy, setSortBy] = useState<"price" | "rating" | "departure">("price");

  const buses = useMemo(() => {
    const filtered = BUS_LISTINGS.filter((b) => {
      if (acOnly && !b.isAC) return false;
      if (sleeperOnly && !b.isSleeper) return false;
      return true;
    });
    const routeMatches = filtered.filter(
      (b) =>
        b.fromCity.toLowerCase() === fromCity.toLowerCase() ||
        b.toCity.toLowerCase() === toCity.toLowerCase()
    );
    const list = routeMatches.length > 0 ? routeMatches : filtered;
    return [...list].sort((a, b) => {
      if (sortBy === "rating") return b.rating - a.rating;
      if (sortBy === "departure") return a.departureTime.localeCompare(b.departureTime);
      return a.price - b.price;
    });
  }, [acOnly, fromCity, sleeperOnly, sortBy, toCity]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <aside className="lg:col-span-3 rounded-[24px] bg-white p-5 flex flex-col gap-4">
        <h2 className="text-lg font-medium text-[#171717]">Filter Buses</h2>
        <label className="flex items-center gap-2.5 text-sm font-medium text-[#2b2b2b] cursor-pointer">
          <input
            type="checkbox"
            checked={acOnly}
            onChange={(e) => setAcOnly(e.target.checked)}
            className="h-4 w-4 accent-[#0072ed]"
          />
          <span>A/C Buses Only</span>
        </label>
        <label className="flex items-center gap-2.5 text-sm font-medium text-[#2b2b2b] cursor-pointer">
          <input
            type="checkbox"
            checked={sleeperOnly}
            onChange={(e) => setSleeperOnly(e.target.checked)}
            className="h-4 w-4 accent-[#0072ed]"
          />
          <span>Sleeper Coach Only</span>
        </label>
      </aside>

      <div className="lg:col-span-9 flex flex-col gap-4">
        <div className="rounded-[24px] bg-white p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-4 gap-3 items-end">
          <div>
            <label className="block text-xs font-medium text-[#8b8b8b] mb-1">From City</label>
            <select
              value={fromCity}
              onChange={(e) => setFromCity(e.target.value)}
              className="w-full rounded-[14px] bg-[#f4f4f7] px-3 py-2.5 text-sm font-medium"
            >
              {BUS_CITIES.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-[#8b8b8b] mb-1">To City</label>
            <select
              value={toCity}
              onChange={(e) => setToCity(e.target.value)}
              className="w-full rounded-[14px] bg-[#f4f4f7] px-3 py-2.5 text-sm font-medium"
            >
              {BUS_CITIES.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-[#8b8b8b] mb-1">Sort</label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as "price" | "rating" | "departure")}
              className="w-full rounded-[14px] bg-[#f4f4f7] px-3 py-2.5 text-sm font-medium"
            >
              <option value="price">Cheapest Fare</option>
              <option value="rating">Top Rated</option>
              <option value="departure">Earliest Departure</option>
            </select>
          </div>
          <p className="text-xs text-[#8b8b8b] sm:text-right pb-2">
            {buses.length} coaches available
          </p>
        </div>

        {buses.map((bus) => (
          <article
            key={bus.id}
            className="rounded-[24px] bg-white p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5"
          >
            <div className="flex flex-col gap-2.5 flex-1">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="rounded-full bg-[#d5ffcf] px-3 py-1 text-xs font-bold text-[#125e07]">
                  ★ {bus.rating} ({bus.reviewsCount})
                </span>
                <span className="rounded-full bg-[#f4f4f7] px-3 py-1 text-xs font-medium text-[#2b2b2b]">
                  {bus.busType}
                </span>
              </div>

              <h3 className="text-xl font-medium text-[#171717]">{bus.operator}</h3>
              <p className="text-sm text-[#555555]">
                <strong className="text-[#171717]">{bus.departureTime}</strong> ({bus.fromCity}) →{" "}
                <strong className="text-[#171717]">{bus.arrivalTime}</strong> ({bus.toCity}) •{" "}
                {bus.duration}
              </p>

              <div className="flex flex-wrap gap-1.5">
                {bus.amenities.map((a) => (
                  <span key={a} className="rounded-full bg-[#f0f7fe] px-2.5 py-1 text-[11px] font-medium text-[#0072ed]">
                    {a}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex sm:flex-row lg:flex-col items-center lg:items-end justify-between gap-3 border-t lg:border-t-0 pt-4 lg:pt-0">
              <div className="text-left lg:text-right">
                <p className="text-xs text-[#125e07] font-medium">{bus.seatsAvailable} seats left</p>
                <p className="text-2xl font-bold text-[#171717]">₹{bus.price}</p>
              </div>
              <Link
                href={`/bus/${bus.id}?date=${encodeURIComponent(dateParam)}`}
                className="inline-flex h-11 items-center rounded-[43px] bg-[#0072ed] px-6 text-sm font-medium text-white pill-gloss-shadow hover:bg-[#0062cc]"
              >
                Select Seats →
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

export default function BusSearchPage() {
  return (
    <PortalPageShell
      activeMode="bus"
      eyebrow="IRCTC Assured Intercity"
      title="Search Buses & Volvo Coaches"
      subtitle="Compare live seat maps, ratings, boarding points, and book Sleeper or AC buses."
      breadcrumbs={[
        { label: "Bus", href: "/bus" },
        { label: "Search Results" },
      ]}
    >
      <Suspense fallback={<div className="rounded-[24px] bg-white p-8 text-center text-sm text-[#8b8b8b]">Loading bus schedules...</div>}>
        <BusSearchContent />
      </Suspense>
    </PortalPageShell>
  );
}
