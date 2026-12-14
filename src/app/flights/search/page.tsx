"use client";

import { Suspense, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { FLIGHT_LISTINGS } from "@/data/platformData";
import { FLIGHT_AIRPORTS } from "@/data/travelData";
import { PortalPageShell } from "@/components/PortalPageShell";

function FlightSearchContent() {
  const searchParams = useSearchParams();
  const initialFrom = searchParams.get("from") || "AMD Ahmedabad";
  const initialTo = searchParams.get("to") || "BOM - Mumbai";
  const depDate = searchParams.get("dep") || "2026-06-13";
  const initialCabin = searchParams.get("cabin") || "Economy";

  const [from, setFrom] = useState(initialFrom);
  const [to, setTo] = useState(initialTo);
  const [airlineFilter, setAirlineFilter] = useState<string>("all");
  const [nonStopOnly, setNonStopOnly] = useState(true);
  const [maxPrice, setMaxPrice] = useState(120000);
  const [sortBy, setSortBy] = useState<"price" | "departure" | "duration">("price");

  const airlines = Array.from(new Set(FLIGHT_LISTINGS.map((f) => f.airline)));

  const results = useMemo(() => {
    const filtered = FLIGHT_LISTINGS.filter((fl) => {
      if (nonStopOnly && fl.stops > 0) return false;
      if (airlineFilter !== "all" && fl.airline !== airlineFilter) return false;
      if (fl.fares[0].price > maxPrice) return false;
      return true;
    });

    const routeMatches = filtered.filter(
      (fl) =>
        from.toLowerCase().includes(fl.fromCode.toLowerCase()) ||
        to.toLowerCase().includes(fl.toCode.toLowerCase()) ||
        to.toLowerCase().includes(fl.toCity.toLowerCase())
    );
    const list = routeMatches.length > 0 ? routeMatches : filtered;

    return [...list].sort((a, b) => {
      if (sortBy === "departure") return a.departureTime.localeCompare(b.departureTime);
      if (sortBy === "duration") return a.duration.localeCompare(b.duration);
      return a.fares[0].price - b.fares[0].price;
    });
  }, [airlineFilter, from, maxPrice, nonStopOnly, sortBy, to]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Sidebar Filters */}
      <aside className="lg:col-span-3 rounded-[24px] bg-white p-5 flex flex-col gap-5">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-medium text-[#171717]">Filter Flights</h2>
          <button
            type="button"
            onClick={() => {
              setAirlineFilter("all");
              setNonStopOnly(false);
              setMaxPrice(120000);
            }}
            className="text-xs font-medium text-[#0072ed] hover:underline cursor-pointer"
          >
            Reset
          </button>
        </div>

        <label className="flex items-center gap-2.5 text-sm font-medium text-[#2b2b2b] cursor-pointer">
          <input
            type="checkbox"
            checked={nonStopOnly}
            onChange={(e) => setNonStopOnly(e.target.checked)}
            className="h-4 w-4 accent-[#0072ed]"
          />
          <span>Non-stop flights only</span>
        </label>

        <div>
          <label className="block text-xs font-medium text-[#8b8b8b] mb-1.5">Airlines</label>
          <select
            value={airlineFilter}
            onChange={(e) => setAirlineFilter(e.target.value)}
            className="w-full rounded-[14px] bg-[#f4f4f7] px-3 py-2.5 text-sm font-medium"
          >
            <option value="all">All Airlines</option>
            {airlines.map((a) => (
              <option key={a} value={a}>{a}</option>
            ))}
          </select>
        </div>

        <div>
          <div className="flex justify-between text-xs font-medium mb-1">
            <span className="text-[#8b8b8b]">Max Base Fare</span>
            <span className="text-[#171717]">₹{maxPrice.toLocaleString("en-IN")}</span>
          </div>
          <input
            type="range"
            min={5000}
            max={120000}
            step={1000}
            value={maxPrice}
            onChange={(e) => setMaxPrice(Number(e.target.value))}
            className="w-full accent-[#0072ed]"
          />
        </div>
      </aside>

      {/* Main Column */}
      <div className="lg:col-span-9 flex flex-col gap-4">
        {/* Route Control Strip */}
        <div className="rounded-[24px] bg-white p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-4 gap-3 items-end">
          <div>
            <label className="block text-xs font-medium text-[#8b8b8b] mb-1">From</label>
            <select
              value={from}
              onChange={(e) => setFrom(e.target.value)}
              className="w-full rounded-[14px] bg-[#f4f4f7] px-3 py-2.5 text-sm font-medium"
            >
              {FLIGHT_AIRPORTS.map((a) => (
                <option key={a} value={a}>{a}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-[#8b8b8b] mb-1">To</label>
            <select
              value={to}
              onChange={(e) => setTo(e.target.value)}
              className="w-full rounded-[14px] bg-[#f4f4f7] px-3 py-2.5 text-sm font-medium"
            >
              {FLIGHT_AIRPORTS.map((a) => (
                <option key={a} value={a}>{a}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-[#8b8b8b] mb-1">Sort By</label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as "price" | "departure" | "duration")}
              className="w-full rounded-[14px] bg-[#f4f4f7] px-3 py-2.5 text-sm font-medium"
            >
              <option value="price">Cheapest First</option>
              <option value="departure">Earliest Departure</option>
              <option value="duration">Shortest Duration</option>
            </select>
          </div>
          <div className="text-xs text-[#8b8b8b] sm:text-right pb-2">
            Showing <strong className="text-[#171717]">{results.length}</strong> flights • {initialCabin}
          </div>
        </div>

        {/* Listings */}
        {results.map((fl) => (
          <article
            key={fl.id}
            className="rounded-[24px] bg-white p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5"
          >
            <div className="flex flex-col gap-3 flex-1">
              <div className="flex items-center gap-2.5 flex-wrap">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-black text-xs font-bold text-white">
                  {fl.airlineCode}
                </span>
                <div>
                  <h3 className="text-lg font-medium text-[#171717]">
                    {fl.airline} <span className="text-sm text-[#8b8b8b]">{fl.flightNumber}</span>
                  </h3>
                  <p className="text-xs text-[#8b8b8b]">
                    {fl.aircraft} • Cabin {fl.baggageCabin} / Check-in {fl.baggageCheckin}
                  </p>
                </div>
                <span className="rounded-full bg-[#d5ffcf] px-3 py-1 text-xs font-medium text-[#125e07]">
                  {fl.stopLabel}
                </span>
              </div>

              <div className="flex items-center justify-between sm:justify-start gap-6">
                <div>
                  <p className="text-2xl font-bold text-[#171717]">{fl.departureTime}</p>
                  <p className="text-xs text-[#555555]">
                    {fl.fromCode} • {fl.fromCity} ({fl.fromTerminal})
                  </p>
                </div>
                <div className="text-center">
                  <p className="text-xs font-medium text-[#8b8b8b]">{fl.duration}</p>
                  <div className="my-1 h-px w-20 bg-[#dadada]" />
                  <p className="text-[11px] text-[#0072ed]">{fl.stopLabel}</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-[#171717]">{fl.arrivalTime}</p>
                  <p className="text-xs text-[#555555]">
                    {fl.toCode} • {fl.toCity} ({fl.toTerminal})
                  </p>
                </div>
              </div>
            </div>

            <div className="flex sm:flex-row lg:flex-col items-center lg:items-end justify-between gap-3 border-t lg:border-t-0 pt-4 lg:pt-0">
              <div className="text-left lg:text-right">
                <p className="text-xs text-[#8b8b8b]">Starts at</p>
                <p className="text-2xl font-bold text-[#171717]">
                  ₹{fl.fares[0].price.toLocaleString("en-IN")}
                </p>
              </div>
              <Link
                href={`/flights/${fl.id}?dep=${encodeURIComponent(depDate)}&cabin=${encodeURIComponent(initialCabin)}`}
                className="inline-flex h-11 items-center rounded-[43px] bg-[#0072ed] px-6 text-sm font-medium text-white pill-gloss-shadow hover:bg-[#0062cc] transition-colors"
              >
                Select Flight →
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

export default function FlightsSearchPage() {
  return (
    <PortalPageShell
      activeMode="flights"
      eyebrow="IRCTC Air Partner Fares"
      title="Search Flights"
      subtitle="Zero convenience fee domestic and international fares with flexible cancellation options."
      breadcrumbs={[
        { label: "Flights", href: "/flights" },
        { label: "Search Results" },
      ]}
    >
      <Suspense fallback={<div className="rounded-[24px] bg-white p-8 text-center text-sm text-[#8b8b8b]">Searching flights...</div>}>
        <FlightSearchContent />
      </Suspense>
    </PortalPageShell>
  );
}
