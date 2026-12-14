import type { Metadata } from "next";
import { Suspense } from "react";
import { BUS_LISTINGS } from "@/data/platformData";
import { PortalPageShell } from "@/components/PortalPageShell";
import { BusSeatSelectionClient } from "@/components/BusSeatSelectionClient";

export const metadata: Metadata = {
  title: "Select Bus Seats & Boarding Point | IRCTC",
  description: "Interactive lower and upper deck bus seat selector and boarding pickup points.",
};

export function generateStaticParams() {
  return BUS_LISTINGS.map((b) => ({ busId: b.id }));
}

async function BusSeatLoader({
  params,
}: {
  params: Promise<{ busId: string }>;
}) {
  const { busId } = await params;
  return <BusSeatSelectionClient busId={busId} />;
}

export default function BusDetailPage({
  params,
}: {
  params: Promise<{ busId: string }>;
}) {
  return (
    <PortalPageShell
      activeMode="bus"
      eyebrow="Interactive Seat Map"
      title="Choose Sleeper / Seater Berths"
      breadcrumbs={[
        { label: "Bus", href: "/bus" },
        { label: "Search", href: "/bus/search" },
        { label: "Select Seats" },
      ]}
    >
      <Suspense fallback={<div className="rounded-[24px] bg-white p-8 text-center text-sm text-[#8b8b8b]">Loading seat map...</div>}>
        <BusSeatLoader params={params} />
      </Suspense>
    </PortalPageShell>
  );
}
