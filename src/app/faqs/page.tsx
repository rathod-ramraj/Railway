"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { FAQ_ITEMS, type FaqEntry } from "@/data/platformData";
import { PortalPageShell } from "@/components/PortalPageShell";
import { SlidingPillTabs } from "@/components/SlidingPillTabs";

export default function FaqsPage() {
  const [category, setCategory] = useState<"All" | FaqEntry["category"]>("All");
  const [search, setSearch] = useState("");

  const items = useMemo(() => {
    const q = search.trim().toLowerCase();
    return FAQ_ITEMS.filter((item) => {
      if (category !== "All" && item.category !== category) return false;
      if (
        q &&
        !item.question.toLowerCase().includes(q) &&
        !item.answer.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [category, search]);

  return (
    <PortalPageShell
      eyebrow="Frequently Asked Questions"
      title="IRCTC Help FAQs"
      subtitle="Instant answers on ticket cancellations, Tatkal rules, PNR confirmation, and wallet refunds."
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "FAQs" },
      ]}
    >
      <div className="rounded-[24px] bg-white p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="overflow-x-auto no-scrollbar">
          <SlidingPillTabs
            variant="track"
            ariaLabel="FAQ categories"
            value={category}
            onChange={setCategory}
            options={[
              { value: "All", label: "All Topics" },
              { value: "Bookings", label: "Bookings" },
              { value: "Tatkal & PNR", label: "Tatkal & PNR" },
              { value: "Cancellations & Refunds", label: "Refunds" },
              { value: "Flights, Bus & Hotels", label: "Multi-Modal" },
            ]}
          />
        </div>
        <input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search questions..."
          className="h-11 rounded-[43px] bg-[#f4f4f7] px-4 text-sm sm:w-64"
        />
      </div>

      <div className="flex flex-col gap-3">
        {items.map((faq) => (
          <details key={faq.id} open className="filter-accordion rounded-[24px] bg-white p-6 group">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-medium text-[#171717]">
              <span>{faq.question}</span>
              <span className="rounded-full bg-[#f4f4f7] px-3 py-1 text-xs font-medium text-[#0072ed]">
                {faq.category}
              </span>
            </summary>
            <p className="mt-3 text-sm text-[#555555] leading-relaxed">{faq.answer}</p>
          </details>
        ))}
      </div>

      <div className="rounded-[24px] bg-white p-6 flex flex-wrap items-center justify-between gap-4">
        <p className="text-sm font-medium text-[#2b2b2b]">Still have a specific question?</p>
        <Link
          href="/contact"
          className="inline-flex h-11 items-center rounded-[43px] bg-[#0072ed] px-6 text-sm font-medium text-white pill-gloss-shadow"
        >
          Contact Support Team
        </Link>
      </div>
    </PortalPageShell>
  );
}
