"use client";

import { useState } from "react";
import type { OfferCardItem } from "@/data/travelData";

interface OffersSectionProps {
  title?: string;
  offers: OfferCardItem[];
}

export function OffersSection({
  title = "Best offers for you",
  offers,
}: OffersSectionProps) {
  const [expanded, setExpanded] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopyCode = async (offer: OfferCardItem) => {
    const code = offer.promoCode || "IRCTC15";
    try {
      await navigator.clipboard.writeText(code);
    } catch {
      // Clipboard may be unavailable in restricted contexts
    }
    setCopiedId(offer.id);
    setTimeout(() => setCopiedId((prev) => (prev === offer.id ? null : prev)), 2000);
  };

  return (
    <section className="mx-auto w-full max-w-[1728px] px-4 sm:px-8 md:px-12 lg:px-14 xl:px-[58px] flex flex-col gap-6 sm:gap-[34px]">
      <div className="flex items-end justify-between gap-6">
        <div className="flex flex-col gap-1.5 sm:gap-2">
          <p className="text-[14px] sm:text-[16px] font-medium text-black">Offers for you</p>
          <h2 className="text-[28px] sm:text-[38px] lg:text-[48px] font-medium leading-[1.1] tracking-[-0.02em] text-black">
            {title}
          </h2>
        </div>

        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          className="cursor-pointer shrink-0 rounded-[43px] bg-white px-5 py-3 sm:h-[61px] sm:px-6 text-[15px] sm:text-[18px] font-medium tracking-[-0.02em] text-black hover:bg-black hover:text-white transition-colors"
        >
          {expanded ? "Show Less" : "View All"}
        </button>
      </div>

      <div
        className={
          expanded
            ? "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-[18px]"
            : "flex gap-4 sm:gap-[18px] overflow-x-auto no-scrollbar snap-x snap-mandatory pb-1"
        }
      >
        {offers.map((offer) => (
          <article
            key={offer.id}
            style={{ backgroundColor: offer.bgColor }}
            className={`relative h-[230px] sm:h-[257px] overflow-hidden rounded-[28px] sm:rounded-[32px] p-6 sm:px-[22.5px] sm:py-[40px] ${
              expanded ? "w-full" : "w-[310px] sm:w-[390px] lg:w-[424px] shrink-0 snap-start"
            }`}
          >
            <div className={`pointer-events-none absolute ${offer.imageWrapClass}`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={offer.image}
                alt=""
                className="h-full w-full object-cover"
              />
            </div>

            <div
              className={`relative z-10 flex max-w-[260px] flex-col gap-3 ${
                offer.isDarkText ? "text-black" : "text-white"
              }`}
            >
              {offer.bankLogo && offer.bankLogoType === "hsbc" && (
                <div className="h-[27px] w-[102px] relative">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={offer.bankLogo}
                    alt="HSBC"
                    className="h-full w-full object-contain object-left"
                  />
                </div>
              )}

              {offer.bankLogo && offer.bankLogoType === "hdfc" && (
                <div className="relative h-[26.5px] w-[170px] overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={offer.bankLogo}
                    alt="HDFC Bank"
                    className="pointer-events-none absolute left-[-16.88%] top-[-378.19%] h-[856.42%] w-[134.08%] max-w-none"
                  />
                </div>
              )}

              {offer.eyebrow && (
                <p className="text-[20px] sm:text-[24px] font-medium leading-none">
                  {offer.eyebrow}
                </p>
              )}

              <p
                className={`font-bold leading-[1.05] ${
                  offer.eyebrow ? "text-[40px] sm:text-[48px]" : "text-[34px] sm:text-[40px]"
                }`}
              >
                {offer.headline}
              </p>

              <p
                className={`leading-[1.25] ${
                  offer.eyebrow
                    ? "text-[14px] font-medium"
                    : "text-[16px] sm:text-[20px] font-medium max-w-[234px]"
                }`}
              >
                {offer.subline}
              </p>

              {offer.promoCode && (
                <button
                  type="button"
                  onClick={() => handleCopyCode(offer)}
                  className={`mt-1 inline-flex w-fit items-center justify-center rounded-[38px] bg-[#e16d5e] px-3.5 py-2 text-[14px] font-bold cursor-pointer transition-transform active:scale-95 ${
                    offer.isDarkText ? "text-black" : "text-white"
                  }`}
                >
                  {copiedId === offer.id ? "Copied!" : `Code: ${offer.promoCode}`}
                </button>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
