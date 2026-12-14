import { HeroSearchSection } from "@/components/HeroSearchSection";
import { TrainQuickServices } from "@/components/TrainQuickServices";
import { DestinationsSection } from "@/components/DestinationsSection";
import { PromoCarouselBanner } from "@/components/PromoCarouselBanner";
import { OffersSection } from "@/components/OffersSection";
import { AppDownloadBanner } from "@/components/AppDownloadBanner";
import { SiteFooter } from "@/components/SiteFooter";
import {
  DOMESTIC_TRAIN_DESTINATIONS,
  GENERAL_OFFERS,
} from "@/data/travelData";

export default function TrainsHomePage() {
  return (
    <div className="flex min-h-dvh flex-col bg-[#f6f6f6]">
      <main id="main-content" className="flex flex-col gap-10 sm:gap-14 lg:gap-[80px] pb-10 sm:pb-16">
        <HeroSearchSection mode="trains" />
        <TrainQuickServices />
        <DestinationsSection
          eyebrow="Popular Train Routes in India"
          title="Popular Destinations"
          items={DOMESTIC_TRAIN_DESTINATIONS}
          mode="trains"
        />
        <PromoCarouselBanner />
        <OffersSection title="Best offers for you" offers={GENERAL_OFFERS} />
        <AppDownloadBanner />
      </main>
      <SiteFooter />
    </div>
  );
}
