"use client";

import { useState } from "react";
import Link from "next/link";
import { ALL_CATEGORIZED_OFFERS } from "@/data/platformData";
import { PortalPageShell } from "@/components/PortalPageShell";
import { SlidingPillTabs } from "@/components/SlidingPillTabs";

export default function OffersPage() {
  const [category, setCategory] = useState<"all" | "trains" | "flights" | "bus" | "hotels" | "bank">("all");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const visible = ALL_CATEGORIZED_OFFERS.filter(
    (o) => category === "all" || o.category === category
  );

  const copyCode = async (id: string, code: string) => {
    try {
      await navigator.clipboard.writeText(code);
    } catch {
      // Clipboard fallback ignored
    }
    setCopiedId(id);
    setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 2000);
  };

  return (
    <PortalPageShell
      eyebrow="Promo Codes & Bank Partnerships"
      title="Best Offers For You"
      subtitle="Apply verified coupon codes on Trains, Flights, Sleeper Buses, and Hotel Stays at payment."
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Offers" },
      ]}
    >
      <div className="overflow-x-auto no-scrollbar pb-1">
        <SlidingPillTabs
          variant="track"
          ariaLabel="Filter offers by category"
          value={category}
          onChange={setCategory}
          options={[
            { value: "all", label: "All Offers" },
            { value: "trains", label: "Trains" },
            { value: "flights", label: "Flights" },
            { value: "bus", label: "Bus" },
            { value: "hotels", label: "Hotels" },
            { value: "bank", label: "Bank Cards" },
          ]}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {visible.map((offer) => (
          <article key={offer.id} className="rounded-[28px] bg-white overflow-hidden flex flex-col justify-between">
            <div
              style={{ backgroundColor: offer.bgColor }}
              className="relative h-[220px] overflow-hidden p-6"
            >
              <div className={`pointer-events-none absolute ${offer.imageWrapClass}`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={offer.image} alt="" className="h-full w-full object-cover" />
              </div>
              <div
                className={`relative z-10 flex max-w-[250px] flex-col gap-2 ${
                  offer.isDarkText ? "text-black" : "text-white"
                }`}
              >
                {offer.eyebrow && <p className="text-lg font-medium">{offer.eyebrow}</p>}
                <h2 className="text-4xl font-bold leading-none">{offer.headline}</h2>
                <p className="text-sm font-medium mt-1">{offer.subline}</p>
              </div>
            </div>

            <div className="p-5 flex flex-col gap-3">
              <p className="text-xs text-[#555555]">{offer.terms}</p>
              <p className="text-xs font-medium text-[#8b8b8b]">Valid till {offer.validTill}</p>
              <div className="flex items-center justify-between gap-2 pt-2 border-t border-[#f0f0f0]">
                <button
                  type="button"
                  onClick={() => copyCode(offer.id, offer.promoCode)}
                  className="h-10 rounded-[38px] bg-[#e16d5e] px-4 text-xs font-bold text-white cursor-pointer hover:opacity-90"
                >
                  {copiedId === offer.id ? "Copied!" : `Copy ${offer.promoCode}`}
                </button>
                <Link
                  href={
                    offer.category === "flights"
                      ? "/flights/search"
                      : offer.category === "bus"
                        ? "/bus/search"
                        : offer.category === "hotels"
                          ? "/hotels/search"
                          : "/trains/search"
                  }
                  className="text-xs font-medium text-[#0072ed] hover:underline"
                >
                  Book Now →
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </PortalPageShell>
  );
}
