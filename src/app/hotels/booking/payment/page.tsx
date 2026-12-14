import type { Metadata } from "next";
import { Suspense } from "react";
import { PortalPageShell } from "@/components/PortalPageShell";
import { PaymentStepClient } from "@/components/BookingFlowComponents";

export const metadata: Metadata = {
  title: "Hotel Stay Payment | IRCTC",
  description: "Review hotel nights breakdown and complete payment.",
};

export default function HotelPaymentPage() {
  return (
    <PortalPageShell
      activeMode="hotels"
      eyebrow="Hotel Stay Checkout"
      title="Complete Hotel Payment"
      breadcrumbs={[
        { label: "Hotels", href: "/hotels/search" },
        { label: "Guests", href: "/hotels/booking/guests" },
        { label: "Payment" },
      ]}
    >
      <Suspense fallback={<div className="rounded-[24px] bg-white p-8 text-center text-sm text-[#8b8b8b]">Loading stay payment...</div>}>
        <PaymentStepClient
          expectedMode="hotels"
          confirmationBaseHref="/hotels/booking/confirmation"
          backHref="/hotels/booking/guests"
        />
      </Suspense>
    </PortalPageShell>
  );
}
