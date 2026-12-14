import type { Metadata } from "next";
import { Suspense } from "react";
import { PortalPageShell } from "@/components/PortalPageShell";
import { PassengersStepClient } from "@/components/BookingFlowComponents";

export const metadata: Metadata = {
  title: "Passenger Details | IRCTC Booking",
  description: "Add passenger details, berth preferences, and contact info for your IRCTC booking.",
};

export default function BookingPassengersPage() {
  return (
    <PortalPageShell
      activeMode="trains"
      eyebrow="IRCTC Rail Checkout"
      title="Passenger Details & Berth Preferences"
      breadcrumbs={[
        { label: "Trains", href: "/trains/search" },
        { label: "Passenger Details" },
      ]}
    >
      <Suspense
        fallback={
          <div className="rounded-[24px] bg-white p-8 text-center text-sm text-[#8b8b8b]">
            Loading passenger form...
          </div>
        }
      >
        <PassengersStepClient
          expectedMode="trains"
          nextHref="/booking/payment"
          backHref="/trains/search"
        />
      </Suspense>
    </PortalPageShell>
  );
}
