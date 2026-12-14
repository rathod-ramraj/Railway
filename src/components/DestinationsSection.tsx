"use client";

import { useState } from "react";
import Link from "next/link";
import type { DestinationItem, TravelMode } from "@/data/travelData";

interface DestinationsSectionProps {
  eyebrow: string;
  title: string;
  items: DestinationItem[];
  mode: TravelMode;
}

export function DestinationsSection({
  eyebrow,
  title,
  items,
  mode,
}: DestinationsSectionProps) {
  const [expanded, setExpanded] = useState(false);

  const resolveDestinationHref = (item: DestinationItem) => {
    if (mode === "trains") {
      return `/trains/search?to=${encodeURIComponent(item.stationValue)}`;
    }
    if (mode === "flights") {
      return `/flights/search?to=${encodeURIComponent(item.stationValue)}`;
    }
    return `/hotels/search?city=${encodeURIComponent(item.stationValue)}`;
  };

  return (
    <section className="mx-auto w-full max-w-[1728px] px-4 sm:px-8 md:px-12 lg:px-14 xl:px-[58px] flex flex-col gap-6 sm:gap-[34px]">
      <div className="flex items-end justify-between gap-6">
        <div className="flex flex-col gap-1.5 sm:gap-2">
          <p className="text-[14px] sm:text-[16px] font-medium text-black">{eyebrow}</p>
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

      {/* Horizontal snap track on mobile, responsive 5-col grid on desktop */}
      <div
        className={
          expanded
            ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 sm:gap-[18px]"
            : "flex sm:grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 sm:gap-[18px] overflow-x-auto no-scrollbar snap-x snap-mandatory pb-1"
        }
      >
        {items.map((item) => (
          <Link
            key={item.id}
            href={resolveDestinationHref(item)}
            className={`group flex flex-col rounded-[28px] sm:rounded-[32px] bg-white overflow-hidden transition-transform hover:-translate-y-1 ${
              expanded ? "w-full" : "w-[260px] shrink-0 snap-start sm:w-auto"
            }`}
          >
            <div className="relative isolate h-[340px] sm:h-[380px] lg:h-[424px] w-full overflow-hidden rounded-[28px] sm:rounded-[32px] bg-[#ffd88e] transform-gpu">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={item.image}
                alt={item.city}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-[42%]"
              >
                <div
                  className="absolute inset-0 backdrop-blur-[2px]"
                  style={{
                    maskImage:
                      "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.6) 45%, black 100%)",
                    WebkitMaskImage:
                      "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.6) 45%, black 100%)",
                  }}
                />
                <div
                  className="absolute inset-0 backdrop-blur-[5px]"
                  style={{
                    maskImage:
                      "linear-gradient(to bottom, transparent 32%, black 88%, black 100%)",
                    WebkitMaskImage:
                      "linear-gradient(to bottom, transparent 32%, black 88%, black 100%)",
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/10 to-black/25" />
              </div>
              <div className="absolute inset-x-0 bottom-[26px] flex flex-col items-center gap-1.5 px-3 text-center text-white">
                <p
                  style={{ fontFamily: "var(--font-serif-display)" }}
                  className="text-[36px] sm:text-[42px] lg:text-[44px] font-bold leading-none"
                >
                  {item.city}
                </p>
                <p className="text-[14px] sm:text-[16px] font-medium tracking-[4px] uppercase">
                  {item.region}
                </p>
              </div>
            </div>

            <div className="flex items-center justify-center gap-3 px-4 py-4 sm:py-5">
              <p className="text-[18px] sm:text-[20px] font-medium text-black">
                <span className="font-bold">{item.count}</span>{" "}
                <span>{item.unitLabel}</span>
              </p>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/icons/ui/destination-arrow.svg"
                alt=""
                width={22}
                height={22}
                className="rotate-90 transition-transform group-hover:translate-x-1"
              />
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
