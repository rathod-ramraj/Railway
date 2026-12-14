import type { Metadata } from "next";
import { Suspense } from "react";
import { PortalPageShell } from "@/components/PortalPageShell";
import { PaymentStepClient } from "@/components/BookingFlowComponents";

export const metadata: Metadata = {
  title: "Bus Ticket Payment | IRCTC",
  description: "Review bus fare breakdown and pay safely.",
};

export default function BusPaymentPage() {
  return (
    <PortalPageShell
      activeMode="bus"
      eyebrow="IRCTC Bus Payment"
      title="Complete Bus Payment"
      breadcrumbs={[
        { label: "Bus", href: "/bus/search" },
        { label: "Passengers", href: "/bus/booking/passengers" },
        { label: "Payment" },
      ]}
    >
      <Suspense fallback={<div className="rounded-[24px] bg-white p-8 text-center text-sm text-[#8b8b8b]">Loading payment...</div>}>
        <PaymentStepClient
          expectedMode="bus"
          confirmationBaseHref="/bus/booking/confirmation"
          backHref="/bus/booking/passengers"
        />
      </Suspense>
    </PortalPageShell>
  );
}
