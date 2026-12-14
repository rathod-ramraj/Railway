"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { TRAIN_STATIONS } from "@/data/travelData";
import { usePlatformStore } from "@/lib/platformStore";
import { PortalPageShell } from "@/components/PortalPageShell";

export default function TrainsBetweenStationsPage() {
  const { store } = usePlatformStore();
  const [from, setFrom] = useState(TRAIN_STATIONS[0]);
  const [to, setTo] = useState(TRAIN_STATIONS[1]);
  const [sortBy, setSortBy] = useState<"departure" | "duration" | "fare">("departure");
  const [acOnly, setAcOnly] = useState(false);

  const trains = useMemo(() => {
    const list = store.admin.trains
      .map((t) => ({
        ...t,
        classes: acOnly ? t.classes.filter((c) => c.isAC) : t.classes,
      }))
      .filter((t) => t.classes.length > 0);

    return [...list].sort((a, b) => {
      if (sortBy === "fare") {
        return (a.classes[0]?.price || 0) - (b.classes[0]?.price || 0);
      }
      if (sortBy === "duration") {
        return a.duration.localeCompare(b.duration);
      }
      return a.departureTime.localeCompare(b.departureTime);
    });
  }, [store.admin.trains, acOnly, sortBy]);

  return (
    <PortalPageShell
      activeMode="trains"
      eyebrow="IRCTC Route Finder"
      title="Trains Between Stations"
      subtitle="Compare schedules, durations, and ticket fares between any two Indian Railways junctions."
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Quick Services", href: "/services" },
        { label: "Trains Between Stations" },
      ]}
    >
      <div className="rounded-[24px] bg-white p-5 sm:p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3.5 items-end">
        <div className="lg:col-span-3">
          <label className="block text-[13px] font-medium text-[#8b8b8b] mb-1">From Station</label>
          <select
            value={from}
            onChange={(e) => setFrom(e.target.value)}
            className="w-full rounded-[16px] bg-[#f4f4f7] px-4 py-3 text-sm font-medium"
          >
            {TRAIN_STATIONS.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>

        <div className="lg:col-span-1 flex justify-center">
          <button
            type="button"
            onClick={() => {
              setFrom(to);
              setTo(from);
            }}
            aria-label="Swap stations"
            className="h-11 w-11 rounded-full bg-[#deefff] text-[#0072ed] font-bold cursor-pointer hover:scale-105 transition-transform"
          >
            ⇄
          </button>
        </div>

        <div className="lg:col-span-3">
          <label className="block text-[13px] font-medium text-[#8b8b8b] mb-1">To Station</label>
          <select
            value={to}
            onChange={(e) => setTo(e.target.value)}
            className="w-full rounded-[16px] bg-[#f4f4f7] px-4 py-3 text-sm font-medium"
          >
            {TRAIN_STATIONS.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>

        <div className="lg:col-span-2">
          <label className="block text-[13px] font-medium text-[#8b8b8b] mb-1">Sort By</label>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as "departure" | "duration" | "fare")}
            className="w-full rounded-[16px] bg-[#f4f4f7] px-4 py-3 text-sm font-medium"
          >
            <option value="departure">Earliest Departure</option>
            <option value="fare">Lowest Fare</option>
            <option value="duration">Duration</option>
          </select>
        </div>

        <div className="lg:col-span-3 flex items-center justify-between gap-3">
          <label className="flex items-center gap-2 text-sm font-medium text-[#2b2b2b] cursor-pointer">
            <input
              type="checkbox"
              checked={acOnly}
              onChange={(e) => setAcOnly(e.target.checked)}
              className="h-4 w-4 accent-[#0072ed]"
            />
            <span>AC Only</span>
          </label>
          <Link
            href={`/trains/search?from=${encodeURIComponent(from)}&to=${encodeURIComponent(to)}`}
            className="inline-flex h-11 items-center rounded-[43px] bg-[#0072ed] px-5 text-sm font-medium text-white pill-gloss-shadow"
          >
            Full Search UI
          </Link>
        </div>
      </div>

      <div className="flex flex-col gap-3">
        {trains.map((train) => (
          <article key={train.id} className="rounded-[24px] bg-white p-5 sm:p-6 flex flex-col gap-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <Link
                href={`/trains/${train.id}`}
                className="text-xl font-medium text-[#171717] hover:text-[#0072ed] transition-colors"
              >
                {train.name}
              </Link>
              <span className="text-sm font-medium text-[#8b8b8b]">
                {train.departureTime} ({train.fromStation}) → {train.arrivalTime} ({train.toStation}) •{" "}
                <strong className="text-[#171717]">{train.duration}</strong>
              </span>
            </div>

            <div className="flex items-stretch gap-3 overflow-x-auto no-scrollbar pb-1">
              {train.classes.map((cls) => (
                <Link
                  key={cls.code}
                  href={`/trains/${train.id}?class=${cls.code}`}
                  className="flex min-w-[132px] shrink-0 flex-col gap-1.5 rounded-[14px] border border-[#2fc21a] bg-[#f0ffee] p-3 hover:scale-[1.02] transition-transform"
                >
                  <div className="flex justify-between text-sm font-bold text-[#171717]">
                    <span>{cls.code}</span>
                    <span>₹{cls.price}</span>
                  </div>
                  <p className="text-base font-medium text-[#125e07]">{cls.availability}</p>
                  <span className="text-[11px] font-medium text-[#125e07]">{cls.status}</span>
                </Link>
              ))}
            </div>
          </article>
        ))}
      </div>
    </PortalPageShell>
  );
}
