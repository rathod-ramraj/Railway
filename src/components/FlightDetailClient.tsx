"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { FLIGHT_LISTINGS } from "@/data/platformData";
import { setCheckoutDraft, usePlatformStore } from "@/lib/platformStore";
import { BookingStepper } from "@/components/BookingFlowComponents";

export function FlightDetailClient({ flightId }: { flightId: string }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { store } = usePlatformStore();

  const flight =
    FLIGHT_LISTINGS.find((f) => f.id === flightId) || FLIGHT_LISTINGS[0];
  const depDate = searchParams.get("dep") || "Sat, 20 June 2026";
  const [selectedTier, setSelectedTier] = useState<"Saver" | "Flexi" | "Business">("Flexi");
  const [travellers, setTravellers] = useState(1);

  const fare = flight.fares.find((f) => f.tier === selectedTier) || flight.fares[0];

  const handleBookFlight = () => {
    setCheckoutDraft({
      mode: "flights",
      itemId: flight.id,
      title: `${flight.airline} ${flight.flightNumber} • ${fare.tier}`,
      subtitle: `${flight.fromCity} (${flight.fromCode}) → ${flight.toCity} (${flight.toCode})`,
      from: `${flight.fromCode} ${flight.fromCity} (${flight.fromTerminal})`,
      to: `${flight.toCode} ${flight.toCity} (${flight.toTerminal})`,
      dateLabel: depDate,
      departureTime: flight.departureTime,
      arrivalTime: flight.arrivalTime,
      classOrRoom: `${fare.tier} • Check-in ${flight.baggageCheckin}`,
      quotaOrPolicy: fare.refundable ? "Refundable Fare" : "Saver Non-Refundable",
      unitPrice: fare.price,
      travellerCount: travellers,
      passengers: [],
      contactEmail: store.user?.email || "ram.rathod@irctc-demo.in",
      contactPhone: store.user?.phone || "9876543210",
      addZeroCancellation: true,
    });
    router.push("/flights/booking/passengers");
  };

  return (
    <div className="flex flex-col gap-6">
      <BookingStepper activeStep={1} steps={["Fare Selection", "Traveller Info", "Payment & E-Ticket"]} />

      <section className="rounded-[24px] md:rounded-[32px] bg-white p-6 sm:p-8 flex flex-col gap-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#ececec] pb-5">
          <div>
            <span className="rounded-full bg-[#d5ffcf] px-3 py-1 text-xs font-bold text-[#125e07]">
              {flight.stopLabel} • {flight.aircraft}
            </span>
            <h2 className="mt-2 text-2xl sm:text-3xl font-medium text-[#171717]">
              {flight.airline} {flight.flightNumber}
            </h2>
            <p className="text-sm text-[#555555]">
              {flight.fromCity} ({flight.fromTerminal}) → {flight.toCity} ({flight.toTerminal}) • {depDate}
            </p>
          </div>

          <div className="flex items-center gap-3 rounded-[43px] bg-[#f4f4f7] px-4 py-2">
            <span className="text-sm font-medium">Travellers</span>
            <button
              type="button"
              onClick={() => setTravellers((t) => Math.max(1, t - 1))}
              className="h-8 w-8 rounded-full bg-white text-sm font-bold cursor-pointer"
            >
              −
            </button>
            <span className="w-5 text-center font-bold">{travellers}</span>
            <button
              type="button"
              onClick={() => setTravellers((t) => Math.min(6, t + 1))}
              className="h-8 w-8 rounded-full bg-white text-sm font-bold cursor-pointer"
            >
              +
            </button>
          </div>
        </div>

        {/* Fare Tiers Comparison */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {flight.fares.map((f) => {
            const active = f.tier === selectedTier;
            return (
              <button
                key={f.tier}
                type="button"
                onClick={() => setSelectedTier(f.tier)}
                className={`rounded-[22px] border p-5 text-left flex flex-col justify-between gap-4 transition-all cursor-pointer ${
                  active
                    ? "border-[#0072ed] bg-[#f0f7fe] ring-2 ring-[#0072ed]/20"
                    : "border-[#ececec] bg-[#f4f4f7]/60 hover:border-black/30"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-lg font-bold text-[#171717]">{f.tier}</span>
                    <span className="text-xs font-medium text-[#125e07] bg-[#d5ffcf] px-2.5 py-0.5 rounded-full">
                      {f.seatsLeft} seats left
                    </span>
                  </div>
                  <p className="mt-2 text-2xl font-bold text-[#0072ed]">
                    ₹{f.price.toLocaleString("en-IN")}
                  </p>
                  <ul className="mt-3 flex flex-col gap-1.5 text-xs text-[#2b2b2b]">
                    <li>• Cabin {flight.baggageCabin} + Check-in {flight.baggageCheckin}</li>
                    <li>• Date Change Fee: {f.dateChangeFee}</li>
                    <li>• {f.mealIncluded ? "Complimentary Hot Meal" : "Buy Onboard Meals"}</li>
                    <li>• {f.refundable ? "Instant Refundable" : "Basic Cancellation Rules"}</li>
                  </ul>
                </div>
              </button>
            );
          })}
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-t border-[#ececec] pt-4">
          <div>
            <p className="text-xs text-[#8b8b8b]">
              {fare.tier} Fare × {travellers} {travellers === 1 ? "Traveller" : "Travellers"}
            </p>
            <p className="text-2xl font-bold text-[#171717]">
              ₹{(fare.price * travellers).toLocaleString("en-IN")}
            </p>
          </div>
          <button
            type="button"
            onClick={handleBookFlight}
            className="h-12 rounded-[43px] bg-[#0072ed] px-8 text-base font-medium text-white pill-gloss-shadow hover:bg-[#0062cc] cursor-pointer"
          >
            Continue to Traveller Info →
          </button>
        </div>
      </section>
    </div>
  );
}
