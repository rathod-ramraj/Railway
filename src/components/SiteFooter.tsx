"use client";

import { useState } from "react";
import Link from "next/link";
import { FOOTER_COLUMNS } from "@/data/travelData";
import { AppStoreBadges } from "./AppStoreBadges";

export function SiteFooter() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  const resolveFooterHref = (label: string) => {
    switch (label) {
      case "Flights":
        return "/flights";
      case "Hotels":
        return "/hotels";
      case "Ferry":
        return "/bus";
      case "E-Catering":
        return "/services/order-food";
      case "E-Ticketing":
        return "/trains/search";
      case "Retiring Rooms":
        return "/services";
      case "Lounge":
        return "/services/station-status";
      case "Tour Packages":
        return "/recommended-destinations";
      case "Popular Routes":
        return "/popular-routes";
      case "Offers":
      case "MakeMyTrip":
      case "MP Tourism":
      case "Best Western Hotels":
      case "KTDC":
        return "/offers";
      case "About Us":
        return "/about";
      case "Contact Us":
        return "/contact";
      case "Help & Support":
        return "/help";
      case "Customer Reviews":
        return "/reviews";
      case "Travel Agents":
        return "/admin";
      case "FAQs":
        return "/faqs";
      case "Privacy Policy":
        return "/privacy-policy";
      case "Term & Conditions":
        return "/terms";
      case "Delhi":
        return "/trains/search?to=New+Delhi+(NDLS)";
      case "Mumbai":
        return "/trains/search?to=Bandra+Terminus";
      case "Chennai":
        return "/trains/search?to=Chennai+Central+(MAS)";
      case "Kolkata":
        return "/trains/search?to=Howrah+(HWH)";
      case "Goa":
        return "/hotels/search?city=Goa";
      case "Bangalore":
      case "Amritsar":
      case "Agra":
        return "/recommended-destinations";
      default:
        return "/trains/search";
    }
  };

  return (
    <footer className="mx-auto w-full max-w-[1728px] px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 pb-6 pt-2">
      <div className="rounded-[24px] md:rounded-[30px] bg-[#ececec] px-6 py-10 sm:px-10 sm:py-14 lg:px-[80px] lg:pt-[80px] lg:pb-[40px] flex flex-col gap-10 lg:gap-[60px]">
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-12 xl:gap-[120px]">
          {/* Brand + Newsletter + App Badges */}
          <div className="flex flex-col gap-8 lg:gap-[60px] lg:max-w-[467px] shrink-0">
            <div className="flex flex-col gap-5">
              <div className="relative h-[76px] w-[74px] sm:h-[103.119px] sm:w-[100.942px] overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/brand/irctc-logo.png"
                  alt="IRCTC Logo"
                  className="pointer-events-none absolute left-0 top-0 h-[121.39%] w-full max-w-none"
                />
              </div>
              <p className="text-lg sm:text-[20px] font-medium leading-[1.3] text-[#171717] max-w-[293px]">
                Indian Railway Catering and Tourism Corporation
              </p>
            </div>

            <div className="flex flex-col gap-2">
              <form
                onSubmit={handleSubscribe}
                className="flex items-center gap-3 rounded-[43px] bg-white pl-5 pr-1.5 py-1.5 w-full max-w-[355px]"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/icons/ui/mail.svg"
                  alt=""
                  width={24}
                  height={24}
                  className="shrink-0"
                />
                <span className="h-[28px] w-px bg-[#dadada] shrink-0" aria-hidden="true" />
                <label htmlFor="footer-newsletter-email" className="sr-only">
                  Your Email
                </label>
                <input
                  id="footer-newsletter-email"
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (subscribed) setSubscribed(false);
                  }}
                  placeholder="Your Email"
                  className="min-w-0 flex-1 bg-transparent text-[16px] font-medium tracking-[-0.02em] text-[#171717] placeholder:text-[#8b8b8b] focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Subscribe for travel updates"
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[43px] bg-[#0072ed] pill-gloss-shadow hover:bg-[#0062cc] transition-colors cursor-pointer"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/icons/ui/arrow-up-white.svg"
                    alt=""
                    width={24}
                    height={24}
                    className="rotate-90"
                  />
                </button>
              </form>
              {subscribed && (
                <p role="status" aria-live="polite" className="text-xs font-medium text-[#125e07] pl-3">
                  Subscribed to IRCTC fare alerts and updates.
                </p>
              )}
            </div>

            <AppStoreBadges size="sm" />
          </div>

          {/* 4 Footer Columns */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 sm:gap-10 xl:gap-[80px] 2xl:gap-[100px]">
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.title} className="flex flex-col gap-5 sm:gap-[30px]">
                <h2 className="text-[18px] font-medium text-[#171717]">{col.title}</h2>
                <ul className="flex flex-col gap-[10px]">
                  {col.links.map((label) => (
                    <li key={label}>
                      <Link
                        href={resolveFooterHref(label)}
                        className="text-[15px] sm:text-[16px] font-normal text-[#171717] hover:text-[#0072ed] hover:underline transition-colors"
                      >
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Divider & Attribution */}
        <div className="flex flex-col gap-6 sm:gap-[40px] lg:gap-[50px]">
          <div className="h-px w-full bg-black/15" />
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[14px] sm:text-[16px] text-[#171717]">
            <p>© 2026 Powered by IRCTC. All Rights Reserved</p>
            <a
              href="https://www.brixstudio.in"
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-solid hover:text-[#0072ed] transition-colors"
            >
              Design by Brix Studio
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
