import type { Metadata } from "next";
import { Suspense } from "react";
import { HOTEL_LISTINGS } from "@/data/platformData";
import { PortalPageShell } from "@/components/PortalPageShell";
import { HotelDetailClient } from "@/components/HotelDetailClient";

export const metadata: Metadata = {
  title: "Hotel Details & Room Selection | IRCTC",
  description: "Choose room category, meal plans, and cancellation flexibility for your hotel stay.",
};

export function generateStaticParams() {
  return HOTEL_LISTINGS.map((h) => ({ hotelId: h.id }));
}

async function HotelDetailLoader({
  params,
}: {
  params: Promise<{ hotelId: string }>;
}) {
  const { hotelId } = await params;
  return <HotelDetailClient hotelId={hotelId} />;
}

export default function HotelDetailPage({
  params,
}: {
  params: Promise<{ hotelId: string }>;
}) {
  return (
    <PortalPageShell
      activeMode="hotels"
      eyebrow="Property & Room Selection"
      title="Hotel Details & Rooms"
      breadcrumbs={[
        { label: "Hotels", href: "/hotels" },
        { label: "Search", href: "/hotels/search" },
        { label: "Room Selection" },
      ]}
    >
      <Suspense fallback={<div className="rounded-[24px] bg-white p-8 text-center text-sm text-[#8b8b8b]">Loading hotel rooms...</div>}>
        <HotelDetailLoader params={params} />
      </Suspense>
    </PortalPageShell>
  );
}
