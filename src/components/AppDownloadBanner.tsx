import { AppStoreBadges } from "./AppStoreBadges";

export function AppDownloadBanner() {
  return (
    <section className="mx-auto w-full max-w-[1728px] px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 pt-6 lg:pt-[140px]">
      <div className="relative rounded-[24px] md:rounded-[32px] bg-[#fd962f] px-6 py-10 sm:px-10 sm:py-12 lg:px-[91px] lg:py-[55px] overflow-hidden lg:overflow-visible">
        {/* Background Orange Texture clipped cleanly inside banner */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden rounded-[24px] md:rounded-[32px]"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/banners/app-banner-texture.png"
            alt=""
            className="h-full w-full object-cover opacity-90"
          />
        </div>

        <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="flex max-w-[688px] flex-col items-start gap-6 sm:gap-[39px] text-white">
            <div className="flex flex-col gap-3 sm:gap-[17px]">
              <h2 className="text-[40px] sm:text-[64px] lg:text-[84px] xl:text-[100px] font-medium leading-[1.04] tracking-[-0.04em]">
                Your journey, Just a Tap Away
              </h2>
              <p className="text-[16px] sm:text-[20px] lg:text-[22px] font-normal tracking-[-0.03em] text-white/95">
                Search great deals on train, flights, hotels and more with one easy search
              </p>
            </div>
            <AppStoreBadges size="lg" />
          </div>

          {/* Phone Mockup popping above top edge on desktop, balanced below text on mobile */}
          <div className="relative w-[260px] sm:w-[330px] lg:w-[440px] xl:w-[470px] shrink-0 lg:-mt-[215px] lg:-mb-[55px]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/banners/mobile-app-mockup.png"
              alt="IRCTC Rail Connect mobile app preview"
              className="w-full h-auto object-contain drop-shadow-2xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
