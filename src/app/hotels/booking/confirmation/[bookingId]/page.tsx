import type { Metadata } from "next";
import { Suspense } from "react";
import { PortalPageShell } from "@/components/PortalPageShell";
import { ConfirmationViewClient } from "@/components/BookingFlowComponents";

export const metadata: Metadata = {
  title: "Hotel Stay Confirmed | IRCTC",
  description: "Confirmed hotel stay voucher with downloadable PDF receipt.",
};

export function generateStaticParams() {
  return [{ bookingId: "HTL-559301" }];
}

async function HotelConfirmationLoader({
  params,
}: {
  params: Promise<{ bookingId: string }>;
}) {
  const { bookingId } = await params;
  return <ConfirmationViewClient bookingId={decodeURIComponent(bookingId)} />;
}

export default function HotelConfirmationPage({
  params,
}: {
  params: Promise<{ bookingId: string }>;
}) {
  return (
    <PortalPageShell
      activeMode="hotels"
      eyebrow="Stay Voucher Confirmed"
      title="Hotel Booking Confirmed"
      breadcrumbs={[
        { label: "My Bookings", href: "/my-bookings" },
        { label: "Hotel Voucher" },
      ]}
    >
      <Suspense fallback={<div className="rounded-[24px] bg-white p-8 text-center text-sm text-[#8b8b8b]">Loading voucher...</div>}>
        <HotelConfirmationLoader params={params} />
      </Suspense>
    </PortalPageShell>
  );
}
