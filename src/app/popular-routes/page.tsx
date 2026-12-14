"use client";

import { useState } from "react";
import Link from "next/link";
import { POPULAR_ROUTES } from "@/data/platformData";
import { PortalPageShell } from "@/components/PortalPageShell";
import { SlidingPillTabs } from "@/components/SlidingPillTabs";

export default function PopularRoutesPage() {
  const [mode, setMode] = useState<"all" | "trains" | "flights" | "bus">("all");
  const visible = POPULAR_ROUTES.filter((r) => mode === "all" || r.mode === mode);

  return (
    <PortalPageShell
      eyebrow="Trending Corridors"
      title="Popular Travel Routes"
      subtitle="Most frequently booked Indian rail corridors, non-stop flights, and intercity express buses."
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Popular Routes" },
      ]}
    >
      <div className="overflow-x-auto no-scrollbar pb-1">
        <SlidingPillTabs
          variant="track"
          ariaLabel="Filter routes by mode"
          value={mode}
          onChange={setMode}
          options={[
            { value: "all", label: "All Modes" },
            { value: "trains", label: "Trains" },
            { value: "flights", label: "Flights" },
            { value: "bus", label: "Buses" },
          ]}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
        {visible.map((rt) => (
          <article key={rt.id} className="rounded-[24px] bg-white p-6 flex flex-col justify-between gap-4">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-full bg-[#f0f7fe] px-3 py-1 text-xs font-bold uppercase text-[#0072ed]">
                  {rt.mode}
                </span>
                <span className="text-xs font-medium text-[#8b8b8b]">{rt.frequency}</span>
              </div>
              <h2 className="mt-3 text-xl font-medium text-[#171717]">
                {rt.from} → {rt.to}
              </h2>
              <p className="text-sm text-[#555555] mt-1.5">{rt.highlight}</p>
            </div>

            <div className="flex items-center justify-between border-t border-[#f0f0f0] pt-4">
              <div>
                <p className="text-xs text-[#8b8b8b]">{rt.duration} • From</p>
                <p className="text-xl font-bold text-[#171717]">
                  ₹{rt.startingFare.toLocaleString("en-IN")}
                </p>
              </div>
              <Link
                href={rt.href}
                className="inline-flex h-10 items-center rounded-[43px] bg-black px-5 text-xs font-medium text-white pill-gloss-shadow hover:bg-[#0072ed] transition-colors"
              >
                Check Fares →
              </Link>
            </div>
          </article>
        ))}
      </div>
    </PortalPageShell>
  );
}
