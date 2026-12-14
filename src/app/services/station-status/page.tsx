"use client";

import { useState } from "react";
import Link from "next/link";
import { usePlatformStore } from "@/lib/platformStore";
import { PortalPageShell } from "@/components/PortalPageShell";
import { SlidingPillTabs } from "@/components/SlidingPillTabs";

export default function StationStatusPage() {
  const { store } = usePlatformStore();
  const [stationCode, setStationCode] = useState("BDTS");
  const [windowHours, setWindowHours] = useState<"2" | "4" | "8">("4");

  const selectedStation =
    store.admin.stations.find((s) => s.code === stationCode) || store.admin.stations[0];

  const liveBoard = store.admin.trains.map((t, idx) => ({
    ...t,
    expectedTime: idx % 2 === 0 ? t.departureTime : t.arrivalTime,
    platform: String((idx % Math.max(1, selectedStation.platforms)) + 1),
    delay: idx === 3 ? "12m late" : "On Time",
    movement: idx % 2 === 0 ? "Departure" : "Arrival",
  }));

  const visibleBoard =
    windowHours === "2" ? liveBoard.slice(0, 3) : windowHours === "4" ? liveBoard.slice(0, 4) : liveBoard;

  return (
    <PortalPageShell
      activeMode="trains"
      eyebrow="Live Station Display Board"
      title="Station Arrival & Departure Status"
      subtitle="Check live arrivals, departures, platform assignments, and delays at major railway junctions."
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Quick Services", href: "/services" },
        { label: "Station Status" },
      ]}
    >
      <div className="rounded-[24px] bg-white p-5 sm:p-6 flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div className="flex-1">
          <label className="block text-[13px] font-medium text-[#8b8b8b] mb-1">
            Select Railway Station
          </label>
          <select
            value={stationCode}
            onChange={(e) => setStationCode(e.target.value)}
            className="w-full rounded-[18px] bg-[#f4f4f7] px-4 py-3 text-[15px] font-medium text-[#171717]"
          >
            {store.admin.stations.map((st) => (
              <option key={st.id} value={st.code}>
                {st.name} ({st.code}) — {st.zone} Zone
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-col gap-1.5">
          <span className="text-[13px] font-medium text-[#8b8b8b]">Time Window</span>
          <SlidingPillTabs
            variant="track"
            ariaLabel="Station time window"
            value={windowHours}
            onChange={setWindowHours}
            options={[
              { value: "2", label: "Next 2 Hrs" },
              { value: "4", label: "Next 4 Hrs" },
              { value: "8", label: "Next 8 Hrs" },
            ]}
          />
        </div>
      </div>

      {/* Station Info Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="rounded-[24px] bg-white p-5">
          <p className="text-xs font-medium text-[#8b8b8b]">Station</p>
          <p className="text-xl font-bold text-[#171717] mt-1">
            {selectedStation.name} ({selectedStation.code})
          </p>
        </div>
        <div className="rounded-[24px] bg-white p-5">
          <p className="text-xs font-medium text-[#8b8b8b]">Total Platforms</p>
          <p className="text-xl font-bold text-[#0072ed] mt-1">
            {selectedStation.platforms} Platforms • {selectedStation.dailyTrains} Daily Trains
          </p>
        </div>
        <div className="rounded-[24px] bg-white p-5">
          <p className="text-xs font-medium text-[#8b8b8b]">Traffic Condition</p>
          <p className="text-xl font-bold text-[#125e07] mt-1">{selectedStation.status}</p>
        </div>
      </div>

      <section className="rounded-[24px] bg-white p-5 sm:p-6 overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-[#ececec] text-xs uppercase text-[#8b8b8b]">
              <th className="py-3 pr-4">Train</th>
              <th className="py-3 pr-4">Route</th>
              <th className="py-3 pr-4">Type</th>
              <th className="py-3 pr-4">Expected</th>
              <th className="py-3 pr-4">Platform</th>
              <th className="py-3">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#f0f0f0] text-sm">
            {visibleBoard.map((row) => (
              <tr key={row.id}>
                <td className="py-3.5 pr-4 font-medium">
                  <Link href={`/trains/${row.id}`} className="text-[#171717] hover:text-[#0072ed]">
                    {row.name}
                  </Link>
                </td>
                <td className="py-3.5 pr-4 text-[#555555]">
                  {row.fromStation} → {row.toStation}
                </td>
                <td className="py-3.5 pr-4">
                  <span className="rounded-full bg-[#f4f4f7] px-2.5 py-1 text-xs font-medium">
                    {row.movement}
                  </span>
                </td>
                <td className="py-3.5 pr-4 font-bold">{row.expectedTime}</td>
                <td className="py-3.5 pr-4 font-bold text-[#0072ed]">PF {row.platform}</td>
                <td className="py-3.5">
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-medium ${
                      row.delay === "On Time"
                        ? "bg-[#d5ffcf] text-[#125e07]"
                        : "bg-amber-100 text-amber-800"
                    }`}
                  >
                    {row.delay}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </PortalPageShell>
  );
}
