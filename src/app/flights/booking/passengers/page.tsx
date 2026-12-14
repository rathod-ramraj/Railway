import type { Metadata } from "next";
import { Suspense } from "react";
import { PortalPageShell } from "@/components/PortalPageShell";
import { PassengersStepClient } from "@/components/BookingFlowComponents";

export const metadata: Metadata = {
  title: "Flight Passenger Details | IRCTC",
  description: "Enter flight passenger details, seat preferences, and contact information.",
};

export default function FlightPassengersPage() {
  return (
    <PortalPageShell
      activeMode="flights"
      eyebrow="IRCTC Air Checkout"
      title="Flight Traveller Information"
      breadcrumbs={[
        { label: "Flights", href: "/flights/search" },
        { label: "Traveller Details" },
      ]}
    >
      <Suspense fallback={<div className="rounded-[24px] bg-white p-8 text-center text-sm text-[#8b8b8b]">Loading passenger form...</div>}>
        <PassengersStepClient
          expectedMode="flights"
          nextHref="/flights/booking/payment"
          backHref="/flights/search"
        />
      </Suspense>
    </PortalPageShell>
  );
}
