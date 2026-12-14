import type { Metadata } from "next";
import { Suspense } from "react";
import { FLIGHT_LISTINGS } from "@/data/platformData";
import { PortalPageShell } from "@/components/PortalPageShell";
import { FlightDetailClient } from "@/components/FlightDetailClient";

export const metadata: Metadata = {
  title: "Flight Details & Fare Options | IRCTC",
  description: "Inspect baggage limits, flight timings, and select Saver, Flexi, or Business fares.",
};

export function generateStaticParams() {
  return FLIGHT_LISTINGS.map((f) => ({ flightId: f.id }));
}

async function FlightLoader({
  params,
}: {
  params: Promise<{ flightId: string }>;
}) {
  const { flightId } = await params;
  return <FlightDetailClient flightId={flightId} />;
}

export default function FlightDetailPage({
  params,
}: {
  params: Promise<{ flightId: string }>;
}) {
  return (
    <PortalPageShell
      activeMode="flights"
      eyebrow="Flight Details"
      title="Select Fare Class"
      breadcrumbs={[
        { label: "Flights", href: "/flights" },
        { label: "Search", href: "/flights/search" },
        { label: "Details" },
      ]}
    >
      <Suspense fallback={<div className="rounded-[24px] bg-white p-8 text-center text-sm text-[#8b8b8b]">Loading flight fares...</div>}>
        <FlightLoader params={params} />
      </Suspense>
    </PortalPageShell>
  );
}
