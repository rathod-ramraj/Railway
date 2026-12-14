import type { Metadata } from "next";
import { Suspense } from "react";
import { TRAIN_LISTINGS } from "@/data/travelData";
import { PortalPageShell } from "@/components/PortalPageShell";
import { TrainDetailClient } from "@/components/TrainDetailClient";

export const metadata: Metadata = {
  title: "Train Details & Seat Availability | IRCTC",
  description: "View train route timings, halt schedule, coach position, and seat availability.",
};

export function generateStaticParams() {
  return TRAIN_LISTINGS.map((t) => ({ trainId: t.id }));
}

async function TrainDetailLoader({
  params,
}: {
  params: Promise<{ trainId: string }>;
}) {
  const { trainId } = await params;
  return <TrainDetailClient trainId={trainId} />;
}

export default function TrainDetailPage({
  params,
}: {
  params: Promise<{ trainId: string }>;
}) {
  return (
    <PortalPageShell
      activeMode="trains"
      eyebrow="Train Schedule & Availability"
      title="Train Details & Class Selection"
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Trains", href: "/trains/search" },
        { label: "Details" },
      ]}
    >
      <Suspense
        fallback={
          <div className="rounded-[24px] bg-white p-8 text-center text-sm text-[#8b8b8b]">
            Loading train schedule & availability...
          </div>
        }
      >
        <TrainDetailLoader params={params} />
      </Suspense>
    </PortalPageShell>
  );
}
