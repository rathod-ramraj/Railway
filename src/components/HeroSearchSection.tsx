"use client";

import { useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  BUS_CITIES,
  FLIGHT_AIRPORTS,
  HOTEL_CITIES,
  SEARCH_BENEFITS,
  TRAIN_STATIONS,
  type TravelMode,
} from "@/data/travelData";
import { ModeTabs } from "./ModeTabs";
import { SiteHeader } from "./SiteHeader";
import { SlidingPillTabs } from "./SlidingPillTabs";
import { BookingModal, type BookingDraft } from "./ServiceDialogs";

interface HeroSearchSectionProps {
  mode: TravelMode;
}

const HERO_IMAGES: Record<TravelMode, string> = {
  trains: "/images/hero/train.png",
  flights: "/images/hero/flight.png",
  bus: "/images/hero/bus.png",
  hotels: "/images/hero/hotel.png",
};

const DEFAULT_FIELDS: Record<
  TravelMode,
  { from: string; to: string; iconFrom: string; iconTo: string }
> = {
  trains: {
    from: "Jawai Bandh (JWB)",
    to: "Bandra Terminus",
    iconFrom: "/icons/search/train-from.svg",
    iconTo: "/icons/search/train-to.svg",
  },
  flights: {
    from: "AMD Ahmedabad",
    to: "BOM - Mumbai",
    iconFrom: "/icons/search/flight-from.svg",
    iconTo: "/icons/search/flight-to.svg",
  },
  bus: {
    from: "Ahmedabad",
    to: "Takhatgarh",
    iconFrom: "/icons/search/bus-from.svg",
    iconTo: "/icons/search/bus-to.svg",
  },
  hotels: {
    from: "Ahmedabad",
    to: "",
    iconFrom: "/icons/search/location-pin.svg",
    iconTo: "",
  },
};

function formatDisplayDate(isoDate: string): string {
  if (!isoDate) return "-";
  const d = new Date(`${isoDate}T00:00:00`);
  if (Number.isNaN(d.getTime())) return isoDate;
  const weekday = d.toLocaleDateString("en-US", { weekday: "short" });
  const day = d.getDate();
  const month = d.toLocaleDateString("en-US", { month: "long" });
  return `${weekday}, ${day} ${month}`;
}

