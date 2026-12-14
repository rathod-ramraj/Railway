"use client";

import { Suspense, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  cancelPlatformBooking,
  usePlatformStore,
} from "@/lib/platformStore";
import { PortalPageShell } from "@/components/PortalPageShell";
import { SlidingPillTabs } from "@/components/SlidingPillTabs";

function CancellationContent() {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get("pnr") || searchParams.get("id") || "";
  const { store, hydrated } = usePlatformStore();

  const [pnrQuery, setPnrQuery] = useState(initialQuery);
  const [lookupKey, setLookupKey] = useState(initialQuery);
  const [customPassengerIndexes, setCustomPassengerIndexes] = useState<number[] | null>(null);
  const [reason, setReason] = useState("Change of travel plans");
  const [refundNotice, setRefundNotice] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState("");

  const selectedBooking = useMemo(() => {
    if (!hydrated || !lookupKey.trim()) return null;
    const clean = lookupKey.trim().toUpperCase();
    return (
      store.bookings.find(
        (b) => b.pnr.toUpperCase() === clean || b.id.toUpperCase() === clean
      ) || null
    );
  }, [hydrated, lookupKey, store.bookings]);

  const selectedPassengerIndexes = useMemo(() => {
    if (!selectedBooking) return [];
    if (customPassengerIndexes !== null) return customPassengerIndexes;
    return selectedBooking.passengers
      .map((p, idx) => (p.status === "Confirmed" ? idx : -1))
      .filter((idx) => idx >= 0);
  }, [selectedBooking, customPassengerIndexes]);

  const handleLookup = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    setRefundNotice(null);
    setCustomPassengerIndexes(null);
    const clean = pnrQuery.trim().toUpperCase();
    const match = store.bookings.find(
      (b) => b.pnr.toUpperCase() === clean || b.id.toUpperCase() === clean
    );
    if (!match) {
      setLookupKey("");
      setErrorMsg(`No booking found for PNR / ID "${pnrQuery}". Pick from active tickets below.`);
      return;
    }
    setLookupKey(pnrQuery.trim());
  };

  const toggleIndex = (idx: number) => {
    setCustomPassengerIndexes((prev) => {
      const base = prev ?? selectedPassengerIndexes;
      return base.includes(idx) ? base.filter((i) => i !== idx) : [...base, idx];
    });
  };

  const handleConfirmCancel = () => {
    if (!selectedBooking) return;
    if (selectedPassengerIndexes.length === 0) {
      setErrorMsg("Select at least one active passenger to cancel.");
      return;
    }
    const perHead = Math.round(
      selectedBooking.totalPaid / Math.max(1, selectedBooking.passengers.length)
    );
    const expectedRefund =
      selectedPassengerIndexes.length === selectedBooking.passengers.length
        ? selectedBooking.totalPaid
        : perHead * selectedPassengerIndexes.length;

    cancelPlatformBooking(selectedBooking.id, selectedPassengerIndexes);
    setCustomPassengerIndexes([]);
    setRefundNotice(
      `Cancelled successfully. Instant refund of ₹${expectedRefund.toLocaleString("en-IN")} credited to your IRCTC E-Wallet (Reason: ${reason}).`
    );
  };

  const activeBookings = store.bookings.filter((b) => b.status === "Confirmed");

  return (
    <div className="flex flex-col gap-6">
      {/* PNR Lookup Card */}
      <form
        onSubmit={handleLookup}
        className="rounded-[24px] bg-white p-5 sm:p-6 flex flex-col gap-4"
      >
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex-1">
            <label htmlFor="cancel-pnr" className="block text-[13px] font-medium text-[#8b8b8b] mb-1">
              Enter 10-Digit PNR or Booking Reference
            </label>
            <input
              id="cancel-pnr"
              type="text"
              required
              value={pnrQuery}
              onChange={(e) => setPnrQuery(e.target.value)}
              placeholder="e.g. 2418956320 or IRCTC-241895"
              className="w-full rounded-[18px] bg-[#f4f4f7] px-4 py-3 text-[15px] font-medium text-[#171717]"
            />
          </div>
          <div className="sm:self-end">
            <button
              type="submit"
              className="h-[50px] w-full sm:w-auto rounded-[43px] bg-[#0072ed] px-7 text-sm font-medium text-white pill-gloss-shadow hover:bg-[#0062cc] cursor-pointer"
            >
              Fetch Ticket Details
            </button>
          </div>
        </div>

        {activeBookings.length > 0 && (
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="font-medium text-[#8b8b8b]">Your active tickets:</span>
            <div className="overflow-x-auto no-scrollbar max-w-full">
              <SlidingPillTabs
                ariaLabel="Active tickets"
                size="sm"
                pillTone="blue"
                value={selectedBooking?.pnr || ""}
                onChange={(pnr) => {
                  setPnrQuery(pnr);
                  setLookupKey(pnr);
                  setRefundNotice(null);
                  setErrorMsg("");
                  setCustomPassengerIndexes(null);
                }}
                options={activeBookings.map((b) => ({
                  value: b.pnr,
                  label: `${b.pnr} (${b.title.split("(")[0].trim()})`,
                }))}
              />
            </div>
          </div>
        )}
      </form>

      {errorMsg && (
        <div role="alert" className="rounded-[20px] border border-red-300 bg-red-50 px-5 py-4 text-sm font-medium text-red-700">
          {errorMsg}
        </div>
      )}

      {refundNotice && (
        <div role="status" className="rounded-[20px] border border-[#2fc21a] bg-[#f0ffee] px-5 py-4 text-sm font-medium text-[#125e07] flex flex-wrap items-center justify-between gap-3">
          <span>{refundNotice}</span>
          <Link href="/profile?tab=wallet" className="underline font-bold">
            View Wallet Balance →
          </Link>
        </div>
      )}

      {selectedBooking && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <section className="lg:col-span-8 rounded-[24px] bg-white p-6 flex flex-col gap-5">
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#ececec] pb-4">
              <div>
                <p className="text-xs font-medium uppercase text-[#8b8b8b]">
                  PNR {selectedBooking.pnr} • {selectedBooking.dateLabel}
                </p>
                <h2 className="mt-1 text-xl font-medium text-[#171717]">
                  {selectedBooking.title}
                </h2>
                <p className="text-sm text-[#555555]">
                  {selectedBooking.from} → {selectedBooking.to}
                </p>
              </div>
              <span
                className={`rounded-full px-3.5 py-1 text-xs font-bold ${
                  selectedBooking.status === "Cancelled"
                    ? "bg-red-100 text-red-700"
                    : "bg-[#d5ffcf] text-[#125e07]"
                }`}
              >
                {selectedBooking.status}
              </span>
            </div>

            <div className="flex flex-col gap-3">
              <p className="text-sm font-medium text-[#171717]">
                Select passengers to cancel:
              </p>
              {selectedBooking.passengers.map((p, idx) => {
                const alreadyCancelled = p.status === "Cancelled";
                const checked = selectedPassengerIndexes.includes(idx);
                return (
                  <label
                    key={`${p.name}-${idx}`}
                    className={`flex items-center justify-between gap-3 rounded-[18px] border p-4 transition-colors ${
                      alreadyCancelled
                        ? "border-[#ececec] bg-[#f9f9fb] opacity-60 cursor-not-allowed"
                        : checked
                          ? "border-[#0072ed] bg-[#f0f7fe] cursor-pointer"
                          : "border-[#ececec] bg-white cursor-pointer"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <input
                        type="checkbox"
                        disabled={alreadyCancelled}
                        checked={checked}
                        onChange={() => toggleIndex(idx)}
                        className="h-4 w-4 accent-[#0072ed]"
                      />
                      <div>
                        <p className="font-medium text-[#171717]">
                          {p.name}{" "}
                          <span className="text-xs text-[#8b8b8b]">
                            ({p.age} yrs, {p.gender})
                          </span>
                        </p>
                        <p className="text-xs text-[#555555]">Allocation: {p.seatAssignment}</p>
                      </div>
                    </div>
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-medium ${
                        alreadyCancelled
                          ? "bg-red-100 text-red-700"
                          : "bg-[#d5ffcf] text-[#125e07]"
                      }`}
                    >
                      {p.status}
                    </span>
                  </label>
                );
              })}
            </div>

            {selectedBooking.status !== "Cancelled" && (
              <div className="flex flex-col gap-3 border-t border-[#ececec] pt-4">
                <label className="text-xs font-medium text-[#8b8b8b]">
                  Cancellation Reason
                </label>
                <select
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  className="rounded-[16px] bg-[#f4f4f7] px-4 py-3 text-sm font-medium text-[#171717]"
                >
                  <option value="Change of travel plans">Change of travel plans</option>
                  <option value="Booked alternative train">Booked alternative train</option>
                  <option value="Schedule conflict">Schedule conflict</option>
                  <option value="Weather or emergency">Weather or personal emergency</option>
                </select>
              </div>
            )}
          </section>

          <aside className="lg:col-span-4 rounded-[24px] bg-white p-6 flex flex-col gap-4">
            <h3 className="text-lg font-medium text-[#171717]">Refund Calculation</h3>
            <div className="rounded-[18px] bg-[#f0ffee] border border-[#2fc21a] p-4 text-sm text-[#125e07]">
              <p className="font-bold">₹0 Cancellation Assurance</p>
              <p className="text-xs mt-1">
                100% refundable prior to chart preparation. Credits instantaneously to E-Wallet.
              </p>
            </div>
            <div className="flex flex-col gap-2 text-sm">
              <div className="flex justify-between">
                <span className="text-[#555555]">Ticket Paid Value</span>
                <span className="font-medium">
                  ₹{selectedBooking.totalPaid.toLocaleString("en-IN")}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#555555]">Cancellation Fee</span>
                <span className="font-medium text-[#125e07]">₹0</span>
              </div>
              <div className="flex justify-between border-t border-[#ececec] pt-3 text-lg font-bold text-[#171717]">
                <span>Refundable Amount</span>
                <span>
                  ₹
                  {selectedBooking.status === "Cancelled"
                    ? (selectedBooking.refundAmount ?? selectedBooking.totalPaid).toLocaleString("en-IN")
                    : (
                        selectedPassengerIndexes.length === selectedBooking.passengers.length
                          ? selectedBooking.totalPaid
                          : Math.round(
                              (selectedBooking.totalPaid /
                                Math.max(1, selectedBooking.passengers.length)) *
                                selectedPassengerIndexes.length
                            )
                      ).toLocaleString("en-IN")}
                </span>
              </div>
            </div>

            {selectedBooking.status !== "Cancelled" ? (
              <button
                type="button"
                onClick={handleConfirmCancel}
                className="h-12 w-full rounded-[43px] bg-red-600 text-sm font-medium text-white hover:bg-red-700 transition-colors cursor-pointer"
              >
                Confirm Cancellation & Claim Refund
              </button>
            ) : (
              <Link
                href="/my-bookings"
                className="inline-flex h-12 w-full items-center justify-center rounded-[43px] bg-black text-sm font-medium text-white"
              >
                Back to My Bookings
              </Link>
            )}
          </aside>
        </div>
      )}
    </div>
  );
}

export default function BookingCancellationPage() {
  return (
    <PortalPageShell
      activeMode="trains"
      eyebrow="Instant Full Refund"
      title="Ticket Cancellation & Refund"
      subtitle="Cancel an entire ticket or individual passengers with ₹0 cancellation fee assurance."
      breadcrumbs={[
        { label: "My Bookings", href: "/my-bookings" },
        { label: "Cancellation" },
      ]}
    >
      <Suspense
        fallback={
          <div className="rounded-[24px] bg-white p-8 text-center text-sm text-[#8b8b8b]">
            Loading cancellation portal...
          </div>
        }
      >
        <CancellationContent />
      </Suspense>
    </PortalPageShell>
  );
}
