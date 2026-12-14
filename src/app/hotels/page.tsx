import type { Metadata } from "next";
import { HeroSearchSection } from "@/components/HeroSearchSection";
import { TopHotelsSection } from "@/components/TopHotelsSection";
import { OffersSection } from "@/components/OffersSection";
import { DestinationsSection } from "@/components/DestinationsSection";
import { AppDownloadBanner } from "@/components/AppDownloadBanner";
import { SiteFooter } from "@/components/SiteFooter";
import {
  DOMESTIC_HOTEL_DESTINATIONS,
  GENERAL_OFFERS,
} from "@/data/travelData";

export const metadata: Metadata = {
  title: "Hotels | IRCTC",
  description: "Book top hotels across India and international destinations with IRCTC.",
};

export default function HotelsPage() {
  return (
    <div className="flex min-h-dvh flex-col bg-[#f6f6f6]">
      <main id="main-content" className="flex flex-col gap-10 sm:gap-14 lg:gap-[80px] pb-10 sm:pb-16">
        <HeroSearchSection mode="hotels" />
        <TopHotelsSection />
        <OffersSection title="Best offers for you" offers={GENERAL_OFFERS} />
        <DestinationsSection
          eyebrow="Offers for you"
          title="Popular Destinations"
          items={DOMESTIC_HOTEL_DESTINATIONS}
          mode="hotels"
        />
        <AppDownloadBanner />
      </main>
      <SiteFooter />
    </div>
  );
}
