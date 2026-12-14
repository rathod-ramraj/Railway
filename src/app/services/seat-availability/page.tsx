"use client";

import { useState } from "react";
import Link from "next/link";
import { SEARCH_DATES } from "@/data/travelData";
import { usePlatformStore } from "@/lib/platformStore";
import { PortalPageShell } from "@/components/PortalPageShell";
import { SlidingPillTabs } from "@/components/SlidingPillTabs";

export default function SeatAvailabilityPage() {
  const { store } = usePlatformStore();
  const [trainId, setTrainId] = useState(store.admin.trains[0]?.id || "20495");
  const [quota, setQuota] = useState<"GN" | "TATKAL" | "LADIES" | "SR">("GN");

  const train =
    store.admin.trains.find((t) => t.id === trainId) || store.admin.trains[0];

  return (
    <PortalPageShell
      activeMode="trains"
      eyebrow="Berth Inventory Matrix"
      title="Check Seat Availability"
      subtitle="Inspect 6-day class availability across Sleeper, 3E, 3A, 2A, 1A, and Chair Car coaches."
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Quick Services", href: "/services" },
        { label: "Seat Availability" },
      ]}
    >
      <div className="rounded-[24px] bg-white p-5 sm:p-6 flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div className="flex-1">
          <label className="block text-[13px] font-medium text-[#8b8b8b] mb-1">
            Select Train
          </label>
          <select
            value={train.id}
            onChange={(e) => setTrainId(e.target.value)}
            className="w-full rounded-[18px] bg-[#f4f4f7] px-4 py-3 text-[15px] font-medium text-[#171717]"
          >
            {store.admin.trains.map((t) => (
              <option key={t.id} value={t.id}>
                {t.name} ({t.fromStation} → {t.toStation})
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-col gap-1.5">
          <span className="text-[13px] font-medium text-[#8b8b8b]">Quota</span>
          <SlidingPillTabs
            variant="track"
            ariaLabel="Seat availability quota"
            value={quota}
            onChange={setQuota}
            options={[
              { value: "GN", label: "General" },
              { value: "TATKAL", label: "Tatkal" },
              { value: "LADIES", label: "Ladies" },
              { value: "SR", label: "Senior" },
            ]}
          />
        </div>
      </div>

      <section className="rounded-[24px] bg-white p-5 sm:p-6 flex flex-col gap-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-medium text-[#171717]">{train.name}</h2>
            <p className="text-sm text-[#8b8b8b]">
              {train.fromStation} ({train.departureTime}) → {train.toStation} ({train.arrivalTime})
            </p>
          </div>
          <Link
            href={`/trains/${train.id}?quota=${quota}`}
            className="inline-flex h-11 items-center rounded-[43px] bg-black px-5 text-sm font-medium text-white pill-gloss-shadow hover:bg-[#0072ed]"
          >
            View Full Route Schedule
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#ececec] text-xs uppercase text-[#8b8b8b]">
                <th className="py-3 pr-4">Class</th>
                {SEARCH_DATES.slice(0, 6).map((d) => (
                  <th key={d.day} className="py-3 px-3 text-center">
                    {d.day} Jun ({d.weekday})
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#f0f0f0]">
              {train.classes.map((cls) => {
                const effectivePrice =
                  cls.price + (quota === "TATKAL" ? (cls.isAC ? 350 : 125) : 0);
                return (
                  <tr key={cls.code}>
                    <td className="py-4 pr-4">
                      <p className="font-bold text-[#171717]">{cls.code}</p>
                      <p className="text-xs text-[#8b8b8b]">₹{effectivePrice}</p>
                    </td>
                    {SEARCH_DATES.slice(0, 6).map((d, colIdx) => {
                      const isConfirmed = cls.status === "Confirmed" || (colIdx + cls.code.length) % 2 === 0;
                      const availText = isConfirmed
                        ? `AVL ${12 + colIdx * 5}`
                        : cls.availability;
                      return (
                        <td key={d.day} className="py-3 px-2 text-center">
                          <Link
                            href={`/trains/${train.id}?class=${cls.code}&date=${d.day}&quota=${quota}`}
                            className={`inline-flex flex-col items-center rounded-[14px] border px-3 py-2 text-xs transition-transform hover:scale-105 ${
                              isConfirmed
                                ? "border-[#2fc21a] bg-[#f0ffee] text-[#125e07]"
                                : "border-amber-300 bg-amber-50 text-amber-800"
                            }`}
                          >
                            <span className="font-bold">{availText}</span>
                            <span className="text-[11px] opacity-80">Book ₹{effectivePrice}</span>
                          </Link>
                        </td>
                      );
                    })}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </PortalPageShell>
  );
}
