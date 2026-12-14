"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  MODE_TABS,
  NAV_LINKS,
  TRAIN_QUICK_SERVICES,
  type QuickServiceItem,
  type TravelMode,
} from "@/data/travelData";
import { ModeTabs } from "./ModeTabs";
import { AuthModal, ServiceLookupModal } from "./ServiceDialogs";

interface SiteHeaderProps {
  variant?: "hero" | "results";
  activeMode?: TravelMode;
}

const NAV_SERVICE_MAP: Record<string, QuickServiceItem> = {
  meal: TRAIN_QUICK_SERVICES[3],
  ewallet: {
    id: "ewallet",
    lines: ["IRCTC", "E-Wallet"],
    label: "IRCTC E-Wallet",
    icon: "/icons/services/pnr-status.svg",
    iconWidth: 32,
    iconHeight: 32,
    description: "Zero payment gateway charges with instant Tatkal checkout balance.",
    inputLabel: "Registered Mobile or Wallet ID",
    inputPlaceholder: "e.g. 98XXXXXXXX",
    sampleOutput: "E-Wallet Balance: ₹4,250.00 — Auto-pay ready for Tatkal & Train tickets.",
  },
  alerts: {
    id: "alerts",
    lines: ["Travel", "Alerts"],
    label: "Train & Travel Alerts",
    icon: "/icons/services/running-status.svg",
    iconWidth: 32,
    iconHeight: 32,
    description: "Real-time diversion, reschedule, and platform change advisories.",
    inputLabel: "Route or Train Number",
    inputPlaceholder: "e.g. 20495 or Mumbai - Delhi",
    sampleOutput: "No weather or track disruptions reported on Western & Northern corridors today.",
  },
  services: TRAIN_QUICK_SERVICES[0],
  contact: {
    id: "contact",
    lines: ["Contact", "IRCTC"],
    label: "24×7 IRCTC Support",
    icon: "/icons/benefits/support-24x7.svg",
    iconWidth: 24,
    iconHeight: 24,
    description: "Helpline 14646 / 139 • Query PNR refunds, TDR filing, or e-ticket support.",
    inputLabel: "Booking Reference / Query",
    inputPlaceholder: "Describe your issue or enter PNR",
    sampleOutput: "Support Ticket #IR-99412 logged. Average callback wait: under 3 minutes.",
  },
};

