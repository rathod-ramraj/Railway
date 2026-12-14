import type { Metadata } from "next";
import { Suspense } from "react";
import { PortalPageShell } from "@/components/PortalPageShell";
import { ConfirmationViewClient } from "@/components/BookingFlowComponents";

export const metadata: Metadata = {
  title: "Booking Confirmation & E-Ticket | IRCTC",
  description: "Confirmed PNR reservation details and downloadable e-ticket PDF.",
};

export function generateStaticParams() {
  return [{ bookingId: "IRCTC-241895" }];
}

async function ConfirmationLoader({
  params,
}: {
  params: Promise<{ bookingId: string }>;
}) {
  const { bookingId } = await params;
  return <ConfirmationViewClient bookingId={decodeURIComponent(bookingId)} />;
}

export default function BookingConfirmationPage({
  params,
}: {
  params: Promise<{ bookingId: string }>;
}) {
  return (
    <PortalPageShell
      activeMode="trains"
      eyebrow="Reservation Slip"
      title="Booking Confirmation & E-Ticket"
      breadcrumbs={[
        { label: "My Bookings", href: "/my-bookings" },
        { label: "Ticket Confirmation" },
      ]}
    >
      <Suspense
        fallback={
          <div className="rounded-[24px] bg-white p-8 text-center text-sm text-[#8b8b8b]">
            Generating reservation details...
          </div>
        }
      >
        <ConfirmationLoader params={params} />
      </Suspense>
    </PortalPageShell>
  );
}
