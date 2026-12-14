import type { Metadata } from "next";
import { Suspense } from "react";
import { PortalPageShell } from "@/components/PortalPageShell";
import { ConfirmationViewClient } from "@/components/BookingFlowComponents";

export const metadata: Metadata = {
  title: "Bus M-Ticket Confirmed | IRCTC",
  description: "Your bus ticket booking confirmation and PDF download.",
};

export function generateStaticParams() {
  return [{ bookingId: "BUS100001" }];
}

async function BusConfirmationLoader({
  params,
}: {
  params: Promise<{ bookingId: string }>;
}) {
  const { bookingId } = await params;
  return <ConfirmationViewClient bookingId={decodeURIComponent(bookingId)} />;
}

export default function BusConfirmationPage({
  params,
}: {
  params: Promise<{ bookingId: string }>;
}) {
  return (
    <PortalPageShell
      activeMode="bus"
      eyebrow="M-Ticket Confirmed"
      title="Bus Booking Confirmed"
      breadcrumbs={[
        { label: "My Bookings", href: "/my-bookings" },
        { label: "Bus Confirmation" },
      ]}
    >
      <Suspense fallback={<div className="rounded-[24px] bg-white p-8 text-center text-sm text-[#8b8b8b]">Loading M-Ticket...</div>}>
        <BusConfirmationLoader params={params} />
      </Suspense>
    </PortalPageShell>
  );
}
