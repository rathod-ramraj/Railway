"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  SEARCH_DATES,
  TRAIN_LISTINGS,
  TRAIN_STATIONS,
  type TrainClassFare,
  type TrainListingItem,
} from "@/data/travelData";
import { SiteHeader } from "./SiteHeader";
import { SlidingPillTabs } from "./SlidingPillTabs";
import { BookingModal, useDialogModal, type BookingDraft } from "./ServiceDialogs";

interface FilterPanelProps {
  onlyAvailable: boolean;
  setOnlyAvailable: (v: boolean | ((p: boolean) => boolean)) => void;
  onlyAC: boolean;
  setOnlyAC: (v: boolean | ((p: boolean) => boolean)) => void;
  onlyTatkal: boolean;
  setOnlyTatkal: (v: boolean | ((p: boolean) => boolean)) => void;
  onlyAlternate: boolean;
  setOnlyAlternate: (v: boolean | ((p: boolean) => boolean)) => void;
  selectedClasses: string[];
  toggleClass: (cls: string) => void;
  selectedStations: string[];
  toggleStation: (st: string) => void;
  onReset: () => void;
}

function FilterPanelContent({
  onlyAvailable,
  setOnlyAvailable,
  onlyAC,
  setOnlyAC,
  onlyTatkal,
  setOnlyTatkal,
  onlyAlternate,
  setOnlyAlternate,
  selectedClasses,
  toggleClass,
  selectedStations,
  toggleStation,
  onReset,
}: FilterPanelProps) {
  const quickChips = [
    {
      id: "available",
      label: "Available",
      icon: "/icons/filters/available.svg",
      w: 22,
      h: 22,
      active: onlyAvailable,
      onClick: () => setOnlyAvailable((v) => !v),
    },
    {
      id: "ac",
      label: "AC",
      icon: "/icons/filters/ac.svg",
      w: 22,
      h: 20,
      active: onlyAC,
      onClick: () => setOnlyAC((v) => !v),
    },
    {
      id: "tatkal",
      label: "Tatkal",
      icon: "/icons/filters/tatkal.svg",
      w: 24,
      h: 24,
      active: onlyTatkal,
      onClick: () => setOnlyTatkal((v) => !v),
    },
    {
      id: "alternate",
      label: "Alternate Trip",
      icon: "/icons/filters/alternate-trip.svg",
      w: 24,
      h: 24,
      active: onlyAlternate,
      onClick: () => setOnlyAlternate((v) => !v),
    },
  ];

  const allClasses = ["SL", "3E", "3A", "2A", "1A", "CC", "EC"];
  const allArriving = [
    "Bandra Terminus",
    "Mumbai Central",
    "Kanpur Central",
    "New Delhi",
    "Ahmedabad",
  ];

  const hasFilters =
    onlyAvailable ||
    onlyAC ||
    onlyTatkal ||
    onlyAlternate ||
    selectedClasses.length > 0 ||
    selectedStations.length > 0;

  return (
    <div className="flex flex-col gap-8">
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-[24px] font-medium text-[#171717]">Filter results</h2>
        {hasFilters && (
          <button
            type="button"
            onClick={onReset}
            className="text-xs font-medium text-[#0072ed] hover:underline cursor-pointer"
          >
            Clear all
          </button>
        )}
      </div>

      {/* Quick Pill Toggles */}
      <div className="flex flex-wrap gap-3">
        {quickChips.map((chip) => (
          <button
            key={chip.id}
            type="button"
            aria-pressed={chip.active}
            onClick={chip.onClick}
            className={`inline-flex items-center justify-center gap-1.5 rounded-[44px] border px-5 py-3 text-[18px] sm:text-[20px] font-medium tracking-[-0.03em] transition-colors cursor-pointer ${
              chip.active
                ? "border-[#0072ed] bg-[#deefff] text-[#0072ed]"
                : "border-[#d8d8d8] bg-white text-[#2b2b2b] hover:border-black/40"
            }`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={chip.icon} alt="" width={chip.w} height={chip.h} />
            <span>{chip.label}</span>
          </button>
        ))}
      </div>

      {/* Collapsible Filter Accordions */}
      <div className="flex flex-col gap-7">
        <details className="filter-accordion group">
          <summary className="flex cursor-pointer list-none items-center justify-between text-[20px] font-medium text-[#171717]">
            <span>Availability</span>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/icons/filters/chevron-up.svg"
              alt=""
              width={16}
              height={16}
              className="transition-transform group-open:rotate-180"
            />
          </summary>
          <div className="mt-3 flex flex-col gap-2 text-sm text-[#2b2b2b]">
            <label className="flex items-center gap-2.5 cursor-pointer">
              <input
                type="checkbox"
                checked={onlyAvailable}
                onChange={() => setOnlyAvailable((v) => !v)}
                className="h-4 w-4 accent-[#0072ed]"
              />
              <span>Confirmed seats only (CNF)</span>
            </label>
          </div>
        </details>

        <details className="filter-accordion group">
          <summary className="flex cursor-pointer list-none items-center justify-between text-[20px] font-medium text-[#171717]">
            <span>Ticket Class</span>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/icons/filters/chevron-up.svg"
              alt=""
              width={16}
              height={16}
              className="transition-transform group-open:rotate-180"
            />
          </summary>
          <div className="mt-3 flex flex-wrap gap-2">
            {allClasses.map((cls) => {
              const checked = selectedClasses.includes(cls);
              return (
                <button
                  key={cls}
                  type="button"
                  aria-pressed={checked}
                  onClick={() => toggleClass(cls)}
                  className={`rounded-full border px-3 py-1.5 text-sm font-medium cursor-pointer ${
                    checked
                      ? "border-[#0072ed] bg-[#deefff] text-[#0072ed]"
                      : "border-[#dadada] text-[#2b2b2b]"
                  }`}
                >
                  {cls}
                </button>
              );
            })}
          </div>
        </details>

        <details className="filter-accordion group">
          <summary className="flex cursor-pointer list-none items-center justify-between text-[20px] font-medium text-[#171717]">
            <span>Quota</span>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/icons/filters/chevron-up.svg"
              alt=""
              width={16}
              height={16}
              className="transition-transform group-open:rotate-180"
            />
          </summary>
          <div className="mt-3 flex flex-col gap-2 text-sm text-[#2b2b2b]">
            <label className="flex items-center gap-2.5 cursor-pointer">
              <input
                type="checkbox"
                checked={onlyTatkal}
                onChange={() => setOnlyTatkal((v) => !v)}
                className="h-4 w-4 accent-[#0072ed]"
              />
              <span>Tatkal Quota Available</span>
            </label>
          </div>
        </details>

        <details className="filter-accordion group">
          <summary className="flex cursor-pointer list-none items-center justify-between text-[20px] font-medium text-[#171717]">
            <span>Arriving stations</span>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/icons/filters/chevron-up.svg"
              alt=""
              width={16}
              height={16}
              className="transition-transform group-open:rotate-180"
            />
          </summary>
          <div className="mt-3 flex flex-col gap-2 text-sm text-[#2b2b2b]">
            {allArriving.map((st) => (
              <label key={st} className="flex items-center gap-2.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={selectedStations.includes(st)}
                  onChange={() => toggleStation(st)}
                  className="h-4 w-4 accent-[#0072ed]"
                />
                <span>{st}</span>
              </label>
            ))}
          </div>
        </details>

        <details className="filter-accordion group">
          <summary className="flex cursor-pointer list-none items-center justify-between text-[20px] font-medium text-[#171717]">
            <span>Alternate Trip</span>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/icons/filters/chevron-up.svg"
              alt=""
              width={16}
              height={16}
              className="transition-transform group-open:rotate-180"
            />
          </summary>
          <div className="mt-3 flex flex-col gap-2 text-sm text-[#2b2b2b]">
            <label className="flex items-center gap-2.5 cursor-pointer">
              <input
                type="checkbox"
                checked={onlyAlternate}
                onChange={() => setOnlyAlternate((v) => !v)}
                className="h-4 w-4 accent-[#0072ed]"
              />
              <span>Show Vikalp / alternate trains</span>
            </label>
          </div>
        </details>
      </div>
    </div>
  );
}

export function TrainSearchResultsClient() {
  const searchParams = useSearchParams();
  const initialFrom = searchParams.get("from") || "Jawai Bandh (JWB)";
  const initialTo = searchParams.get("to") || "Bandra Terminus";
  const initialDate = Number(searchParams.get("date")) || 17;

  const [fromStation, setFromStation] = useState(initialFrom);
  const [toStation, setToStation] = useState(initialTo);
  const [selectedDate, setSelectedDate] = useState(
    SEARCH_DATES.some((d) => d.day === initialDate) ? initialDate : 17
  );
  const [quickDay, setQuickDay] = useState<"tomorrow" | "dayAfter">("tomorrow");

  const [onlyAvailable, setOnlyAvailable] = useState(false);
  const [onlyAC, setOnlyAC] = useState(false);
  const [onlyTatkal, setOnlyTatkal] = useState(false);
  const [onlyAlternate, setOnlyAlternate] = useState(false);
  const [selectedClasses, setSelectedClasses] = useState<string[]>([]);
  const [selectedStations, setSelectedStations] = useState<string[]>([]);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const [bookingDraft, setBookingDraft] = useState<BookingDraft | null>(null);
  const [dropdown, setDropdown] = useState<"from" | "to" | null>(null);

  const mobileFilterDialogRef = useDialogModal(mobileFilterOpen, () =>
    setMobileFilterOpen(false)
  );

  const toggleClass = (cls: string) => {
    setSelectedClasses((prev) =>
      prev.includes(cls) ? prev.filter((c) => c !== cls) : [...prev, cls]
    );
  };

  const toggleStation = (st: string) => {
    setSelectedStations((prev) =>
      prev.includes(st) ? prev.filter((s) => s !== st) : [...prev, st]
    );
  };

  const resetFilters = () => {
    setOnlyAvailable(false);
    setOnlyAC(false);
    setOnlyTatkal(false);
    setOnlyAlternate(false);
    setSelectedClasses([]);
    setSelectedStations([]);
  };

  const filteredTrains = useMemo(() => {
    return TRAIN_LISTINGS.map((train) => {
      const classes = train.classes.filter((cls) => {
        if (onlyAvailable && cls.status !== "Confirmed") return false;
        if (onlyAC && !cls.isAC) return false;
        if (onlyTatkal && !cls.hasTatkal) return false;
        if (selectedClasses.length > 0 && !selectedClasses.includes(cls.code)) {
          return false;
        }
        return true;
      });
      return { ...train, classes };
    }).filter((train) => {
      if (onlyAlternate && !train.hasAlternateTrip) return false;
      if (
        selectedStations.length > 0 &&
        !selectedStations.includes(train.toStation)
      ) {
        return false;
      }
      return train.classes.length > 0;
    });
  }, [onlyAC, onlyAlternate, onlyAvailable, onlyTatkal, selectedClasses, selectedStations]);

  const handleBookClass = (train: TrainListingItem, fare: TrainClassFare) => {
    setBookingDraft({
      title: `${train.name} (${fare.code})`,
      subtitle: `${train.fromStation} (${train.departureTime}) -> ${train.toStation} (${train.arrivalTime}) • ${fare.availability}`,
      price: fare.price,
      badgeText: fare.status,
    });
  };

  const selectedDateLabel =
    SEARCH_DATES.find((d) => d.day === selectedDate)?.label || "Sat, 13 June";

  const activeFilterCount =
    Number(onlyAvailable) +
    Number(onlyAC) +
    Number(onlyTatkal) +
    Number(onlyAlternate) +
    selectedClasses.length +
    selectedStations.length;

  return (
    <div className="min-h-dvh bg-[#f6f6f6] flex flex-col">
      <SiteHeader variant="results" activeMode="trains" />

      <main
        id="main-content"
        className="mx-auto flex w-full max-w-[1680px] flex-1 flex-col lg:flex-row items-start gap-6 px-4 sm:px-6 md:px-10 lg:px-14 xl:px-[72px] pb-12 pt-2 lg:pt-4"
      >
        {/* Desktop Sidebar Filters */}
        <aside className="hidden lg:block w-[340px] xl:w-[367px] shrink-0 rounded-[24px] bg-white p-5">
          <FilterPanelContent
            onlyAvailable={onlyAvailable}
            setOnlyAvailable={setOnlyAvailable}
            onlyAC={onlyAC}
            setOnlyAC={setOnlyAC}
            onlyTatkal={onlyTatkal}
            setOnlyTatkal={setOnlyTatkal}
            onlyAlternate={onlyAlternate}
            setOnlyAlternate={setOnlyAlternate}
            selectedClasses={selectedClasses}
            toggleClass={toggleClass}
            selectedStations={selectedStations}
            toggleStation={toggleStation}
            onReset={resetFilters}
          />
        </aside>

        {/* Mobile Filter Trigger */}
        <div className="flex lg:hidden w-full items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setMobileFilterOpen(true)}
            className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-medium text-[#171717] shadow-xs border border-[#e5e5e5] cursor-pointer"
          >
            <span>Filter results</span>
            {activeFilterCount > 0 && (
              <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#0072ed] px-1.5 text-xs text-white">
                {activeFilterCount}
              </span>
            )}
          </button>
          <p className="text-sm font-medium text-[#8b8b8b]">
            {filteredTrains.length} {filteredTrains.length === 1 ? "train" : "trains"} found
          </p>
        </div>

        {/* Right Column: Search Header + Date Strip + Train Listings */}
        <div className="flex min-w-0 w-full flex-1 flex-col gap-5">
          {/* Search Route Card */}
          <form
            onSubmit={(e) => e.preventDefault()}
            className="relative z-40 w-full rounded-[24px] bg-white p-4 sm:p-6"
          >
            <div className="flex flex-col flex-wrap 2xl:flex-row 2xl:flex-nowrap items-stretch 2xl:items-center justify-between gap-2.5">
              <div className="relative flex flex-col sm:flex-row items-stretch sm:items-center gap-2 sm:gap-[22px] min-w-0">
                {/* From */}
                <div
                  className={`relative flex items-center gap-3 rounded-[43px] bg-[#f4f4f7] px-5 py-3 w-full sm:flex-1 2xl:flex-none 2xl:w-[244px] min-w-0 ${
                    dropdown === "from" ? "z-50" : "z-10"
                  }`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/icons/search/train-from.svg"
                    alt=""
                    width={24}
                    height={24}
                    className="shrink-0"
                  />
                  <span className="h-[28px] w-px bg-[#dadada] shrink-0" aria-hidden="true" />
                  <div className="min-w-0 flex-1">
                    <label htmlFor="res-from" className="block text-[13px] font-medium text-[#8b8b8b]">
                      From
                    </label>
                    <input
                      id="res-from"
                      type="text"
                      value={fromStation}
                      onFocus={() => setDropdown("from")}
                      onBlur={() => setTimeout(() => setDropdown(null), 150)}
                      onChange={(e) => setFromStation(e.target.value)}
                      className="w-full bg-transparent text-[16px] sm:text-[18px] font-medium text-[#2b2b2b] focus:outline-none"
                    />
                  </div>
                  {dropdown === "from" && (
                    <ul className="absolute left-0 top-full z-[999] mt-2 max-h-60 w-full overflow-y-auto rounded-2xl border border-[#ececec] bg-white p-1.5 shadow-2xl ring-1 ring-black/10">
                      {TRAIN_STATIONS.map((st) => (
                        <li key={st}>
                          <button
                            type="button"
                            onMouseDown={() => {
                              setFromStation(st);
                              setDropdown(null);
                            }}
                            className="w-full rounded-xl px-3 py-2 text-left text-sm font-medium text-[#2b2b2b] hover:bg-[#f4f4f7] cursor-pointer"
                          >
                            {st}
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                {/* Swap */}
                <button
                  type="button"
                  onClick={() => {
                    setFromStation(toStation);
                    setToStation(fromStation);
                  }}
                  aria-label="Swap stations"
                  className="z-20 flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-full border-[5px] border-white bg-[#deefff] self-center -my-4 sm:my-0 sm:absolute sm:left-1/2 sm:-translate-x-1/2 sm:top-1/2 sm:-translate-y-1/2 cursor-pointer"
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
                  className={`relative flex items-center gap-3 rounded-[43px] bg-[#f4f4f7] px-5 py-3 w-full sm:flex-1 2xl:flex-none 2xl:w-[244px] min-w-0 ${
                    dropdown === "to" ? "z-50" : "z-10"
                  }`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/icons/search/train-to-results.svg"
                    alt=""
                    width={24}
                    height={24}
                    className="shrink-0"
                  />
                  <span className="h-[28px] w-px bg-[#dadada] shrink-0" aria-hidden="true" />
                  <div className="min-w-0 flex-1">
                    <label htmlFor="res-to" className="block text-[13px] font-medium text-[#8b8b8b]">
                      To
                    </label>
                    <input
                      id="res-to"
                      type="text"
                      value={toStation}
                      onFocus={() => setDropdown("to")}
                      onBlur={() => setTimeout(() => setDropdown(null), 150)}
                      onChange={(e) => setToStation(e.target.value)}
                      className="w-full bg-transparent text-[16px] sm:text-[18px] font-medium text-[#2b2b2b] focus:outline-none"
                    />
                  </div>
                  {dropdown === "to" && (
                    <ul className="absolute left-0 top-full z-[999] mt-2 max-h-60 w-full overflow-y-auto rounded-2xl border border-[#ececec] bg-white p-1.5 shadow-2xl ring-1 ring-black/10">
                      {TRAIN_STATIONS.map((st) => (
                        <li key={st}>
                          <button
                            type="button"
                            onMouseDown={() => {
                              setToStation(st);
                              setDropdown(null);
                            }}
                            className="w-full rounded-xl px-3 py-2 text-left text-sm font-medium text-[#2b2b2b] hover:bg-[#f4f4f7] cursor-pointer"
                          >
                            {st}
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5 flex-1">
                {/* Date Pill */}
                <div className="flex flex-wrap sm:flex-nowrap items-center justify-between gap-3 rounded-[32px] sm:rounded-[43px] bg-[#f4f4f7] px-5 py-3 flex-1">
                  <div className="flex items-center gap-3">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="/icons/search/calendar.svg"
                      alt=""
                      width={24}
                      height={24}
                      className="shrink-0"
                    />
                    <span className="h-[28px] w-px bg-[#dadada] shrink-0" aria-hidden="true" />
                    <div>
                      <span className="block text-[13px] font-medium text-[#8b8b8b]">
                        Departure date
                      </span>
                      <span className="block text-[16px] sm:text-[18px] font-medium text-[#2b2b2b] whitespace-nowrap">
                        {selectedDateLabel}
                      </span>
                    </div>
                  </div>

                  <span className="hidden sm:block h-[28px] w-px bg-[#dadada] shrink-0" aria-hidden="true" />

                  <SlidingPillTabs
                    ariaLabel="Quick date selection"
                    value={quickDay}
                    onChange={(choice) => {
                      setQuickDay(choice);
                      setSelectedDate(choice === "tomorrow" ? 17 : 18);
                    }}
                    options={[
                      { value: "tomorrow", label: "Tomorrow" },
                      { value: "dayAfter", label: "Day After" },
                    ]}
                  />
                </div>

                <button
                  type="submit"
                  className="flex h-[54px] 2xl:h-[61px] shrink-0 items-center justify-center gap-1.5 rounded-[43px] bg-[#0072ed] px-6 text-[18px] font-medium text-white pill-gloss-shadow hover:bg-[#0062cc] transition-colors cursor-pointer"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/icons/search/search.svg" alt="" width={24} height={24} />
                  <span>Search</span>
                </button>
              </div>
            </div>
          </form>

          {/* Horizontal Date Selector Strip */}
          <div className="flex items-center gap-2 sm:gap-3 rounded-[24px] bg-white px-3 py-4 sm:px-6 sm:py-6">
            <span className="-rotate-90 text-[16px] sm:text-[18px] font-medium text-[#2b2b2b] shrink-0 select-none">
              JUN
            </span>

            <div className="flex flex-1 items-center gap-2 sm:gap-[10px] overflow-x-auto no-scrollbar py-0.5">
              {SEARCH_DATES.map((d) => {
                const isSelected = d.day === selectedDate;
                return (
                  <button
                    key={d.day}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setSelectedDate(d.day)}
                    className={`flex min-w-[66px] sm:min-w-[72px] shrink-0 flex-col items-center justify-center gap-0.5 rounded-[43px] px-4 py-3 text-center transition-colors cursor-pointer ${
                      isSelected
                        ? "border border-[#0072ed] bg-[#deefff] text-[#0072ed]"
                        : "bg-[#f4f4f7] text-[#2b2b2b] hover:bg-[#e8e8ee]"
                    }`}
                  >
                    <span className="text-[18px] font-medium leading-none">{d.day}</span>
                    <span
                      className={`text-[13px] font-medium ${
                        isSelected ? "text-[#0072ed]" : "text-[#8b8b8b]"
                      }`}
                    >
                      {d.weekday}
                    </span>
                  </button>
                );
              })}
            </div>

            <span className="-rotate-90 text-[16px] sm:text-[18px] font-medium text-[#2b2b2b] shrink-0 select-none">
              JUL
            </span>
          </div>

          {/* Train Listings */}
          <div className="flex flex-col gap-3">
            {filteredTrains.length === 0 ? (
              <div className="rounded-[24px] bg-white p-8 text-center">
                <p className="text-lg font-medium text-[#171717]">
                  No trains match your active filters.
                </p>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="mt-4 rounded-full bg-[#0072ed] px-5 py-2.5 text-sm font-medium text-white cursor-pointer"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              filteredTrains.map((train) => (
                <article
                  key={train.id}
                  className="flex flex-col gap-4 rounded-[24px] bg-white p-5 sm:p-6"
                >
                  <h3 className="text-[18px] sm:text-[20px] font-medium tracking-[-0.02em] text-[#2b2b2b]">
                    {train.name}
                  </h3>

                  <div className="flex flex-col gap-1">
                    <div className="flex items-center justify-between gap-3">
                      <p className="text-[18px] sm:text-[20px] font-bold text-[#2b2b2b]">
                        {train.departureTime}
                      </p>

                      <div className="flex items-center gap-1.5 sm:gap-2.5 text-[13px] sm:text-[14px] font-medium text-[#8b8b8b]">
                        <span>{train.fromCode}</span>
                        <span className="h-px w-6 sm:w-[71px] bg-[#dadada]" aria-hidden="true" />
                        <span className="whitespace-nowrap">{train.duration}</span>
                        <span className="h-px w-6 sm:w-[71px] bg-[#dadada]" aria-hidden="true" />
                        <span>{train.toCode}</span>
                      </div>

                      <p className="text-[18px] sm:text-[20px] font-bold text-[#2b2b2b]">
                        {train.arrivalTime}
                      </p>
                    </div>

                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="text-[13px] sm:text-[14px] font-medium text-[#8b8b8b]">
                          {train.departureDate}
                        </p>
                        <p className="text-[16px] sm:text-[18px] font-medium text-[#2b2b2b]">
                          {train.fromStation}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-[13px] sm:text-[14px] font-medium text-[#8b8b8b]">
                          {train.arrivalDate}
                        </p>
                        <p className="text-[16px] sm:text-[18px] font-medium text-[#2b2b2b]">
                          {train.toStation}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Ticket Classes Row */}
                  <div className="flex items-stretch gap-3 sm:gap-4 overflow-x-auto no-scrollbar pb-0.5">
                    {train.classes.map((cls) => (
                      <button
                        key={cls.code}
                        type="button"
                        onClick={() => handleBookClass(train, cls)}
                        className="flex min-w-[134px] shrink-0 flex-col items-start justify-center gap-2.5 rounded-[13px] border border-[#2fc21a] bg-[#f0ffee] p-3 text-left transition-transform hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
                      >
                        <div className="flex w-full items-center justify-between gap-4 text-[#2b2b2b]">
                          <span className="text-[14px] font-medium">{cls.code}</span>
                          <span className="text-[16px] font-medium">₹{cls.price}</span>
                        </div>
                        <p className="text-[18px] font-medium text-[#125e07]">
                          {cls.availability}
                        </p>
                        <span className="inline-flex items-center justify-center rounded-[29px] bg-[#125e071a] px-2.5 py-1 text-[14px] font-medium text-[#125e07]">
                          {cls.status}
                        </span>
                      </button>
                    ))}
                  </div>
                </article>
              ))
            )}
          </div>
        </div>
      </main>

      {/* Mobile Filter Drawer Dialog */}
      <dialog
        ref={mobileFilterDialogRef}
        aria-label="Filter train results"
        className="m-auto w-[min(94dvw,420px)] max-h-[85dvh] overflow-y-auto rounded-[24px] bg-white p-5 text-[#171717] shadow-2xl"
      >
        <div className="mb-3 flex justify-end">
          <button
            type="button"
            autoFocus
            onClick={() => setMobileFilterOpen(false)}
            className="rounded-full bg-[#f4f4f7] px-4 py-1.5 text-sm font-medium cursor-pointer"
          >
            Done
          </button>
        </div>
        <FilterPanelContent
          onlyAvailable={onlyAvailable}
          setOnlyAvailable={setOnlyAvailable}
          onlyAC={onlyAC}
          setOnlyAC={setOnlyAC}
          onlyTatkal={onlyTatkal}
          setOnlyTatkal={setOnlyTatkal}
          onlyAlternate={onlyAlternate}
          setOnlyAlternate={setOnlyAlternate}
          selectedClasses={selectedClasses}
          toggleClass={toggleClass}
          selectedStations={selectedStations}
          toggleStation={toggleStation}
          onReset={resetFilters}
        />
      </dialog>

      <BookingModal draft={bookingDraft} onClose={() => setBookingDraft(null)} />
    </div>
  );
}
