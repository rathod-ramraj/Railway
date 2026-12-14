import type { Metadata } from "next";
import { Suspense } from "react";
import { PortalPageShell } from "@/components/PortalPageShell";
import { ConfirmationViewClient } from "@/components/BookingFlowComponents";

export const metadata: Metadata = {
  title: "Booking Details | IRCTC",
  description: "Full reservation details, seat assignments, and downloadable e-ticket PDF.",
};

export function generateStaticParams() {
  return [
    { id: "IRCTC-241895" },
    { id: "FLT-882410" },
    { id: "HTL-559301" },
  ];
}

async function BookingDetailLoader({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <ConfirmationViewClient bookingId={decodeURIComponent(id)} />;
}

export default function BookingDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <PortalPageShell
      eyebrow="Booking Summary"
      title="Trip Details & E-Ticket"
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "My Bookings", href: "/my-bookings" },
        { label: "Details" },
      ]}
    >
      <Suspense
        fallback={
          <div className="rounded-[24px] bg-white p-8 text-center text-sm text-[#8b8b8b]">
            Loading booking details...
          </div>
        }
      >
        <BookingDetailLoader params={params} />
      </Suspense>
    </PortalPageShell>
  );
}
