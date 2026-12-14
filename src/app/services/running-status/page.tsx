"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { TRAIN_DETAILS_MAP } from "@/data/platformData";
import { usePlatformStore } from "@/lib/platformStore";
import { PortalPageShell } from "@/components/PortalPageShell";

function RunningStatusContent() {
  const searchParams = useSearchParams();
  const initialTrain = searchParams.get("train") || "20495";
  const { store } = usePlatformStore();

  const [selectedTrainId, setSelectedTrainId] = useState(
    store.admin.trains.some((t) => t.id === initialTrain) ? initialTrain : "20495"
  );
  const [dateChoice, setDateChoice] = useState("Today (14 Dec)");

  const train =
    store.admin.trains.find((t) => t.id === selectedTrainId) || store.admin.trains[0];
  const detail = TRAIN_DETAILS_MAP[train.id] || TRAIN_DETAILS_MAP["20495"];
  const currentIdx = Math.max(
    0,
    detail.haltingStations.findIndex(
      (s) => s.code === detail.liveStatus.currentStationCode
    )
  );

  return (
    <div className="flex flex-col gap-6">
      <div className="rounded-[24px] bg-white p-5 sm:p-6 grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
        <div className="md:col-span-6">
          <label className="block text-[13px] font-medium text-[#8b8b8b] mb-1">
            Select Train Name or Number
          </label>
          <select
            value={selectedTrainId}
            onChange={(e) => setSelectedTrainId(e.target.value)}
            className="w-full rounded-[18px] bg-[#f4f4f7] px-4 py-3 text-[15px] font-medium text-[#171717]"
          >
            {store.admin.trains.map((t) => (
              <option key={t.id} value={t.id}>
                {t.name} ({t.fromStation} → {t.toStation})
              </option>
            ))}
          </select>
        </div>

        <div className="md:col-span-3">
          <label className="block text-[13px] font-medium text-[#8b8b8b] mb-1">
            Start Date
          </label>
          <select
            value={dateChoice}
            onChange={(e) => setDateChoice(e.target.value)}
            className="w-full rounded-[18px] bg-[#f4f4f7] px-4 py-3 text-[15px] font-medium text-[#171717]"
          >
            <option>Yesterday</option>
            <option>Today (14 Dec)</option>
            <option>Tomorrow</option>
          </select>
        </div>

        <div className="md:col-span-3 flex gap-2">
          <Link
            href={`/trains/${train.id}`}
            className="inline-flex h-[48px] w-full items-center justify-center rounded-[43px] bg-[#0072ed] px-5 text-sm font-medium text-white pill-gloss-shadow hover:bg-[#0062cc]"
          >
            Book Seats →
          </Link>
        </div>
      </div>

      {/* Live Status Hero Strip */}
      <div className="rounded-[24px] bg-white p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <span
            className={`inline-flex rounded-full px-3 py-1 text-xs font-bold ${
              detail.liveStatus.delayMinutes === 0
                ? "bg-[#d5ffcf] text-[#125e07]"
                : "bg-amber-100 text-amber-800"
            }`}
          >
            {detail.liveStatus.delayMinutes === 0
              ? "Running Right On Time"
              : `Delayed by ${detail.liveStatus.delayMinutes} mins`}
          </span>
          <h2 className="mt-2 text-2xl font-medium text-[#171717]">{train.name}</h2>
          <p className="text-sm text-[#555555]">
            Last reported at{" "}
            <strong className="text-[#171717]">
              {detail.liveStatus.currentStationName} ({detail.liveStatus.currentStationCode})
            </strong>{" "}
            • {detail.liveStatus.lastUpdated}
          </p>
        </div>

        <div className="rounded-[18px] bg-[#f4f4f7] px-5 py-3 text-left sm:text-right">
          <p className="text-xs text-[#8b8b8b]">Next Upcoming Halt</p>
          <p className="text-base font-bold text-[#0072ed]">{detail.liveStatus.nextStation}</p>
          <p className="text-xs text-[#2b2b2b]">ETA: {detail.liveStatus.nextEta}</p>
        </div>
      </div>

      {/* Interactive Timeline */}
      <section className="rounded-[24px] bg-white p-6 flex flex-col gap-4">
        <h3 className="text-lg font-medium text-[#171717]">Live Route & Platform Timeline</h3>
        <div className="flex flex-col">
          {detail.haltingStations.map((st, idx) => {
            const passed = idx < currentIdx;
            const current = idx === currentIdx;
            return (
              <div key={st.code} className="flex items-stretch gap-4">
                <div className="flex flex-col items-center">
                  <span
                    className={`mt-1 h-4 w-4 rounded-full border-2 shrink-0 ${
                      current
                        ? "border-[#0072ed] bg-[#0072ed] ring-4 ring-[#deefff]"
                        : passed
                          ? "border-[#125e07] bg-[#125e07]"
                          : "border-[#dadada] bg-white"
                    }`}
                  />
                  {idx < detail.haltingStations.length - 1 && (
                    <span
                      className={`w-0.5 flex-1 min-h-8 ${
                        passed ? "bg-[#125e07]" : "bg-[#e5e5e5]"
                      }`}
                    />
                  )}
                </div>

                <div
                  className={`mb-4 flex flex-1 flex-wrap items-center justify-between gap-3 rounded-[18px] px-4 py-3 ${
                    current ? "bg-[#f0f7fe] border border-[#0072ed]/30" : "bg-[#f4f4f7]"
                  }`}
                >
                  <div>
                    <p className="font-medium text-[#171717]">
                      {st.name} <span className="text-xs text-[#8b8b8b]">({st.code})</span>
                      {current && (
                        <span className="ml-2 rounded-full bg-[#0072ed] px-2.5 py-0.5 text-[11px] font-bold text-white">
                          CURRENT LOCATION
                        </span>
                      )}
                    </p>
                    <p className="text-xs text-[#555555]">
                      Day {st.day} • {st.distanceKm} km • Halt {st.halt} • PF {st.platform}
                    </p>
                  </div>
                  <div className="text-right text-sm">
                    <p className="font-bold text-[#171717]">
                      {st.arrival === "Starts" ? st.departure : st.arrival}
                    </p>
                    <p className="text-xs text-[#125e07]">
                      {passed ? "Departed" : current ? "At Station" : `Dep ${st.departure}`}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}

export default function RunningStatusPage() {
  return (
    <PortalPageShell
      activeMode="trains"
      eyebrow="Live GPS Rail Tracker"
      title="Train Running Status"
      subtitle="Spot live train location, delay status, expected arrivals, and platform assignments."
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Quick Services", href: "/services" },
        { label: "Running Status" },
      ]}
    >
      <Suspense fallback={<div className="rounded-[24px] bg-white p-8 text-center text-sm text-[#8b8b8b]">Loading live tracker...</div>}>
        <RunningStatusContent />
      </Suspense>
    </PortalPageShell>
  );
}
