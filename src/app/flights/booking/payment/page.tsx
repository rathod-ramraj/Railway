import type { Metadata } from "next";
import { Suspense } from "react";
import { PortalPageShell } from "@/components/PortalPageShell";
import { PaymentStepClient } from "@/components/BookingFlowComponents";

export const metadata: Metadata = {
  title: "Flight Payment | IRCTC",
  description: "Complete simulated payment for your flight reservation.",
};

export default function FlightPaymentPage() {
  return (
    <PortalPageShell
      activeMode="flights"
      eyebrow="IRCTC Air Payment"
      title="Complete Flight Payment"
      breadcrumbs={[
        { label: "Flights", href: "/flights/search" },
        { label: "Passengers", href: "/flights/booking/passengers" },
        { label: "Payment" },
      ]}
    >
      <Suspense fallback={<div className="rounded-[24px] bg-white p-8 text-center text-sm text-[#8b8b8b]">Loading payment options...</div>}>
        <PaymentStepClient
          expectedMode="flights"
          confirmationBaseHref="/flights/booking/confirmation"
          backHref="/flights/booking/passengers"
        />
      </Suspense>
    </PortalPageShell>
  );
}
