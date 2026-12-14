import type { Metadata } from "next";
import { HeroSearchSection } from "@/components/HeroSearchSection";
import { OffersSection } from "@/components/OffersSection";
import { AppDownloadBanner } from "@/components/AppDownloadBanner";
import { SiteFooter } from "@/components/SiteFooter";
import { BUS_OFFERS } from "@/data/travelData";

export const metadata: Metadata = {
  title: "Bus Booking | IRCTC",
  description: "Search and book intercity AC sleeper and state transport buses with IRCTC.",
};

export default function BusPage() {
  return (
    <div className="flex min-h-dvh flex-col bg-[#f6f6f6]">
      <main id="main-content" className="flex flex-col gap-10 sm:gap-14 lg:gap-[80px] pb-10 sm:pb-16">
        <HeroSearchSection mode="bus" />
        <OffersSection title="Bus booking offers for you" offers={BUS_OFFERS} />
        <AppDownloadBanner />
      </main>
      <SiteFooter />
    </div>
  );
}
