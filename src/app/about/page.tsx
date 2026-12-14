import Link from "next/link";
import type { Metadata } from "next";
import { PortalPageShell } from "@/components/PortalPageShell";

export const metadata: Metadata = {
  title: "About Us | IRCTC Rail & Multi-Transport",
  description: "Learn about IRCTC's unified ticketing platform spanning Trains, Flights, Buses, Metro & Hotels.",
};

export default function AboutPage() {
  return (
    <PortalPageShell
      eyebrow="About IRCTC Portal"
      title="Your Journey, Just a Tap Away"
      subtitle="Indian Railway Catering and Tourism Corporation powers seamless multi-transport travel booking for millions of passengers daily."
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "About Us" },
      ]}
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { stat: "1,400+", label: "Daily Express & Superfast Trains" },
          { stat: "₹0", label: "Platform Cancellation Fee Option" },
          { stat: "24×7", label: "Passenger Support (14646 / 139)" },
          { stat: "4 Modes", label: "Trains, Flights, Buses & Hotels" },
        ].map((item) => (
          <div key={item.label} className="rounded-[24px] bg-white p-6">
            <p className="text-3xl font-bold text-[#0072ed]">{item.stat}</p>
            <p className="mt-1.5 text-sm font-medium text-[#2b2b2b]">{item.label}</p>
          </div>
        ))}
      </div>

      <section className="rounded-[24px] md:rounded-[32px] bg-white p-6 sm:p-8 flex flex-col gap-4">
        <h2 className="text-2xl font-medium text-[#171717]">Why Book With Us</h2>
        <p className="text-[15px] text-[#555555] leading-relaxed">
          From Vande Bharat and Rajdhani Express rail corridors to zero-convenience-fee domestic &
          international airfares, electric intercity Volvo coaches, metro QR passes, and curated hotel
          stays — every step is engineered around transparent pricing, instant full refunds, and effortless
          mobile-first accessibility.
        </p>
        <div className="flex flex-wrap gap-3 pt-2">
          <Link
            href="/trains/search"
            className="inline-flex h-11 items-center rounded-[43px] bg-[#0072ed] px-6 text-sm font-medium text-white pill-gloss-shadow"
          >
            Search Trains
          </Link>
          <Link
            href="/popular-routes"
            className="inline-flex h-11 items-center rounded-[43px] bg-[#f4f4f7] px-6 text-sm font-medium text-[#171717]"
          >
            Explore Popular Routes
          </Link>
          <Link
            href="/reviews"
            className="inline-flex h-11 items-center rounded-[43px] bg-[#f4f4f7] px-6 text-sm font-medium text-[#171717]"
          >
            Customer Reviews
          </Link>
        </div>
      </section>
    </PortalPageShell>
  );
}
