import type { Metadata } from "next";
import { Suspense } from "react";
import { PortalPageShell } from "@/components/PortalPageShell";
import { PassengersStepClient } from "@/components/BookingFlowComponents";

export const metadata: Metadata = {
  title: "Hotel Guest Details | IRCTC",
  description: "Enter primary and additional guest details for your stay reservation.",
};

export default function HotelGuestsPage() {
  return (
    <PortalPageShell
      activeMode="hotels"
      eyebrow="Hotel Reservation"
      title="Guest Details"
      breadcrumbs={[
        { label: "Hotels", href: "/hotels/search" },
        { label: "Guest Details" },
      ]}
    >
      <Suspense fallback={<div className="rounded-[24px] bg-white p-8 text-center text-sm text-[#8b8b8b]">Loading guest form...</div>}>
        <PassengersStepClient
          expectedMode="hotels"
          nextHref="/hotels/booking/payment"
          backHref="/hotels/search"
        />
      </Suspense>
    </PortalPageShell>
  );
}
