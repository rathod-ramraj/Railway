"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { TRAIN_DETAILS_MAP } from "@/data/platformData";
import { SEARCH_DATES } from "@/data/travelData";
import { setCheckoutDraft, usePlatformStore } from "@/lib/platformStore";
import { BookingStepper } from "./BookingFlowComponents";
import { SlidingPillTabs } from "./SlidingPillTabs";

export function TrainDetailClient({ trainId }: { trainId: string }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { store } = usePlatformStore();

  const train =
    store.admin.trains.find((t) => t.id === trainId || t.number === trainId) ||
    store.admin.trains[0];

  const extension = TRAIN_DETAILS_MAP[train.id] || TRAIN_DETAILS_MAP["20495"];
  const initialClass = searchParams.get("class") || train.classes[0]?.code || "3A";
  const initialDateNum = Number(searchParams.get("date")) || train.dateNumber;
  const initialQuota =
    searchParams.get("quota")?.toUpperCase() === "TATKAL" ? "TATKAL" : "GN";

  const [selectedClassCode, setSelectedClassCode] = useState(
    train.classes.some((c) => c.code === initialClass)
      ? initialClass
      : train.classes[0]?.code || "SL"
  );
  const [selectedDay, setSelectedDay] = useState(
    SEARCH_DATES.some((d) => d.day === initialDateNum) ? initialDateNum : 17
  );
  const [quota, setQuota] = useState<"GN" | "TATKAL" | "LADIES" | "SR">(
    initialQuota as "GN" | "TATKAL"
  );
  const [travellers, setTravellers] = useState(1);

  const selectedClass =
    train.classes.find((c) => c.code === selectedClassCode) || train.classes[0];
  const selectedDateLabel =
    SEARCH_DATES.find((d) => d.day === selectedDay)?.label || train.departureDate;

  const quotaSurcharge =
    quota === "TATKAL" ? (selectedClass.isAC ? 350 : 125) : 0;
  const unitPrice = selectedClass.price + quotaSurcharge;

  const handleProceedToBooking = () => {
    setCheckoutDraft({
      mode: "trains",
      itemId: train.id,
      title: `${train.name} (${selectedClass.code})`,
      subtitle: `${train.fromStation} (${train.departureTime}) → ${train.toStation} (${train.arrivalTime})`,
      from: `${train.fromStation} (${train.fromCode})`,
      to: `${train.toStation} (${train.toCode})`,
      dateLabel: `${selectedDateLabel} 2026`,
      departureTime: train.departureTime,
      arrivalTime: train.arrivalTime,
      classOrRoom: `${selectedClass.code} — ${selectedClass.isAC ? "AC Coach" : "Sleeper"}`,
      quotaOrPolicy: `${quota} Quota • ${selectedClass.status}`,
      unitPrice,
      travellerCount: travellers,
      passengers: [],
      contactEmail: store.user?.email || "ram.rathod@irctc-demo.in",
      contactPhone: store.user?.phone || "9876543210",
      addZeroCancellation: true,
    });
    router.push("/booking/passengers");
  };

  return (
    <div className="flex flex-col gap-6">
      <BookingStepper activeStep={1} steps={["Select Train & Class", "Passenger Details", "Payment & E-Ticket"]} />

      {/* Train Header Summary Card */}
      <section className="rounded-[24px] md:rounded-[32px] bg-white p-6 sm:p-8 flex flex-col gap-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-[#f0f7fe] px-3 py-1 text-xs font-medium text-[#0072ed]">
                {extension.type}
              </span>
              <span className="rounded-full bg-[#f4f4f7] px-3 py-1 text-xs font-medium text-[#2b2b2b]">
                {extension.zone}
              </span>
              {extension.pantry && (
                <span className="rounded-full bg-[#d5ffcf] px-3 py-1 text-xs font-medium text-[#125e07]">
                  Pantry & E-Catering
                </span>
              )}
            </div>
            <h2 className="mt-2.5 text-2xl sm:text-3xl font-medium tracking-[-0.02em] text-[#171717]">
              {train.name}
            </h2>
          </div>

          {/* Running Days */}
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="text-xs font-medium text-[#8b8b8b] mr-1">Runs on:</span>
            {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day) => {
              const active = extension.runningDays.includes(day);
              return (
                <span
                  key={day}
                  className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                    active ? "bg-black text-white" : "bg-[#f4f4f7] text-[#8b8b8b]"
                  }`}
                >
                  {day}
                </span>
              );
            })}
          </div>
        </div>

        {/* Route Timeline Bar */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 rounded-[20px] bg-[#f4f4f7] p-5 items-center">
          <div>
            <p className="text-2xl font-bold text-[#171717]">{train.departureTime}</p>
            <p className="text-base font-medium text-[#2b2b2b]">
              {train.fromStation} ({train.fromCode})
            </p>
            <p className="text-xs text-[#8b8b8b]">{selectedDateLabel}</p>
          </div>

          <div className="flex flex-col items-start sm:items-center gap-1">
            <span className="text-xs font-medium text-[#8b8b8b]">{train.duration} journey</span>
            <div className="flex items-center gap-2 w-full max-w-[220px]">
              <span className="h-2 w-2 rounded-full bg-[#0072ed]" />
              <span className="h-px flex-1 bg-[#dadada]" />
              <span className="h-2 w-2 rounded-full bg-[#125e07]" />
            </div>
            <span className="text-xs font-medium text-[#125e07]">
              {extension.haltingStations.length} stations on route
            </span>
          </div>

          <div className="sm:text-right">
            <p className="text-2xl font-bold text-[#171717]">{train.arrivalTime}</p>
            <p className="text-base font-medium text-[#2b2b2b]">
              {train.toStation} ({train.toCode})
            </p>
            <p className="text-xs text-[#8b8b8b]">{train.arrivalDate}</p>
          </div>
        </div>

        {/* Quota & Class Selector */}
        <div className="flex flex-col gap-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-col gap-2">
              <span className="text-xs font-medium uppercase tracking-wider text-[#8b8b8b]">
                Booking Quota
              </span>
              <SlidingPillTabs
                variant="track"
                ariaLabel="Train quota selection"
                value={quota}
                onChange={setQuota}
                options={[
                  { value: "GN", label: "General" },
                  { value: "TATKAL", label: "Tatkal" },
                  { value: "LADIES", label: "Ladies" },
                  { value: "SR", label: "Senior Citizen" },
                ]}
              />
            </div>

            <div className="flex items-center gap-3 rounded-[43px] bg-[#f4f4f7] px-4 py-2">
              <span className="text-sm font-medium text-[#2b2b2b]">Passengers</span>
              <button
                type="button"
                aria-label="Decrease passengers"
                onClick={() => setTravellers((t) => Math.max(1, t - 1))}
                className="h-8 w-8 rounded-full bg-white text-sm font-bold cursor-pointer"
              >
                −
              </button>
              <span className="w-6 text-center text-sm font-bold">{travellers}</span>
              <button
                type="button"
                aria-label="Increase passengers"
                onClick={() => setTravellers((t) => Math.min(6, t + 1))}
                className="h-8 w-8 rounded-full bg-white text-sm font-bold cursor-pointer"
              >
                +
              </button>
            </div>
          </div>

          {/* Class Availability Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-3">
            {train.classes.map((cls) => {
              const isSelected = cls.code === selectedClass.code;
              const effectivePrice =
                cls.price + (quota === "TATKAL" ? (cls.isAC ? 350 : 125) : 0);
              return (
                <button
                  key={cls.code}
                  type="button"
                  onClick={() => setSelectedClassCode(cls.code)}
                  className={`flex flex-col items-start justify-between gap-2 rounded-[16px] border p-3.5 text-left transition-all cursor-pointer ${
                    isSelected
                      ? "border-[#0072ed] bg-[#deefff] ring-2 ring-[#0072ed]/25"
                      : "border-[#2fc21a] bg-[#f0ffee] hover:scale-[1.02]"
                  }`}
                >
                  <div className="flex w-full items-center justify-between text-sm font-bold text-[#171717]">
                    <span>{cls.code}</span>
                    <span>₹{effectivePrice}</span>
                  </div>
                  <p className="text-base font-medium text-[#125e07]">{cls.availability}</p>
                  <span className="rounded-full bg-white/80 px-2.5 py-0.5 text-[11px] font-medium text-[#125e07]">
                    {cls.status}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Date Strip */}
        <div className="flex items-center overflow-x-auto no-scrollbar pb-1">
          <SlidingPillTabs
            ariaLabel="Journey date"
            size="date"
            pillTone="black"
            className="gap-2"
            buttonClassName="!min-w-[92px] !rounded-[20px] !px-3 !py-2.5"
            value={String(selectedDay)}
            onChange={(val) => setSelectedDay(Number(val))}
            options={SEARCH_DATES.slice(0, 8).map((d) => ({
              value: String(d.day),
              label: (
                <span className="flex flex-col items-center">
                  <span className="text-xs opacity-75">{d.weekday}</span>
                  <span className="text-sm font-medium">{d.day} Jun</span>
                </span>
              ),
            }))}
          />
        </div>

        {/* Bottom CTA */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-t border-[#ececec] pt-5">
          <div>
            <p className="text-xs font-medium text-[#8b8b8b]">
              Selected: {selectedClass.code} • {quota} Quota • {travellers}{" "}
              {travellers === 1 ? "Passenger" : "Passengers"}
            </p>
            <p className="text-2xl font-bold text-[#171717]">
              ₹{(unitPrice * travellers).toLocaleString("en-IN")}{" "}
              <span className="text-xs font-medium text-[#125e07]">
                + ₹0 cancellation fee
              </span>
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              href={`/services/running-status?train=${train.number}`}
              className="inline-flex h-12 items-center rounded-[43px] bg-[#f4f4f7] px-5 text-sm font-medium text-[#171717] hover:bg-[#e5e5ea] transition-colors"
            >
              Live Running Status
            </Link>
            <button
              type="button"
              onClick={handleProceedToBooking}
              className="inline-flex h-12 items-center rounded-[43px] bg-[#0072ed] px-7 text-base font-medium text-white pill-gloss-shadow hover:bg-[#0062cc] transition-colors cursor-pointer"
            >
              Book {selectedClass.code} Tickets →
            </button>
          </div>
        </div>
      </section>

      {/* Route Halts Table + Coach Position & Amenities */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <section className="lg:col-span-8 rounded-[24px] bg-white p-5 sm:p-6 flex flex-col gap-4">
          <div className="flex items-center justify-between gap-3">
            <h3 className="text-xl font-medium text-[#171717]">
              Route & Station Schedule ({extension.haltingStations.length} Stops)
            </h3>
            <span className="text-xs font-medium text-[#125e07] bg-[#d5ffcf] rounded-full px-3 py-1">
              Currently at {extension.liveStatus.currentStationName}
            </span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#ececec] text-xs uppercase text-[#8b8b8b]">
                  <th className="py-3 pr-4">Station</th>
                  <th className="py-3 pr-4">Arrives</th>
                  <th className="py-3 pr-4">Departs</th>
                  <th className="py-3 pr-4">Halt</th>
                  <th className="py-3 pr-4">Dist</th>
                  <th className="py-3">PF</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#f4f4f7] text-sm">
                {extension.haltingStations.map((st) => (
                  <tr key={st.code}>
                    <td className="py-3 pr-4">
                      <span className="font-medium text-[#171717]">{st.name}</span>{" "}
                      <span className="text-xs text-[#8b8b8b]">({st.code})</span>
                    </td>
                    <td className="py-3 pr-4 text-[#2b2b2b]">{st.arrival}</td>
                    <td className="py-3 pr-4 font-medium text-[#171717]">{st.departure}</td>
                    <td className="py-3 pr-4 text-[#8b8b8b]">{st.halt}</td>
                    <td className="py-3 pr-4 text-[#555555]">{st.distanceKm} km</td>
                    <td className="py-3 font-medium text-[#0072ed]">PF {st.platform}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <aside className="lg:col-span-4 rounded-[24px] bg-white p-5 sm:p-6 flex flex-col gap-5">
          <div>
            <h3 className="text-lg font-medium text-[#171717]">Coach Composition</h3>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {extension.coaches.map((c, idx) => (
                <span
                  key={`${c}-${idx}`}
                  className={`rounded-lg px-2.5 py-1.5 text-xs font-bold ${
                    c === "ENG"
                      ? "bg-black text-white"
                      : c.startsWith("A") || c.startsWith("H") || c.startsWith("B") || c.startsWith("C") || c.startsWith("E")
                        ? "bg-[#deefff] text-[#0072ed]"
                        : "bg-[#f4f4f7] text-[#2b2b2b]"
                  }`}
                >
                  {c}
                </span>
              ))}
            </div>
          </div>

          <div className="border-t border-[#ececec] pt-4">
            <h3 className="text-lg font-medium text-[#171717]">Onboard Amenities</h3>
            <ul className="mt-3 flex flex-col gap-2 text-sm text-[#2b2b2b]">
              {extension.amenities.map((am) => (
                <li key={am} className="flex items-center gap-2">
                  <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#d5ffcf] text-xs font-bold text-[#125e07]">
                    ✓
                  </span>
                  <span>{am}</span>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
}
