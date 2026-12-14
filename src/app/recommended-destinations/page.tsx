"use client";

import { useState } from "react";
import Link from "next/link";
import { RECOMMENDED_DESTINATIONS } from "@/data/platformData";
import { PortalPageShell } from "@/components/PortalPageShell";
import { SlidingPillTabs } from "@/components/SlidingPillTabs";

export default function RecommendedDestinationsPage() {
  const [regionFilter, setRegionFilter] = useState<"All" | "Domestic" | "International">("All");

  const visible = RECOMMENDED_DESTINATIONS.filter(
    (d) => regionFilter === "All" || d.type === regionFilter
  );

  return (
    <PortalPageShell
      eyebrow="Curated Travel Ideas"
      title="Recommended Destinations"
      subtitle="Handpicked cities accessible via Superfast Trains, Non-stop Flights, and IRCTC partner stays."
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Recommended Destinations" },
      ]}
    >
      <div className="overflow-x-auto no-scrollbar pb-1">
        <SlidingPillTabs
          variant="track"
          ariaLabel="Destination region filter"
          value={regionFilter}
          onChange={setRegionFilter}
          options={[
            { value: "All", label: "All Destinations" },
            { value: "Domestic", label: "Domestic India" },
            { value: "International", label: "International" },
          ]}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {visible.map((dest) => (
          <article key={dest.id} className="group rounded-[28px] bg-white overflow-hidden flex flex-col justify-between">
            <div>
              <div className="relative isolate h-[260px] overflow-hidden bg-[#ffd88e]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={dest.image}
                  alt={dest.city}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-[44%]"
                >
                  <div
                    className="absolute inset-0 backdrop-blur-[2px]"
                    style={{
                      maskImage:
                        "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.6) 45%, black 100%)",
                      WebkitMaskImage:
                        "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.6) 45%, black 100%)",
                    }}
                  />
                  <div
                    className="absolute inset-0 backdrop-blur-[5px]"
                    style={{
                      maskImage: "linear-gradient(to bottom, transparent 32%, black 88%, black 100%)",
                      WebkitMaskImage:
                        "linear-gradient(to bottom, transparent 32%, black 88%, black 100%)",
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/10 to-black/25" />
                </div>
                <div className="absolute inset-x-0 bottom-5 text-center text-white px-4">
                  <p
                    style={{ fontFamily: "var(--font-serif-display)" }}
                    className="text-4xl font-bold leading-none"
                  >
                    {dest.city}
                  </p>
                  <p className="text-xs font-medium tracking-[4px] uppercase mt-1">
                    {dest.region}
                  </p>
                </div>
              </div>

              <div className="p-5 flex flex-col gap-3">
                <div className="flex items-center justify-between text-xs font-medium">
                  <span className="rounded-full bg-[#d5ffcf] px-3 py-1 text-[#125e07]">
                    Best: {dest.bestSeason}
                  </span>
                  <span className="text-[#8b8b8b]">{dest.type}</span>
                </div>
                <p className="text-sm text-[#555555]">{dest.summary}</p>
                <div className="flex flex-wrap gap-1.5">
                  {dest.tags.map((t) => (
                    <span key={t} className="rounded-full bg-[#f4f4f7] px-2.5 py-1 text-xs font-medium text-[#2b2b2b]">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-[#f0f0f0] px-5 py-4">
              <p className="text-base font-bold text-[#171717]">
                From ₹{dest.startingFare.toLocaleString("en-IN")}
              </p>
              <Link
                href={dest.href}
                className="inline-flex h-10 items-center rounded-[43px] bg-[#0072ed] px-5 text-xs font-medium text-white pill-gloss-shadow hover:bg-[#0062cc]"
              >
                Plan Trip →
              </Link>
            </div>
          </article>
        ))}
      </div>
    </PortalPageShell>
  );
}
