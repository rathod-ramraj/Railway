import type { Metadata } from "next";
import { Suspense } from "react";
import { PortalPageShell } from "@/components/PortalPageShell";
import { PaymentStepClient } from "@/components/BookingFlowComponents";

export const metadata: Metadata = {
  title: "Payment & Fare Summary | IRCTC Booking",
  description: "Review your fare summary, apply promo offers, and complete simulated payment.",
};

export default function BookingPaymentPage() {
  return (
    <PortalPageShell
      activeMode="trains"
      eyebrow="IRCTC Secure Demo Payment"
      title="Fare Summary & Payment"
      breadcrumbs={[
        { label: "Trains", href: "/trains/search" },
        { label: "Passengers", href: "/booking/passengers" },
        { label: "Payment" },
      ]}
    >
      <Suspense
        fallback={
          <div className="rounded-[24px] bg-white p-8 text-center text-sm text-[#8b8b8b]">
            Loading fare summary...
          </div>
        }
      >
        <PaymentStepClient
          expectedMode="trains"
          confirmationBaseHref="/booking/confirmation"
          backHref="/booking/passengers"
        />
      </Suspense>
    </PortalPageShell>
  );
}
