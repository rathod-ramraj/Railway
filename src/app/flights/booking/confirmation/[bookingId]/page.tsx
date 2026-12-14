import type { Metadata } from "next";
import { Suspense } from "react";
import { PortalPageShell } from "@/components/PortalPageShell";
import { ConfirmationViewClient } from "@/components/BookingFlowComponents";

export const metadata: Metadata = {
  title: "Flight Booking Confirmed | IRCTC",
  description: "Confirmed flight e-ticket with PNR and downloadable PDF.",
};

export function generateStaticParams() {
  return [{ bookingId: "FLT-882410" }];
}

async function FlightConfirmationLoader({
  params,
}: {
  params: Promise<{ bookingId: string }>;
}) {
  const { bookingId } = await params;
  return <ConfirmationViewClient bookingId={decodeURIComponent(bookingId)} />;
}

export default function FlightConfirmationPage({
  params,
}: {
  params: Promise<{ bookingId: string }>;
}) {
  return (
    <PortalPageShell
      activeMode="flights"
      eyebrow="Flight E-Ticket"
      title="Flight Booking Confirmed"
      breadcrumbs={[
        { label: "My Bookings", href: "/my-bookings" },
        { label: "Flight Confirmation" },
      ]}
    >
      <Suspense fallback={<div className="rounded-[24px] bg-white p-8 text-center text-sm text-[#8b8b8b]">Loading flight ticket...</div>}>
        <FlightConfirmationLoader params={params} />
      </Suspense>
    </PortalPageShell>
  );
}
