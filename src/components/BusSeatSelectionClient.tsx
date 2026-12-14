"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { BUS_LISTINGS, type BusSeatSpec } from "@/data/platformData";
import { setCheckoutDraft, usePlatformStore } from "@/lib/platformStore";
import { BookingStepper } from "@/components/BookingFlowComponents";
import { SlidingPillTabs } from "@/components/SlidingPillTabs";

export function BusSeatSelectionClient({ busId }: { busId: string }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { store } = usePlatformStore();

  const bus = BUS_LISTINGS.find((b) => b.id === busId) || BUS_LISTINGS[0];
  const dateLabel = searchParams.get("date") || "Sat, 13 June 2026";

  const [deck, setDeck] = useState<"lower" | "upper">("lower");
  const [selectedSeatIds, setSelectedSeatIds] = useState<string[]>([]);
  const [boardingPoint, setBoardingPoint] = useState(bus.boardingPoints[0]);
  const [droppingPoint, setDroppingPoint] = useState(bus.droppingPoints[0]);
  const [errorMsg, setErrorMsg] = useState("");

  const deckSeats = bus.seats.filter((s) => s.deck === deck);

  const toggleSeat = (seat: BusSeatSpec) => {
    if (seat.status === "booked") return;
    setErrorMsg("");
    setSelectedSeatIds((prev) => {
      if (prev.includes(seat.id)) return prev.filter((id) => id !== seat.id);
      if (prev.length >= 6) {
        setErrorMsg("Maximum 6 seats per bus booking.");
        return prev;
      }
      return [...prev, seat.id];
    });
  };

  const selectedObjects = bus.seats.filter((s) => selectedSeatIds.includes(s.id));
  const totalFare = selectedObjects.reduce((sum, s) => sum + s.price, 0);
  const avgPrice =
    selectedObjects.length > 0 ? Math.round(totalFare / selectedObjects.length) : bus.price;

  const handleProceed = () => {
    if (selectedSeatIds.length === 0) {
      setErrorMsg("Select at least 1 seat from the bus layout to proceed.");
      return;
    }

    setCheckoutDraft({
      mode: "bus",
      itemId: bus.id,
      title: `${bus.operator} • ${bus.busType}`,
      subtitle: `${bus.fromCity} (${bus.departureTime}) → ${bus.toCity} (${bus.arrivalTime})`,
      from: bus.fromCity,
      to: bus.toCity,
      dateLabel,
      departureTime: bus.departureTime,
      arrivalTime: bus.arrivalTime,
      classOrRoom: `Seats: ${selectedSeatIds.join(", ")}`,
      quotaOrPolicy: `${selectedSeatIds.length} Seat(s) • IRCTC Assured`,
      unitPrice: avgPrice,
      travellerCount: selectedSeatIds.length,
      selectedSeats: selectedSeatIds,
      boardingPoint,
      droppingPoint,
      passengers: [],
      contactEmail: store.user?.email || "ram.rathod@irctc-demo.in",
      contactPhone: store.user?.phone || "9876543210",
      addZeroCancellation: true,
    });
    router.push("/bus/booking/passengers");
  };

  return (
    <div className="flex flex-col gap-6">
      <BookingStepper activeStep={1} steps={["Select Seats & Boarding", "Passenger Info", "Payment & M-Ticket"]} />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Interactive Seat Map */}
        <section className="lg:col-span-7 rounded-[24px] bg-white p-5 sm:p-6 flex flex-col gap-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-xl font-medium text-[#171717]">{bus.operator}</h2>
              <p className="text-xs text-[#8b8b8b]">
                {bus.busType} • {bus.fromCity} → {bus.toCity}
              </p>
            </div>

            <SlidingPillTabs
              variant="track"
              ariaLabel="Bus deck selection"
              value={deck}
              onChange={setDeck}
              options={[
                { value: "lower", label: "Lower Deck" },
                { value: "upper", label: "Upper Deck" },
              ]}
            />
          </div>

          {/* Legend */}
          <div className="flex flex-wrap gap-4 text-xs font-medium text-[#555555]">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-4 w-4 rounded border border-[#2fc21a] bg-[#f0ffee]" /> Available
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-4 w-4 rounded bg-[#0072ed]" /> Selected
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-4 w-4 rounded border border-pink-400 bg-pink-50" /> Female Reserved
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-4 w-4 rounded bg-[#e5e5e5]" /> Booked
            </span>
          </div>

          {/* 2+1 Sleeper Grid */}
          <div className="rounded-[24px] bg-[#f4f4f7] p-5">
            <div className="mb-3 flex items-center justify-between text-xs uppercase tracking-wider text-[#8b8b8b]">
              <span>{deck === "lower" ? "Lower Deck Sleeper" : "Upper Deck Sleeper"}</span>
              <span>Front / Driver →</span>
            </div>
            <div className="grid grid-cols-3 gap-3 max-w-[420px] mx-auto">
              {deckSeats.map((seat) => {
                const isSelected = selectedSeatIds.includes(seat.id);
                const isBooked = seat.status === "booked";
                const isFemale = seat.status === "female";
                return (
                  <button
                    key={seat.id}
                    type="button"
                    disabled={isBooked}
                    onClick={() => toggleSeat(seat)}
                    aria-pressed={isSelected}
                    className={`flex h-16 flex-col items-center justify-center rounded-[14px] border text-xs font-bold transition-all ${
                      isBooked
                        ? "border-transparent bg-[#e5e5e5] text-[#8b8b8b] cursor-not-allowed"
                        : isSelected
                          ? "border-[#0072ed] bg-[#0072ed] text-white pill-gloss-shadow scale-[1.03] cursor-pointer"
                          : isFemale
                            ? "border-pink-400 bg-pink-50 text-pink-800 hover:scale-[1.02] cursor-pointer"
                            : "border-[#2fc21a] bg-[#f0ffee] text-[#125e07] hover:scale-[1.02] cursor-pointer"
                    }`}
                  >
                    <span>{seat.id}</span>
                    <span className="text-[11px] font-medium opacity-85">
                      {isBooked ? "Sold" : `₹${seat.price}`}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Boarding / Dropping + Summary */}
        <aside className="lg:col-span-5 rounded-[24px] bg-white p-5 sm:p-6 flex flex-col gap-4">
          <h3 className="text-lg font-medium text-[#171717]">Boarding & Dropping Points</h3>

          <div>
            <label className="block text-[13px] font-medium text-[#8b8b8b] mb-1">
              Boarding Point
            </label>
            <select
              value={boardingPoint}
              onChange={(e) => setBoardingPoint(e.target.value)}
              className="w-full rounded-[16px] bg-[#f4f4f7] px-4 py-3 text-sm font-medium"
            >
              {bus.boardingPoints.map((bp) => (
                <option key={bp} value={bp}>{bp}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-[13px] font-medium text-[#8b8b8b] mb-1">
              Dropping Point
            </label>
            <select
              value={droppingPoint}
              onChange={(e) => setDroppingPoint(e.target.value)}
              className="w-full rounded-[16px] bg-[#f4f4f7] px-4 py-3 text-sm font-medium"
            >
              {bus.droppingPoints.map((dp) => (
                <option key={dp} value={dp}>{dp}</option>
              ))}
            </select>
          </div>

          <div className="rounded-[18px] bg-[#f4f4f7] p-4 flex flex-col gap-2 text-sm">
            <div className="flex justify-between">
              <span className="text-[#8b8b8b]">Selected Seats</span>
              <span className="font-bold text-[#0072ed]">
                {selectedSeatIds.length > 0 ? selectedSeatIds.join(", ") : "None selected"}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#8b8b8b]">Total Base Fare</span>
              <span className="text-lg font-bold text-[#171717]">
                ₹{totalFare.toLocaleString("en-IN")}
              </span>
            </div>
          </div>

          {errorMsg && (
            <div role="alert" className="rounded-[14px] bg-red-50 border border-red-200 px-4 py-2.5 text-xs font-medium text-red-700">
              {errorMsg}
            </div>
          )}

          <button
            type="button"
            onClick={handleProceed}
            className="h-12 w-full rounded-[43px] bg-[#0072ed] text-base font-medium text-white pill-gloss-shadow hover:bg-[#0062cc] cursor-pointer"
          >
            Continue to Passenger Details →
          </button>
        </aside>
      </div>
    </div>
  );
}
