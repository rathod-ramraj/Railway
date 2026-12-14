"use client";

import { useState } from "react";
import Link from "next/link";
import { PROMO_SLIDES } from "@/data/travelData";

export function PromoCarouselBanner() {
  const [activeSlide, setActiveSlide] = useState(1);
  const slide = PROMO_SLIDES[activeSlide];

  return (
    <section className="mx-auto w-full max-w-[1728px] px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12">
      <div className="relative flex min-h-[380px] sm:min-h-[480px] lg:h-[588px] w-full flex-col justify-between overflow-hidden rounded-[24px] md:rounded-[32px] bg-[#ffd88e] p-6 sm:p-10 lg:px-[76px] lg:py-[74px]">
        {/* Background Train Image */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/banners/vande-bharat-train.png"
          alt="Vande Bharat Express"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover -scale-y-100 rotate-180"
        />

        {/* Left Feathered Progressive Blur Scrim */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-full lg:w-[64%]"
        >
          <div
            className="absolute inset-0 backdrop-blur-[4px]"
            style={{
              maskImage:
                "linear-gradient(to right, black 0%, black 42%, transparent 98%)",
              WebkitMaskImage:
                "linear-gradient(to right, black 0%, black 42%, transparent 98%)",
            }}
          />
          <div
            className="absolute inset-y-0 left-0 w-[85%] backdrop-blur-[8px]"
            style={{
              maskImage:
                "linear-gradient(to right, black 0%, black 35%, transparent 95%)",
              WebkitMaskImage:
                "linear-gradient(to right, black 0%, black 35%, transparent 95%)",
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/45 via-black/20 to-transparent" />
        </div>

        {/* Left Content */}
        <div className="relative z-10 flex max-w-[580px] flex-col items-start gap-6 sm:gap-9">
          <div className="relative h-[78px] w-[220px] sm:h-[115px] sm:w-[320px] lg:h-[154.7px] lg:w-[430.8px] overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/banners/vande-bharat-logo.png"
              alt="Vande Bharat Express"
              className="pointer-events-none absolute left-[-14.04%] top-[-35.95%] h-[180.87%] w-[127.89%] max-w-none"
            />
          </div>

          <div className="flex flex-col gap-2 text-white">
            <h2 className="text-[32px] sm:text-[48px] lg:text-[64px] font-medium leading-[1.06] tracking-[-0.04em]">
              {slide.title}
            </h2>
            <p className="text-[16px] sm:text-[20px] lg:text-[24px] font-normal text-white/90">
              {slide.subtitle}
            </p>
          </div>

          <Link
            href={slide.targetHref}
            className="inline-flex h-[50px] sm:h-[61px] min-w-[150px] sm:w-[173px] items-center justify-center rounded-[43px] bg-white px-6 text-[17px] sm:text-[20px] font-medium tracking-[-0.02em] text-black pill-gloss-shadow hover:bg-black hover:text-white transition-colors"
          >
            {slide.cta}
          </Link>
        </div>

        {/* Bottom Bar: Dots + Bharatiya Rail Watermark */}
        <div className="relative z-10 mt-6 flex items-end justify-between gap-4">
          <div className="w-8 hidden sm:block" />
          <div className="flex items-center gap-1.5" role="tablist" aria-label="Featured highlights">
            {PROMO_SLIDES.map((s, idx) => {
              const isCurrent = idx === activeSlide;
              return (
                <button
                  key={s.id}
                  type="button"
                  role="tab"
                  aria-selected={isCurrent}
                  aria-label={`Slide ${idx + 1}: ${s.title}`}
                  onClick={() => setActiveSlide(idx)}
                  className={`h-[12px] sm:h-[14px] rounded-[30px] bg-white transition-all cursor-pointer ${
                    isCurrent ? "w-[36px] sm:w-[43px] opacity-100" : "w-[12px] sm:w-[14px] opacity-50 hover:opacity-80"
                  }`}
                />
              );
            })}
          </div>

          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/banners/indian-railways-watermark.png"
            alt="Indian Railways"
            className="h-8 sm:h-12 lg:h-[62px] w-auto object-contain"
          />
        </div>
      </div>
    </section>
  );
}
