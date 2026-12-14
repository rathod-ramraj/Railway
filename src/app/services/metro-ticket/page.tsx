"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { METRO_NETWORKS } from "@/data/platformData";
import {
  createPlatformBooking,
  generatePrefixedBookingId,
  usePlatformStore,
} from "@/lib/platformStore";
import { PortalPageShell } from "@/components/PortalPageShell";

export default function MetroTicketPage() {
  const router = useRouter();
  const { store } = usePlatformStore();

  const [networkId, setNetworkId] = useState(METRO_NETWORKS[0].id);
  const network = METRO_NETWORKS.find((n) => n.id === networkId) || METRO_NETWORKS[0];

  const [fromIdx, setFromIdx] = useState(0);
  const [toIdx, setToIdx] = useState(2);
  const [ticketsCount, setTicketsCount] = useState(1);
  const [passengerName, setPassengerName] = useState(store.user?.fullName || "Rathod Ram");
  const [paymentMethod, setPaymentMethod] = useState("UPI");
  const [errorMsg, setErrorMsg] = useState("");

  const hops = Math.max(1, Math.abs(toIdx - fromIdx));
  const unitFare = network.baseFare + (hops - 1) * network.perHopFare;
  const totalFare = unitFare * ticketsCount;

  const handleBookMetro = (e: React.FormEvent) => {
    e.preventDefault();
    if (fromIdx === toIdx) {
      setErrorMsg("Origin and destination metro stations cannot be the same.");
      return;
    }
    if (passengerName.trim().length < 2) {
      setErrorMsg("Enter passenger name for QR metro pass.");
      return;
    }

    const id = generatePrefixedBookingId("MTR");
    createPlatformBooking({
      id,
      pnr: id,
      mode: "metro",
      title: `${network.name} QR Pass`,
      subtitle: `${network.stations[fromIdx]} → ${network.stations[toIdx]}`,
      from: network.stations[fromIdx],
      to: network.stations[toIdx],
      dateLabel: "Valid Today (Single Journey QR)",
      departureTime: "Instant QR",
      arrivalTime: `${hops * 4} mins est.`,
      classOrRoom: `${ticketsCount} ${ticketsCount === 1 ? "Pass" : "Passes"}`,
      quotaOrPolicy: "Contactless AFC Gate QR",
      passengers: [
        {
          name: passengerName.trim(),
          age: 26,
          gender: "Male",
          berthPreference: "No Preference",
          seatAssignment: `QR Token #${id.slice(-4)}`,
          status: "Confirmed",
        },
      ],
      baseFare: totalFare,
      taxesAndFees: 0,
      discount: 0,
      totalPaid: totalFare,
      paymentMethod,
      contactEmail: store.user?.email || "ram.rathod@irctc-demo.in",
      contactPhone: store.user?.phone || "9876543210",
      status: "Confirmed",
      bookedAt: new Date().toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }),
    });
    router.push(`/my-bookings/${id}`);
  };

  return (
    <PortalPageShell
      activeMode="trains"
      eyebrow="Contactless Urban Transit"
      title="Book QR Metro Tickets"
      subtitle="Skip ticket queues across Delhi, Mumbai, Ahmedabad & Bengaluru Metro networks."
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Quick Services", href: "/services" },
        { label: "Metro Ticket" },
      ]}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <form onSubmit={handleBookMetro} className="lg:col-span-8 rounded-[24px] bg-white p-6 flex flex-col gap-5">
          <div>
            <p className="text-[13px] font-medium text-[#8b8b8b] mb-2">Choose Metro Network</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {METRO_NETWORKS.map((net) => {
                const active = net.id === network.id;
                return (
                  <button
                    key={net.id}
                    type="button"
                    onClick={() => {
                      setNetworkId(net.id);
                      setFromIdx(0);
                      setToIdx(Math.min(2, net.stations.length - 1));
                      setErrorMsg("");
                    }}
                    className={`rounded-[18px] border p-4 text-left transition-colors cursor-pointer ${
                      active
                        ? "border-[#0072ed] bg-[#f0f7fe]"
                        : "border-[#ececec] bg-[#f4f4f7] hover:border-black/30"
                    }`}
                  >
                    <p className="font-bold text-[#171717]">{net.name}</p>
                    <p className="text-xs text-[#555555] mt-0.5">{net.lines.join(" • ")}</p>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[13px] font-medium text-[#8b8b8b] mb-1">From Station</label>
              <select
                value={fromIdx}
                onChange={(e) => setFromIdx(Number(e.target.value))}
                className="w-full rounded-[16px] bg-[#f4f4f7] px-4 py-3 text-sm font-medium"
              >
                {network.stations.map((st, idx) => (
                  <option key={st} value={idx}>{st}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-[13px] font-medium text-[#8b8b8b] mb-1">To Station</label>
              <select
                value={toIdx}
                onChange={(e) => setToIdx(Number(e.target.value))}
                className="w-full rounded-[16px] bg-[#f4f4f7] px-4 py-3 text-sm font-medium"
              >
                {network.stations.map((st, idx) => (
                  <option key={st} value={idx}>{st}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-[13px] font-medium text-[#8b8b8b] mb-1">Passenger Name</label>
              <input
                type="text"
                required
                value={passengerName}
                onChange={(e) => setPassengerName(e.target.value)}
                className="w-full rounded-[16px] bg-[#f4f4f7] px-4 py-3 text-sm font-medium"
              />
            </div>
            <div>
              <label className="block text-[13px] font-medium text-[#8b8b8b] mb-1">Tickets & Payment</label>
              <div className="flex gap-2">
                <select
                  value={ticketsCount}
                  onChange={(e) => setTicketsCount(Number(e.target.value))}
                  className="w-24 rounded-[16px] bg-[#f4f4f7] px-3 py-3 text-sm font-medium"
                >
                  {[1, 2, 3, 4, 5, 6].map((n) => (
                    <option key={n} value={n}>{n} QR</option>
                  ))}
                </select>
                <select
                  value={paymentMethod}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                  className="flex-1 rounded-[16px] bg-[#f4f4f7] px-3 py-3 text-sm font-medium"
                >
                  <option value="UPI">UPI</option>
                  <option value="IRCTC E-Wallet">E-Wallet</option>
                  <option value="Debit Card">Card</option>
                </select>
              </div>
            </div>
          </div>

          {errorMsg && (
            <div role="alert" className="rounded-[14px] bg-red-50 border border-red-200 px-4 py-2.5 text-xs font-medium text-red-700">
              {errorMsg}
            </div>
          )}

          <button
            type="submit"
            className="h-12 rounded-[43px] bg-[#0072ed] text-base font-medium text-white pill-gloss-shadow hover:bg-[#0062cc] cursor-pointer"
          >
            Pay ₹{totalFare} & Generate QR Pass
          </button>
        </form>

        <aside className="lg:col-span-4 rounded-[24px] bg-white p-6 flex flex-col gap-4">
          <span className="inline-flex w-fit rounded-full bg-[#d5ffcf] px-3 py-1 text-xs font-bold text-[#125e07]">
            Zero Convenience Fee
          </span>
          <h2 className="text-xl font-medium text-[#171717]">Metro Fare Summary</h2>
          <div className="rounded-[18px] bg-[#f4f4f7] p-4 flex flex-col gap-2 text-sm">
            <div className="flex justify-between">
              <span className="text-[#8b8b8b]">City</span>
              <span className="font-medium">{network.city}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#8b8b8b]">From</span>
              <span className="font-medium text-right">{network.stations[fromIdx]}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#8b8b8b]">To</span>
              <span className="font-medium text-right">{network.stations[toIdx]}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#8b8b8b]">Estimated Ride</span>
              <span className="font-medium">{hops * 4} mins ({hops} zones)</span>
            </div>
          </div>
          <div className="flex justify-between border-t border-[#ececec] pt-3 text-xl font-bold">
            <span>Total</span>
            <span>₹{totalFare}</span>
          </div>
        </aside>
      </div>
    </PortalPageShell>
  );
}