export function SiteHeader({
  variant = "hero",
  activeMode = "trains",
}: SiteHeaderProps) {
  const [authOpen, setAuthOpen] = useState(false);
  const [loggedInUser, setLoggedInUser] = useState<string | null>(null);
  const [activeNavService, setActiveNavService] = useState<QuickServiceItem | null>(
    null
  );
  const [drawerOpen, setDrawerOpen] = useState(false);
  const drawerRef = useRef<HTMLDialogElement>(null);

  const isHero = variant === "hero";

  useEffect(() => {
    const dialog = drawerRef.current;
    if (!dialog) return;

    if (drawerOpen && !dialog.open) {
      dialog.showModal();
    } else if (!drawerOpen && dialog.open) {
      dialog.close();
    }
  }, [drawerOpen]);

  useEffect(() => {
    const dialog = drawerRef.current;
    if (!dialog) return;
    const onClose = () => setDrawerOpen(false);
    dialog.addEventListener("close", onClose);
    return () => dialog.removeEventListener("close", onClose);
  }, []);

  return (
    <>
      <header className="relative z-20 w-full">
        <div
          className={`mx-auto flex items-center justify-between gap-4 ${
            isHero
              ? "px-4 py-3 sm:px-7 sm:py-4 lg:px-[30px] lg:py-[12px]"
              : "max-w-[1680px] px-4 py-4 sm:px-6 md:px-10 lg:px-14 xl:px-[72px] lg:py-[18px]"
          }`}
        >
          {/* Left: Logo + optional Mode Tabs on Results page */}
          <div className="flex items-center gap-6 lg:gap-12 xl:gap-20 min-w-0">
            <Link
              href="/"
              aria-label="IRCTC Home"
              className="relative block h-[38px] w-[37px] sm:h-[44.53px] sm:w-[43.83px] shrink-0 overflow-hidden"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/brand/irctc-logo.png"
                alt="IRCTC"
                className="pointer-events-none absolute left-0 top-0 h-[122.07%] w-full max-w-none"
              />
            </Link>

            {!isHero && (
              <div className="hidden lg:block">
                <ModeTabs activeMode={activeMode} compact />
              </div>
            )}
          </div>

          {/* Right: Desktop Nav + Login/Register */}
          <div className="hidden lg:flex items-center gap-6 xl:gap-[30px] shrink-0">
            <nav aria-label="Primary">
              <ul
                className={`flex items-center gap-4 xl:gap-[20px] text-[13px] xl:text-[14px] uppercase tracking-normal whitespace-nowrap ${
                  isHero ? "text-white" : "text-black"
                }`}
              >
                {NAV_LINKS.map((item) => (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => setActiveNavService(NAV_SERVICE_MAP[item.id])}
                      className={`cursor-pointer uppercase transition-opacity hover:opacity-75 py-1.5 ${
                        isHero ? "text-white" : "text-black"
                      }`}
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </nav>

            <button
              type="button"
              onClick={() => setAuthOpen(true)}
              className={`cursor-pointer rounded-[44px] border px-5 py-2.5 text-[14px] font-medium tracking-[-0.03em] uppercase whitespace-nowrap transition-colors ${
                isHero
                  ? "border-white text-white hover:bg-white hover:text-black"
                  : "border-black text-black hover:bg-black hover:text-white"
              }`}
            >
              {loggedInUser ? `Hi, ${loggedInUser}` : "Login/register"}
            </button>
          </div>

          {/* Mobile / Tablet Menu Button */}
          <div className="flex lg:hidden items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setAuthOpen(true)}
              className={`cursor-pointer rounded-full border px-3.5 py-2 text-xs font-medium uppercase tracking-tight whitespace-nowrap ${
                isHero
                  ? "border-white/90 text-white bg-black/20 backdrop-blur-xs"
                  : "border-black text-black"
              }`}
            >
              {loggedInUser ? loggedInUser : "Login"}
            </button>
            <button
              type="button"
              aria-label="Open navigation menu"
              aria-expanded={drawerOpen}
              aria-controls="mobile-nav-drawer"
              onClick={() => setDrawerOpen(true)}
              className={`inline-flex h-11 w-11 items-center justify-center rounded-full border cursor-pointer ${
                isHero
                  ? "border-white/80 bg-black/25 text-white backdrop-blur-xs"
                  : "border-black/20 bg-white text-black"
              }`}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M4 7h16M4 12h16M4 17h16"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Mode Tabs row on Search Results page */}
        {!isHero && (
          <div className="lg:hidden px-4 pb-2 flex justify-center">
            <ModeTabs activeMode={activeMode} compact />
          </div>
        )}
      </header>

      {/* Mobile Navigation Drawer (<dialog>) */}
      <dialog
        id="mobile-nav-drawer"
        ref={drawerRef}
        aria-label="Navigation menu"
        className="nav-drawer"
        onClick={(e) => {
          if (e.target === drawerRef.current) {
            setDrawerOpen(false);
          }
        }}
      >
        <div className="flex h-dvh w-[min(21rem,84dvw)] flex-col justify-between bg-white p-6 text-[#171717] shadow-2xl overflow-y-auto">
          <div>
            <div className="flex items-center justify-between pb-5 border-b border-[#ececec]">
              <Link
                href="/"
                onClick={() => setDrawerOpen(false)}
                className="flex items-center gap-3"
              >
                <span className="relative block h-10 w-10 overflow-hidden shrink-0">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/images/brand/irctc-logo.png"
                    alt=""
                    className="absolute left-0 top-0 h-[122.07%] w-full max-w-none"
                  />
                </span>
                <span className="text-lg font-medium tracking-tight">IRCTC</span>
              </Link>
              <button
                type="button"
                autoFocus
                aria-label="Close navigation menu"
                onClick={() => setDrawerOpen(false)}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#f4f4f7] text-[#171717] cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="mt-5">
              <p className="text-xs font-medium uppercase tracking-wider text-[#8b8b8b] mb-2">
                Book Travel
              </p>
              <ul className="flex flex-col gap-1">
                {MODE_TABS.map((tab) => {
                  const isActive = tab.id === activeMode;
                  return (
                    <li key={tab.id}>
                      <Link
                        href={tab.href}
                        onClick={() => setDrawerOpen(false)}
                        className={`flex items-center gap-3 rounded-2xl px-4 py-3 text-base font-medium ${
                          isActive ? "bg-black text-white" : "text-[#2b2b2b] hover:bg-[#f4f4f7]"
                        }`}
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={isActive ? tab.iconActive : tab.iconInactive}
                          alt=""
                          width={tab.iconWidth}
                          height={tab.iconHeight}
                        />
                        <span>{tab.label}</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="mt-6">
              <p className="text-xs font-medium uppercase tracking-wider text-[#8b8b8b] mb-2">
                IRCTC Services
              </p>
              <ul className="flex flex-col gap-1">
                {NAV_LINKS.map((item) => (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => {
                        setDrawerOpen(false);
                        setActiveNavService(NAV_SERVICE_MAP[item.id]);
                      }}
                      className="w-full text-left rounded-2xl px-4 py-3 text-base font-medium text-[#2b2b2b] hover:bg-[#f4f4f7] cursor-pointer"
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="pt-5 border-t border-[#ececec]">
            <button
              type="button"
              onClick={() => {
                setDrawerOpen(false);
                setAuthOpen(true);
              }}
              className="w-full h-12 rounded-full bg-[#0072ed] text-white font-medium text-sm uppercase tracking-wide pill-gloss-shadow cursor-pointer"
            >
              {loggedInUser ? `Signed in as ${loggedInUser}` : "Login / Register"}
            </button>
          </div>
        </div>
      </dialog>

      <AuthModal
        open={authOpen}
        onClose={() => setAuthOpen(false)}
        onAuthenticated={(u) => setLoggedInUser(u)}
      />
      <ServiceLookupModal
        service={activeNavService}
        onClose={() => setActiveNavService(null)}
      />
    </>
  );
}
