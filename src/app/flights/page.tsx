import type { Metadata } from "next";
import { HeroSearchSection } from "@/components/HeroSearchSection";
import { DestinationsSection } from "@/components/DestinationsSection";
import { OffersSection } from "@/components/OffersSection";
import { PromoCarouselBanner } from "@/components/PromoCarouselBanner";
import { AppDownloadBanner } from "@/components/AppDownloadBanner";
import { SiteFooter } from "@/components/SiteFooter";
import {
  GENERAL_OFFERS,
  INTERNATIONAL_FLIGHT_DESTINATIONS,
} from "@/data/travelData";

export const metadata: Metadata = {
  title: "Flights | IRCTC",
  description: "Book domestic and international flights at zero convenience fee.",
};

export default function FlightsPage() {
  return (
    <div className="flex min-h-dvh flex-col bg-[#f6f6f6]">
      <main id="main-content" className="flex flex-col gap-10 sm:gap-14 lg:gap-[80px] pb-10 sm:pb-16">
        <HeroSearchSection mode="flights" />
        <DestinationsSection
          eyebrow="Popular International Flights Routes"
          title="Popular International Destinations"
          items={INTERNATIONAL_FLIGHT_DESTINATIONS}
          mode="flights"
        />
        <OffersSection title="Best offers for you" offers={GENERAL_OFFERS} />
        <PromoCarouselBanner />
        <AppDownloadBanner />
      </main>
      <SiteFooter />
    </div>
  );
}