export function HeroSearchSection({ mode }: HeroSearchSectionProps) {
  const router = useRouter();
  const defaults = DEFAULT_FIELDS[mode];

  const [fromValue, setFromValue] = useState(defaults.from);
  const [toValue, setToValue] = useState(defaults.to);
  const [departureDate, setDepartureDate] = useState("2026-06-13");
  const [returnDate, setReturnDate] = useState("2026-06-14");
  const [quickDay, setQuickDay] = useState<"tomorrow" | "dayAfter">("tomorrow");
  const [tripType, setTripType] = useState<"oneway" | "roundtrip">("oneway");
  const [cabinClass, setCabinClass] = useState("Economy");
  const [travellers, setTravellers] = useState(1);
  const [rooms, setRooms] = useState(1);
  const [guests, setGuests] = useState(2);
  const [activeDropdown, setActiveDropdown] = useState<"from" | "to" | null>(null);
  const [bookingDraft, setBookingDraft] = useState<BookingDraft | null>(null);

  const depInputRef = useRef<HTMLInputElement>(null);
  const retInputRef = useRef<HTMLInputElement>(null);

  const suggestions = useMemo(() => {
    switch (mode) {
      case "trains":
        return TRAIN_STATIONS;
      case "flights":
        return FLIGHT_AIRPORTS;
      case "bus":
        return BUS_CITIES;
      case "hotels":
        return HOTEL_CITIES;
    }
  }, [mode]);

  const handleSwap = () => {
    setFromValue(toValue);
    setToValue(fromValue);
  };

  const handleQuickDate = (choice: "tomorrow" | "dayAfter") => {
    setQuickDay(choice);
    setDepartureDate(choice === "tomorrow" ? "2026-06-17" : "2026-06-18");
  };

  const openDatePicker = (input: HTMLInputElement | null) => {
    if (!input) return;
    if (typeof input.showPicker === "function") {
      try {
        input.showPicker();
        return;
      } catch {
        // Fallback to focus/click below
      }
    }
    input.focus();
    input.click();
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (mode === "trains") {
      const params = new URLSearchParams({
        from: fromValue,
        to: toValue,
        date: quickDay === "tomorrow" ? "17" : "18",
      });
      router.push(`/trains/search?${params.toString()}`);
      return;
    }

    if (mode === "flights") {
      setBookingDraft({
        title: `${fromValue} -> ${toValue}`,
        subtitle: `${tripType === "oneway" ? "One Way" : "Round Trip"} • ${cabinClass} • ${formatDisplayDate(departureDate)}`,
        price: cabinClass === "Business" ? 14850 : cabinClass === "Premium Economy" ? 8490 : 4920,
        badgeText: "IRCTC Air Partner Fare",
      });
      return;
    }

    if (mode === "bus") {
      setBookingDraft({
        title: `${fromValue} -> ${toValue}`,
        subtitle: `AC Sleeper Coach • ${formatDisplayDate(departureDate)} • ${travellers} Seat(s)`,
        price: 780,
        badgeText: "IRCTC Bus Assured",
      });
      return;
    }

    setBookingDraft({
      title: `Top Stays in ${fromValue}`,
      subtitle: `${formatDisplayDate(departureDate)} – ${formatDisplayDate(returnDate)} • ${rooms} Room, ${guests} Guests`,
      price: 3647,
      badgeText: "Best Price Guarantee",
    });
  };

  const pad2 = (n: number) => String(n).padStart(2, "0");

  return (
    <section className="relative z-40 mx-auto w-full max-w-[1728px] px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 pt-3 sm:pt-4">
      <div className="relative flex min-h-[840px] sm:min-h-[750px] lg:h-[798px] w-full flex-col justify-start rounded-[24px] md:rounded-[32px] bg-[#1a222b]">
        {/* Hero Background Photo */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden rounded-[24px] md:rounded-[32px]"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={HERO_IMAGES[mode]}
            alt=""
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-black/15 to-black/30" />
        </div>

        {/* Top Bar */}
        <SiteHeader variant="hero" activeMode={mode} />

        {/* Headline */}
        <div className="relative z-10 mx-auto mt-5 sm:mt-9 lg:mt-[52px] flex max-w-[947px] flex-col items-center px-4 text-center text-white">
          <h1 className="max-w-[660px] text-[40px] sm:text-[64px] lg:text-[80px] xl:text-[100px] font-medium leading-[1.04] tracking-[-0.04em] drop-shadow-sm">
            Your journey, Just a Tap Away
          </h1>
          <p className="mt-3 sm:mt-[17px] text-[15px] sm:text-[19px] lg:text-[22px] font-normal tracking-[-0.03em] text-white/95">
            Search great deals on train, flights, hotels and more on your fingertips
          </p>
        </div>

        {/* Mode Tabs + Search Form Card */}
        <div className="relative z-30 mx-auto mt-6 sm:mt-8 lg:mt-[46px] flex w-full max-w-[1200px] flex-col items-center gap-4 lg:gap-[20px] px-3 sm:px-6 pb-6 sm:pb-8">
          <ModeTabs activeMode={mode} />

          <form
            onSubmit={handleSearch}
            className="relative z-30 w-full max-w-[1150px] rounded-[24px] lg:rounded-[34px] bg-white shadow-xl"
          >
            {/* Flight Trip Type + Cabin Row */}
            {mode === "flights" && (
              <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 pt-5">
                <SlidingPillTabs
                  ariaLabel="Flight trip type"
                  value={tripType}
                  onChange={setTripType}
                  options={[
                    { value: "oneway", label: "One Way" },
                    { value: "roundtrip", label: "Round Trip" },
                  ]}
                />

                <div className="relative">
                  <label htmlFor="flight-cabin-select" className="sr-only">
                    Cabin class
                  </label>
                  <select
                    id="flight-cabin-select"
                    value={cabinClass}
                    onChange={(e) => setCabinClass(e.target.value)}
                    className="cursor-pointer appearance-none rounded-[22px] border border-[#dadada] bg-white py-2 pl-4 pr-8 text-[14px] font-medium tracking-[-0.02em] text-[#2b2b2b]"
                  >
                    <option value="Economy">Economy</option>
                    <option value="Premium Economy">Premium Economy</option>
                    <option value="Business">Business</option>
                  </select>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/icons/search/chevron-down.svg"
                    alt=""
                    width={16}
                    height={16}
                    className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2"
                  />
                </div>
              </div>
            )}

            {/* Main Inputs Row */}
            <div
              className={`flex flex-col lg:flex-row lg:flex-wrap xl:flex-nowrap items-stretch lg:items-center justify-between gap-2.5 px-4 sm:px-6 pt-5 sm:pt-6 ${
                mode === "hotels" ? "pb-5 sm:pb-6" : "pb-4 sm:pb-5"
              }`}
            >
              {/* Locations Block */}
              {mode === "hotels" ? (
                <div
                  className={`relative flex items-center gap-3 rounded-[43px] bg-[#f4f4f7] px-5 py-3 w-full lg:flex-1 min-w-0 ${
                    activeDropdown === "from" ? "z-50" : "z-10"
                  }`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={defaults.iconFrom}
                    alt=""
                    width={24}
                    height={24}
                    className="shrink-0"
                  />
                  <span className="h-[28px] w-px bg-[#dadada] shrink-0" aria-hidden="true" />
                  <div className="min-w-0 flex-1">
                    <label
                      htmlFor="hotel-destination"
                      className="block text-[13px] font-medium tracking-[-0.02em] text-[#8b8b8b]"
                    >
                      Destination
                    </label>
                    <input
                      id="hotel-destination"
                      type="text"
                      value={fromValue}
                      onFocus={() => setActiveDropdown("from")}
                      onBlur={() => setTimeout(() => setActiveDropdown(null), 150)}
                      onChange={(e) => setFromValue(e.target.value)}
                      className="w-full bg-transparent text-[16px] sm:text-[18px] font-medium tracking-[-0.02em] text-[#2b2b2b] focus:outline-none"
                    />
                  </div>
                  {activeDropdown === "from" && (
                    <ul className="absolute left-0 top-full z-[999] mt-2 max-h-60 w-full overflow-y-auto rounded-2xl border border-[#ececec] bg-white p-1.5 shadow-2xl ring-1 ring-black/10">
                      {suggestions.map((item) => (
                        <li key={item}>
                          <button
                            type="button"
                            onMouseDown={() => {
                              setFromValue(item);
                              setActiveDropdown(null);
                            }}
                            className="w-full rounded-xl px-3 py-2 text-left text-sm font-medium text-[#2b2b2b] hover:bg-[#f4f4f7] cursor-pointer"
                          >
                            {item}
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ) : (
                <div className="relative flex flex-1 min-w-0 flex-col sm:flex-row items-stretch sm:items-center gap-2 sm:gap-[18px]">
                  {/* From */}
                  <div
                    className={`relative flex flex-1 min-w-0 items-center gap-2.5 xl:gap-3 rounded-[43px] bg-[#f4f4f7] px-4 xl:px-5 py-3 w-full ${
                      activeDropdown === "from" ? "z-50" : "z-10"
                    }`}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={defaults.iconFrom}
                      alt=""
                      width={24}
                      height={24}
                      className="shrink-0"
                    />
                    <span className="h-[28px] w-px bg-[#dadada] shrink-0" aria-hidden="true" />
                    <div className="min-w-0 flex-1">
                      <label
                        htmlFor={`${mode}-from`}
                        className="block text-[13px] font-medium tracking-[-0.02em] text-[#8b8b8b]"
                      >
                        From
                      </label>
                      <input
                        id={`${mode}-from`}
                        type="text"
                        value={fromValue}
                        onFocus={() => setActiveDropdown("from")}
                        onBlur={() => setTimeout(() => setActiveDropdown(null), 150)}
                        onChange={(e) => setFromValue(e.target.value)}
                        className="w-full bg-transparent text-[16px] sm:text-[18px] font-medium tracking-[-0.02em] text-[#2b2b2b] focus:outline-none"
                      />
                    </div>
                    {activeDropdown === "from" && (
                      <ul className="absolute left-0 top-full z-[999] mt-2 max-h-60 w-full overflow-y-auto rounded-2xl border border-[#ececec] bg-white p-1.5 shadow-2xl ring-1 ring-black/10">
                        {suggestions.map((item) => (
                          <li key={item}>
                            <button
                              type="button"
                              onMouseDown={() => {
                                setFromValue(item);
                                setActiveDropdown(null);
                              }}
                              className="w-full rounded-xl px-3 py-2 text-left text-sm font-medium text-[#2b2b2b] hover:bg-[#f4f4f7] cursor-pointer"
                            >
                              {item}
                            </button>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  {/* Swap Button */}
                  <button
                    type="button"
                    onClick={handleSwap}
                    aria-label="Swap origin and destination"
                    className="z-20 flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-full border-[5px] border-white bg-[#deefff] transition-transform hover:scale-105 active:rotate-180 cursor-pointer self-center -my-4 sm:my-0 sm:absolute sm:left-1/2 sm:-translate-x-1/2 sm:top-1/2 sm:-translate-y-1/2"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="/icons/search/swap.svg"
                      alt=""
                      width={20}
                      height={20}
                      className="rotate-90 sm:rotate-0"
                    />
                  </button>

                  {/* To */}
                  <div
                    className={`relative flex flex-1 min-w-0 items-center gap-2.5 xl:gap-3 rounded-[43px] bg-[#f4f4f7] px-4 xl:px-5 py-3 w-full ${
                      activeDropdown === "to" ? "z-50" : "z-10"
                    }`}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={defaults.iconTo}
                      alt=""
                      width={24}
                      height={24}
                      className="shrink-0"
                    />
                    <span className="h-[28px] w-px bg-[#dadada] shrink-0" aria-hidden="true" />
                    <div className="min-w-0 flex-1">
                      <label
                        htmlFor={`${mode}-to`}
                        className="block text-[13px] font-medium tracking-[-0.02em] text-[#8b8b8b]"
                      >
                        To
                      </label>
                      <input
                        id={`${mode}-to`}
                        type="text"
                        value={toValue}
                        onFocus={() => setActiveDropdown("to")}
                        onBlur={() => setTimeout(() => setActiveDropdown(null), 150)}
                        onChange={(e) => setToValue(e.target.value)}
                        className="w-full bg-transparent text-[16px] sm:text-[18px] font-medium tracking-[-0.02em] text-[#2b2b2b] focus:outline-none"
                      />
                    </div>
                    {activeDropdown === "to" && (
                      <ul className="absolute left-0 top-full z-[999] mt-2 max-h-60 w-full overflow-y-auto rounded-2xl border border-[#ececec] bg-white p-1.5 shadow-2xl ring-1 ring-black/10">
                        {suggestions.map((item) => (
                          <li key={item}>
                            <button
                              type="button"
                              onMouseDown={() => {
                                setToValue(item);
                                setActiveDropdown(null);
                              }}
                              className="w-full rounded-xl px-3 py-2 text-left text-sm font-medium text-[#2b2b2b] hover:bg-[#f4f4f7] cursor-pointer"
                            >
                              {item}
                            </button>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              )}

              {/* Date Block */}
              <div className="flex flex-wrap sm:flex-nowrap shrink-0 items-center justify-between sm:justify-start gap-2.5 xl:gap-3 rounded-[32px] sm:rounded-[43px] bg-[#f4f4f7] px-4 xl:px-5 py-3">
                <button
                  type="button"
                  onClick={() => openDatePicker(depInputRef.current)}
                  className="flex items-center gap-3 text-left cursor-pointer"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/icons/search/calendar.svg"
                    alt=""
                    width={24}
                    height={24}
                    className="shrink-0"
                  />
                  <span className="h-[28px] w-px bg-[#dadada] shrink-0" aria-hidden="true" />
                  <span className="min-w-[96px]">
                    <span className="block text-[13px] font-medium tracking-[-0.02em] text-[#8b8b8b]">
                      {mode === "hotels" ? "Check in" : "Departure date"}
                    </span>
                    <span className="block text-[16px] sm:text-[18px] font-medium tracking-[-0.02em] text-[#2b2b2b] whitespace-nowrap">
                      {formatDisplayDate(departureDate)}
                    </span>
                  </span>
                </button>

                <input
                  ref={depInputRef}
                  type="date"
                  aria-label={mode === "hotels" ? "Check in date" : "Departure date"}
                  value={departureDate}
                  onChange={(e) => setDepartureDate(e.target.value)}
                  className="sr-only"
                />

                <span className="hidden sm:block h-[28px] w-px bg-[#dadada] shrink-0" aria-hidden="true" />

                {mode === "trains" || mode === "bus" ? (
                  <SlidingPillTabs
                    ariaLabel="Quick date selection"
                    value={quickDay}
                    onChange={handleQuickDate}
                    options={[
                      { value: "tomorrow", label: "Tomorrow" },
                      { value: "dayAfter", label: "Day After" },
                    ]}
                  />
                ) : (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        if (mode === "flights" && tripType === "oneway") {
                          setTripType("roundtrip");
                        }
                        openDatePicker(retInputRef.current);
                      }}
                      className="text-left min-w-[82px] cursor-pointer"
                    >
                      <span className="block text-[13px] font-medium tracking-[-0.02em] text-[#8b8b8b]">
                        {mode === "hotels" ? "Check out" : "Return date"}
                      </span>
                      <span className="block text-[16px] sm:text-[18px] font-medium tracking-[-0.02em] text-[#2b2b2b] whitespace-nowrap">
                        {mode === "flights" && tripType === "oneway"
                          ? "-"
                          : formatDisplayDate(returnDate)}
                      </span>
                    </button>
                    <input
                      ref={retInputRef}
                      type="date"
                      aria-label={mode === "hotels" ? "Check out date" : "Return date"}
                      value={returnDate}
                      onChange={(e) => setReturnDate(e.target.value)}
                      className="sr-only"
                    />
                  </>
                )}
              </div>

              {/* Hotels Room + Guest OR Flights/Bus Traveller */}
              {mode === "hotels" && (
                <div className="grid grid-cols-2 sm:flex shrink-0 items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => setRooms((r) => (r >= 5 ? 1 : r + 1))}
                    aria-label={`Rooms: ${rooms}. Click to adjust`}
                    className="flex items-center gap-2.5 xl:gap-3 rounded-[43px] bg-[#f4f4f7] px-4 xl:px-5 py-3 text-left cursor-pointer hover:bg-[#eaeaf0] transition-colors"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="/icons/search/room.svg"
                      alt=""
                      width={24}
                      height={24}
                      className="shrink-0"
                    />
                    <span className="h-[28px] w-px bg-[#dadada] shrink-0" aria-hidden="true" />
                    <div>
                      <span className="block text-[13px] font-medium text-[#8b8b8b]">Room</span>
                      <span className="block text-[18px] font-medium text-[#2b2b2b]">
                        {pad2(rooms)}
                      </span>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setGuests((g) => (g >= 8 ? 1 : g + 1))}
                    aria-label={`Guests: ${guests}. Click to adjust`}
                    className="flex items-center gap-2.5 xl:gap-3 rounded-[43px] bg-[#f4f4f7] px-4 xl:px-5 py-3 text-left cursor-pointer hover:bg-[#eaeaf0] transition-colors"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="/icons/search/person.svg"
                      alt=""
                      width={24}
                      height={24}
                      className="shrink-0"
                    />
                    <span className="h-[28px] w-px bg-[#dadada] shrink-0" aria-hidden="true" />
                    <div>
                      <span className="block text-[13px] font-medium text-[#8b8b8b]">Guest</span>
                      <span className="block text-[18px] font-medium text-[#2b2b2b]">
                        {pad2(guests)}
                      </span>
                    </div>
                  </button>
                </div>
              )}

              {(mode === "flights" || mode === "bus") && (
                <button
                  type="button"
                  onClick={() => setTravellers((t) => (t >= 6 ? 1 : t + 1))}
                  aria-label={`Travellers: ${travellers}. Click to adjust`}
                  className="flex shrink-0 items-center gap-2.5 xl:gap-3 rounded-[43px] bg-[#f4f4f7] px-4 xl:px-5 py-3 text-left cursor-pointer hover:bg-[#eaeaf0] transition-colors"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/icons/search/person.svg"
                    alt=""
                    width={24}
                    height={24}
                    className="shrink-0"
                  />
                  <span className="h-[28px] w-px bg-[#dadada] shrink-0" aria-hidden="true" />
                  <div>
                    <span className="block text-[13px] font-medium text-[#8b8b8b]">Traveller</span>
                    <span className="block text-[18px] font-medium text-[#2b2b2b]">
                      {pad2(travellers)}
                    </span>
                  </div>
                </button>
              )}

              {/* Search CTA */}
              <button
                type="submit"
                className="flex h-[54px] lg:h-[61px] w-full lg:w-auto shrink-0 items-center justify-center gap-1.5 rounded-[43px] bg-[#0072ed] px-6 text-[18px] font-medium tracking-[-0.02em] text-white pill-gloss-shadow hover:bg-[#0062cc] active:scale-[0.99] transition-all cursor-pointer"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/icons/search/search.svg"
                  alt=""
                  width={24}
                  height={24}
                />
                <span>Search</span>
              </button>
            </div>

            {/* Mint Benefits Bar */}
            {mode !== "hotels" && (
              <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 rounded-b-[24px] lg:rounded-b-[34px] bg-[#d5ffcf] px-4 py-3 sm:px-5 sm:pb-4 sm:pt-3 text-[13px] sm:text-[14px] font-medium text-[#125e07]">
                {SEARCH_BENEFITS.map((b) => (
                  <div key={b.id} className="flex items-center gap-1.5 whitespace-nowrap">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={b.icon} alt="" width={b.w} height={b.h} />
                    <span>{b.label}</span>
                  </div>
                ))}
              </div>
            )}
          </form>
        </div>
      </div>

      <BookingModal draft={bookingDraft} onClose={() => setBookingDraft(null)} />
    </section>
  );
}
