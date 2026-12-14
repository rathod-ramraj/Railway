"use client";

import { useState } from "react";
import { TOP_HOTELS_DUBAI, type HotelItem } from "@/data/travelData";
import { BookingModal, type BookingDraft } from "./ServiceDialogs";

export function TopHotelsSection() {
  const [expanded, setExpanded] = useState(false);
  const [bookingDraft, setBookingDraft] = useState<BookingDraft | null>(null);

  const openHotelBooking = (hotel: HotelItem) => {
    setBookingDraft({
      title: hotel.name,
      subtitle: `${hotel.address} • ${hotel.rating} ${hotel.ratingLabel}`,
      price: hotel.price,
      badgeText: "Best Price Guarantee",
    });
  };

  return (
    <section className="mx-auto w-full max-w-[1728px] px-4 sm:px-8 md:px-12 lg:px-14 xl:px-[58px] flex flex-col gap-6 sm:gap-[34px]">
      <div className="flex items-end justify-between gap-6">
        <div className="flex flex-col gap-1.5 sm:gap-2">
          <p className="text-[14px] sm:text-[16px] font-medium text-black">
            Best Price Guarantee
          </p>
          <h2 className="text-[28px] sm:text-[38px] lg:text-[48px] font-medium leading-[1.1] tracking-[-0.02em] text-black">
            Top Hotels in Dubai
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
            ? "grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-[18px]"
            : "flex gap-4 sm:gap-[18px] overflow-x-auto no-scrollbar snap-x snap-mandatory pb-1"
        }
      >
        {TOP_HOTELS_DUBAI.map((hotel) => (
          <button
            key={hotel.id}
            type="button"
            onClick={() => openHotelBooking(hotel)}
            className={`group flex flex-col rounded-[28px] sm:rounded-[32px] bg-white text-left overflow-hidden transition-transform hover:-translate-y-1 cursor-pointer ${
              expanded ? "w-full" : "w-[310px] sm:w-[380px] lg:w-[424px] shrink-0 snap-start"
            }`}
          >
            <div className="h-[210px] sm:h-[242px] w-full overflow-hidden rounded-[28px] sm:rounded-[32px] bg-[#ffd88e]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={hotel.image}
                alt={hotel.name}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>

            <div className="flex w-full flex-col gap-4 p-4 sm:px-4 sm:py-5">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <h3 className="text-[18px] sm:text-[20px] font-medium text-black truncate">
                    {hotel.name}
                  </h3>
                  <p className="mt-1 text-[13px] sm:text-[14px] text-[#8b8b8b] truncate">
                    {hotel.address}
                  </p>
                </div>
                <div className="flex items-center gap-0.5 shrink-0 pt-1" aria-label={`${hotel.stars} stars`}>
                  {Array.from({ length: hotel.stars }).map((_, i) => (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      key={i}
                      src="/icons/ui/star.svg"
                      alt=""
                      width={13}
                      height={12}
                    />
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="inline-flex items-center justify-center rounded-[41px] bg-black px-2 py-1 text-[13px] sm:text-[14px] font-medium text-white">
                    {hotel.rating}
                  </span>
                  <span className="text-[14px] font-medium text-black">
                    {hotel.ratingLabel}
                  </span>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/icons/ui/dot.svg" alt="" width={4} height={4} />
                  <span className="text-[13px] sm:text-[14px] text-[#8b8b8b] truncate">
                    {hotel.reviewsCount}
                  </span>
                </div>
                <p className="text-[18px] sm:text-[20px] font-medium text-black shrink-0">
                  ₹{hotel.price.toLocaleString("en-IN")}
                </p>
              </div>
            </div>
          </button>
        ))}
      </div>

      <BookingModal draft={bookingDraft} onClose={() => setBookingDraft(null)} />
    </section>
  );
}
