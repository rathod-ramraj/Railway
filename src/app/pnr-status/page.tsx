"use client";

import { useState } from "react";
import Link from "next/link";
import { usePlatformStore } from "@/lib/platformStore";
import { downloadBookingTicketPdf } from "@/lib/ticketPdf";
import { PortalPageShell } from "@/components/PortalPageShell";
import { SlidingPillTabs } from "@/components/SlidingPillTabs";

export default function PnrStatusPage() {
  const { store } = usePlatformStore();
  const [pnrInput, setPnrInput] = useState("2418956320");
  const [searchedPnr, setSearchedPnr] = useState("2418956320");
  const [errorMsg, setErrorMsg] = useState("");

  const match = store.bookings.find(
    (b) =>
      b.pnr.toUpperCase() === searchedPnr.toUpperCase() ||
      b.id.toUpperCase() === searchedPnr.toUpperCase()
  );

  const handleCheck = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = pnrInput.trim();
    if (clean.length < 6) {
      setErrorMsg("Enter a valid 10-digit PNR number or Booking ID.");
      return;
    }
    setErrorMsg("");
    setSearchedPnr(clean);
  };

  return (
    <PortalPageShell
      activeMode="trains"
      eyebrow="Live Confirmation Prediction"
      title="Check PNR Status"
      subtitle="Enter any 10-digit IRCTC PNR (including tickets you just booked in demo mode)."
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Quick Services", href: "/services" },
        { label: "PNR Status" },
      ]}
    >
      <form
        onSubmit={handleCheck}
        className="rounded-[24px] bg-white p-5 sm:p-6 flex flex-col gap-4"
      >
        <div className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            aria-label="Enter PNR number"
            value={pnrInput}
            onChange={(e) => setPnrInput(e.target.value)}
            placeholder="e.g. 2418956320"
            className="flex-1 rounded-[18px] bg-[#f4f4f7] px-4 py-3 text-base font-medium text-[#171717]"
          />
          <button
            type="submit"
            className="h-12 sm:h-[52px] rounded-[43px] bg-[#0072ed] px-7 text-base font-medium text-white pill-gloss-shadow hover:bg-[#0062cc] cursor-pointer"
          >
            Check PNR Status
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="text-[#8b8b8b] font-medium">Quick check stored PNRs:</span>
          <div className="overflow-x-auto no-scrollbar max-w-full">
            <SlidingPillTabs
              ariaLabel="Quick select PNR"
              size="sm"
              pillTone="blue"
              value={searchedPnr}
              onChange={(pnr) => {
                setPnrInput(pnr);
                setSearchedPnr(pnr);
                setErrorMsg("");
              }}
              options={store.bookings.slice(0, 5).map((b) => ({
                value: b.pnr,
                label: b.pnr,
              }))}
            />
          </div>
        </div>
      </form>

      {errorMsg && (
        <div role="alert" className="rounded-[18px] bg-red-50 border border-red-200 px-5 py-3 text-sm text-red-700">
          {errorMsg}
        </div>
      )}

      {match ? (
        <section className="rounded-[24px] md:rounded-[32px] bg-white p-6 sm:p-8 flex flex-col gap-5">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#ececec] pb-4">
            <div>
              <p className="text-xs font-bold uppercase text-[#0072ed]">
                PNR {match.pnr} • Chart Status: Prepared
              </p>
              <h2 className="mt-1 text-2xl font-medium text-[#171717]">{match.title}</h2>
              <p className="text-sm text-[#555555]">
                {match.from} ({match.departureTime}) → {match.to} ({match.arrivalTime}) •{" "}
                {match.dateLabel}
              </p>
            </div>
            <span
              className={`rounded-full px-4 py-1.5 text-sm font-bold ${
                match.status === "Cancelled"
                  ? "bg-red-100 text-red-700"
                  : "bg-[#d5ffcf] text-[#125e07]"
              }`}
            >
              {match.status}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {match.passengers.map((p, idx) => (
              <div key={idx} className="rounded-[18px] border border-[#2fc21a] bg-[#f0ffee] p-4">
                <p className="text-xs text-[#125e07] font-medium">Passenger {idx + 1}</p>
                <p className="text-base font-bold text-[#171717] mt-0.5">{p.name}</p>
                <p className="text-sm font-bold text-[#125e07] mt-1">{p.seatAssignment}</p>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => downloadBookingTicketPdf(match)}
              className="h-11 rounded-[43px] bg-[#0072ed] px-5 text-sm font-medium text-white pill-gloss-shadow cursor-pointer"
            >
              Download PDF Slip
            </button>
            <Link
              href={`/services/order-food?pnr=${encodeURIComponent(match.pnr)}`}
              className="inline-flex h-11 items-center rounded-[43px] bg-[#f4f4f7] px-5 text-sm font-medium text-[#171717] hover:bg-black hover:text-white transition-colors"
            >
              Order Food on This PNR
            </Link>
            <Link
              href={`/booking/cancellation?pnr=${encodeURIComponent(match.pnr)}`}
              className="inline-flex h-11 items-center rounded-[43px] border border-red-200 bg-red-50 px-5 text-sm font-medium text-red-700"
            >
              Cancel Ticket
            </Link>
          </div>
        </section>
      ) : (
        <div className="rounded-[24px] bg-white p-8 text-center">
          <p className="text-lg font-medium text-[#171717]">
            PNR {searchedPnr} is not in current demo records.
          </p>
          <p className="text-sm text-[#8b8b8b] mt-1">
            Try <span className="font-bold text-[#171717]">2418956320</span> or complete a new demo booking to generate a live PNR.
          </p>
        </div>
      )}
    </PortalPageShell>
  );
}
