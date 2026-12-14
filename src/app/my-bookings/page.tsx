"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { usePlatformStore } from "@/lib/platformStore";
import { downloadBookingTicketPdf } from "@/lib/ticketPdf";
import { PortalPageShell } from "@/components/PortalPageShell";
import { SlidingPillTabs } from "@/components/SlidingPillTabs";

export default function MyBookingsPage() {
  const { store, hydrated } = usePlatformStore();
  const [statusFilter, setStatusFilter] = useState<"all" | "Confirmed" | "Completed" | "Cancelled">("all");
  const [modeFilter, setModeFilter] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return store.bookings.filter((b) => {
      if (statusFilter !== "all" && b.status !== statusFilter) return false;
      if (modeFilter !== "all" && b.mode !== modeFilter) return false;
      if (
        q &&
        !b.pnr.toLowerCase().includes(q) &&
        !b.title.toLowerCase().includes(q) &&
        !b.from.toLowerCase().includes(q) &&
        !b.to.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [store.bookings, statusFilter, modeFilter, searchQuery]);

  return (
    <PortalPageShell
      eyebrow="Unified Trips History"
      title="My Bookings"
      subtitle="Manage all Trains, Flights, Bus, Metro, Food & Hotel bookings from one place."
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "My Bookings" },
      ]}
      headerRight={
        <Link
          href="/pnr-status"
          className="inline-flex h-11 items-center rounded-[43px] bg-white px-5 text-sm font-medium text-[#171717] hover:bg-black hover:text-white transition-colors"
        >
          Check PNR Status
        </Link>
      }
    >
      {/* Filters Bar */}
      <div className="rounded-[24px] bg-white p-4 sm:p-5 flex flex-col gap-3.5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3.5">
          <div className="overflow-x-auto no-scrollbar">
            <SlidingPillTabs
              variant="track"
              ariaLabel="Filter bookings by status"
              value={statusFilter}
              onChange={setStatusFilter}
              options={[
                { value: "all", label: `All (${store.bookings.length})` },
                { value: "Confirmed", label: "Upcoming" },
                { value: "Completed", label: "Completed" },
                { value: "Cancelled", label: "Cancelled" },
              ]}
            />
          </div>

          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search PNR, train, city..."
            className="h-11 w-full lg:w-72 rounded-[43px] bg-[#f4f4f7] px-4 text-sm font-medium text-[#171717]"
          />
        </div>

        <div className="overflow-x-auto no-scrollbar pb-0.5">
          <SlidingPillTabs
            variant="track"
            size="sm"
            pillTone="blue"
            ariaLabel="Filter bookings by transport mode"
            value={modeFilter}
            onChange={setModeFilter}
            options={[
              { value: "all", label: "All Modes" },
              { value: "trains", label: "Trains" },
              { value: "flights", label: "Flights" },
              { value: "bus", label: "Bus" },
              { value: "hotels", label: "Hotels" },
              { value: "metro", label: "Metro" },
              { value: "food", label: "Order Food" },
            ]}
          />
        </div>
      </div>

      {!hydrated ? (
        <div className="rounded-[24px] bg-white p-8 text-center text-sm text-[#8b8b8b]">
          Loading your trips...
        </div>
      ) : filtered.length === 0 ? (
        <div className="rounded-[24px] bg-white p-10 text-center flex flex-col items-center gap-3">
          <p className="text-lg font-medium text-[#171717]">No bookings match your filters.</p>
          <Link
            href="/"
            className="inline-flex h-11 items-center rounded-[43px] bg-[#0072ed] px-6 text-sm font-medium text-white pill-gloss-shadow"
          >
            Book Your Next Trip
          </Link>
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          {filtered.map((booking) => (
            <article
              key={booking.id}
              className="rounded-[24px] bg-white p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5"
            >
              <div className="flex flex-col gap-2 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-[#f4f4f7] px-3 py-1 text-xs font-bold uppercase text-[#2b2b2b]">
                    {booking.mode}
                  </span>
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-medium ${
                      booking.status === "Cancelled"
                        ? "bg-red-100 text-red-700"
                        : booking.status === "Completed"
                          ? "bg-[#deefff] text-[#0072ed]"
                          : "bg-[#d5ffcf] text-[#125e07]"
                    }`}
                  >
                    {booking.status}
                  </span>
                  <span className="text-xs font-medium text-[#8b8b8b]">
                    PNR / Ref: <strong className="text-[#171717]">{booking.pnr}</strong>
                  </span>
                </div>

                <h2 className="text-xl font-medium text-[#171717] truncate">{booking.title}</h2>
                <p className="text-sm text-[#555555]">
                  {booking.from} → {booking.to} • {booking.dateLabel} • {booking.passengers.length}{" "}
                  {booking.passengers.length === 1 ? "Traveller" : "Travellers"}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <div className="mr-2 text-left lg:text-right">
                  <p className="text-xs text-[#8b8b8b]">Total Paid</p>
                  <p className="text-xl font-bold text-[#171717]">
                    ₹{booking.totalPaid.toLocaleString("en-IN")}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => downloadBookingTicketPdf(booking)}
                  className="h-11 rounded-[43px] bg-[#f4f4f7] px-4 text-sm font-medium text-[#171717] hover:bg-black hover:text-white transition-colors cursor-pointer"
                >
                  PDF Ticket
                </button>
                <Link
                  href={`/my-bookings/${booking.id}`}
                  className="inline-flex h-11 items-center rounded-[43px] bg-[#0072ed] px-5 text-sm font-medium text-white pill-gloss-shadow hover:bg-[#0062cc] transition-colors"
                >
                  View Details
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </PortalPageShell>
  );
}
