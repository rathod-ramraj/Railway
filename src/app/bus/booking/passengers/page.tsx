import type { Metadata } from "next";
import { Suspense } from "react";
import { PortalPageShell } from "@/components/PortalPageShell";
import { PassengersStepClient } from "@/components/BookingFlowComponents";

export const metadata: Metadata = {
  title: "Bus Passenger Details | IRCTC",
  description: "Enter bus passenger details for your selected sleeper or seater berths.",
};

export default function BusPassengersPage() {
  return (
    <PortalPageShell
      activeMode="bus"
      eyebrow="IRCTC Bus Checkout"
      title="Bus Passenger Information"
      breadcrumbs={[
        { label: "Bus", href: "/bus/search" },
        { label: "Passenger Details" },
      ]}
    >
      <Suspense fallback={<div className="rounded-[24px] bg-white p-8 text-center text-sm text-[#8b8b8b]">Loading form...</div>}>
        <PassengersStepClient
          expectedMode="bus"
          nextHref="/bus/booking/payment"
          backHref="/bus/search"
        />
      </Suspense>
    </PortalPageShell>
  );
}
