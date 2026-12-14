"use client";

import Link from "next/link";
import { usePlatformStore } from "@/lib/platformStore";
import { PortalPageShell } from "@/components/PortalPageShell";

export default function TatkalPage() {
  const { store } = usePlatformStore();
  const tatkalTrains = store.admin.trains.filter((t) =>
    t.classes.some((c) => c.hasTatkal)
  );

  return (
    <PortalPageShell
      activeMode="trains"
      eyebrow="Priority Last-Minute Quota"
      title="Tatkal Express Reservation"
      subtitle="AC Tatkal opens at 10:00 AM IST • Non-AC Sleeper Tatkal opens at 11:00 AM IST daily."
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Quick Services", href: "/services" },
        { label: "Tatkal Booking" },
      ]}
    >
      {/* Timing Rules & Saved Passenger Readiness */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="rounded-[24px] bg-white p-5 border border-[#2fc21a]/40">
          <span className="rounded-full bg-[#d5ffcf] px-3 py-1 text-xs font-bold text-[#125e07]">
            10:00 AM IST
          </span>
          <h2 className="mt-3 text-lg font-medium text-[#171717]">AC Classes Window</h2>
          <p className="text-sm text-[#555555] mt-1">
            Covers 3E, 3A, 2A, CC & EC coaches one day prior to train origin date.
          </p>
        </div>

        <div className="rounded-[24px] bg-white p-5">
          <span className="rounded-full bg-[#deefff] px-3 py-1 text-xs font-bold text-[#0072ed]">
            11:00 AM IST
          </span>
          <h2 className="mt-3 text-lg font-medium text-[#171717]">Non-AC Sleeper (SL)</h2>
          <p className="text-sm text-[#555555] mt-1">
            Flat ₹125 Tatkal charge with saved master passengers ready for 1-click fill.
          </p>
        </div>

        <div className="rounded-[24px] bg-white p-5 flex flex-col justify-between gap-2">
          <div>
            <span className="rounded-full bg-black px-3 py-1 text-xs font-bold text-white">
              Fast Checkout Ready
            </span>
            <h2 className="mt-3 text-lg font-medium text-[#171717]">
              {store.savedPassengers.length} Master Travellers Saved
            </h2>
          </div>
          <Link href="/profile?tab=passengers" className="text-sm font-medium text-[#0072ed] hover:underline">
            Edit Saved Travellers →
          </Link>
        </div>
      </div>

      {/* Tatkal Trains List */}
      <div className="flex flex-col gap-3">
        {tatkalTrains.map((train) => (
          <article key={train.id} className="rounded-[24px] bg-white p-5 sm:p-6 flex flex-col gap-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-xl font-medium text-[#171717]">{train.name}</h3>
              <p className="text-sm text-[#555555]">
                {train.fromStation} ({train.departureTime}) → {train.toStation} ({train.arrivalTime})
              </p>
            </div>

            <div className="flex items-stretch gap-3 overflow-x-auto no-scrollbar pb-1">
              {train.classes
                .filter((c) => c.hasTatkal)
                .map((cls) => {
                  const tatkalFare = cls.price + (cls.isAC ? 350 : 125);
                  return (
                    <Link
                      key={cls.code}
                      href={`/trains/${train.id}?class=${cls.code}&quota=TATKAL`}
                      className="flex min-w-[155px] shrink-0 flex-col gap-2 rounded-[14px] border border-[#2fc21a] bg-[#f0ffee] p-3.5 hover:scale-[1.02] transition-transform"
                    >
                      <div className="flex justify-between text-sm font-bold text-[#171717]">
                        <span>{cls.code} • TQ</span>
                        <span>₹{tatkalFare}</span>
                      </div>
                      <p className="text-base font-bold text-[#125e07]">AVL 18 (Tatkal)</p>
                      <span className="text-xs font-medium text-[#0072ed]">Book Tatkal →</span>
                    </Link>
                  );
                })}
            </div>
          </article>
        ))}
      </div>
    </PortalPageShell>
  );
}
