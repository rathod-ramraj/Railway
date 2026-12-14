"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { MODE_TABS, NAV_LINKS, type TravelMode } from "@/data/travelData";
import { logoutDemoUser, usePlatformStore } from "@/lib/platformStore";
import { ModeTabs } from "./ModeTabs";

interface SiteHeaderProps {
  variant?: "hero" | "results";
  activeMode?: TravelMode;
}

const NAV_ROUTE_MAP: Record<(typeof NAV_LINKS)[number]["id"], string> = {
  meal: "/services/order-food",
  ewallet: "/profile?tab=wallet",
  alerts: "/notifications",
  services: "/services",
  contact: "/contact",
};

export function SiteHeader({
  variant = "hero",
  activeMode = "trains",
}: SiteHeaderProps) {
  const { store } = usePlatformStore();
  const loggedInUser = store.user?.username || null;
  const unreadAlerts = store.notifications.filter((n) => !n.read).length;

  const [accountMenuOpen, setAccountMenuOpen] = useState(false);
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
      <header className="relative z-40 w-full">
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

          {/* Right: Desktop Nav + Login/Register or Account Menu */}
          <div className="hidden lg:flex items-center gap-6 xl:gap-[30px] shrink-0">
            <nav aria-label="Primary">
              <ul
                className={`flex items-center gap-4 xl:gap-[20px] text-[13px] xl:text-[14px] uppercase tracking-normal whitespace-nowrap ${
                  isHero ? "text-white" : "text-black"
                }`}
              >
                {NAV_LINKS.map((item) => (
                  <li key={item.id}>
                    <Link
                      href={NAV_ROUTE_MAP[item.id]}
                      className={`inline-flex items-center gap-1 uppercase transition-opacity hover:opacity-75 py-1.5 ${
                        isHero ? "text-white" : "text-black"
                      }`}
                    >
                      <span>{item.label}</span>
                      {item.id === "alerts" && unreadAlerts > 0 && (
                        <span
                          aria-label={`${unreadAlerts} unread`}
                          className="inline-block h-1.5 w-1.5 rounded-full bg-[#0072ed]"
                        />
                      )}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            {!loggedInUser ? (
              <Link
                href="/login"
                className={`inline-flex items-center justify-center rounded-[44px] border px-5 py-2.5 text-[14px] font-medium tracking-[-0.03em] uppercase whitespace-nowrap transition-colors ${
                  isHero
                    ? "border-white text-white hover:bg-white hover:text-black"
                    : "border-black text-black hover:bg-black hover:text-white"
                }`}
              >
                Login/register
              </Link>
            ) : (
              <div className="relative">
                <button
                  type="button"
                  aria-expanded={accountMenuOpen}
                  onClick={() => setAccountMenuOpen((v) => !v)}
                  className={`cursor-pointer rounded-[44px] border px-5 py-2.5 text-[14px] font-medium tracking-[-0.03em] uppercase whitespace-nowrap transition-colors ${
                    isHero
                      ? "border-white text-white hover:bg-white hover:text-black"
                      : "border-black text-black hover:bg-black hover:text-white"
                  }`}
                >
                  Hi, {loggedInUser}
                </button>

                {accountMenuOpen && (
                  <div className="absolute right-0 top-full z-50 mt-2 w-52 rounded-[20px] border border-[#ececec] bg-white p-2 text-[#171717] shadow-2xl">
                    <Link
                      href="/profile"
                      onClick={() => setAccountMenuOpen(false)}
                      className="block rounded-xl px-3.5 py-2 text-sm font-medium hover:bg-[#f4f4f7]"
                    >
                      My Profile & Wallet
                    </Link>
                    <Link
                      href="/my-bookings"
                      onClick={() => setAccountMenuOpen(false)}
                      className="block rounded-xl px-3.5 py-2 text-sm font-medium hover:bg-[#f4f4f7]"
                    >
                      My Bookings
                    </Link>
                    <Link
                      href="/pnr-status"
                      onClick={() => setAccountMenuOpen(false)}
                      className="block rounded-xl px-3.5 py-2 text-sm font-medium hover:bg-[#f4f4f7]"
                    >
                      PNR Status
                    </Link>
                    <Link
                      href="/notifications"
                      onClick={() => setAccountMenuOpen(false)}
                      className="block rounded-xl px-3.5 py-2 text-sm font-medium hover:bg-[#f4f4f7]"
                    >
                      Notifications {unreadAlerts > 0 ? `(${unreadAlerts})` : ""}
                    </Link>
                    <Link
                      href="/admin"
                      onClick={() => setAccountMenuOpen(false)}
                      className="block rounded-xl px-3.5 py-2 text-sm font-medium text-[#0072ed] hover:bg-[#f0f7fe]"
                    >
                      Admin Dashboard
                    </Link>
                    <button
                      type="button"
                      onClick={() => {
                        logoutDemoUser();
                        setAccountMenuOpen(false);
                      }}
                      className="mt-1 w-full rounded-xl px-3.5 py-2 text-left text-sm font-medium text-red-600 hover:bg-red-50 cursor-pointer"
                    >
                      Sign Out
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Mobile / Tablet Menu Button */}
          <div className="flex lg:hidden items-center gap-2.5 shrink-0">
            <Link
              href={loggedInUser ? "/profile" : "/login"}
              className={`inline-flex items-center justify-center rounded-full border px-3.5 py-2 text-xs font-medium uppercase tracking-tight whitespace-nowrap ${
                isHero
                  ? "border-white/90 text-white bg-black/20 backdrop-blur-xs"
                  : "border-black text-black"
              }`}
            >
              {loggedInUser ? loggedInUser : "Login"}
            </Link>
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
                IRCTC Services & Account
              </p>
              <ul className="flex flex-col gap-1">
                {NAV_LINKS.map((item) => (
                  <li key={item.id}>
                    <Link
                      href={NAV_ROUTE_MAP[item.id]}
                      onClick={() => setDrawerOpen(false)}
                      className="block w-full text-left rounded-2xl px-4 py-2.5 text-base font-medium text-[#2b2b2b] hover:bg-[#f4f4f7]"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    href="/my-bookings"
                    onClick={() => setDrawerOpen(false)}
                    className="block rounded-2xl px-4 py-2.5 text-base font-medium text-[#2b2b2b] hover:bg-[#f4f4f7]"
                  >
                    My Bookings
                  </Link>
                </li>
                <li>
                  <Link
                    href="/pnr-status"
                    onClick={() => setDrawerOpen(false)}
                    className="block rounded-2xl px-4 py-2.5 text-base font-medium text-[#2b2b2b] hover:bg-[#f4f4f7]"
                  >
                    PNR Status
                  </Link>
                </li>
                <li>
                  <Link
                    href="/admin"
                    onClick={() => setDrawerOpen(false)}
                    className="block rounded-2xl px-4 py-2.5 text-base font-medium text-[#0072ed] hover:bg-[#f0f7fe]"
                  >
                    Admin Dashboard
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-5 border-t border-[#ececec]">
            <Link
              href={loggedInUser ? "/profile" : "/login"}
              onClick={() => setDrawerOpen(false)}
              className="flex items-center justify-center w-full h-12 rounded-full bg-[#0072ed] text-white font-medium text-sm uppercase tracking-wide pill-gloss-shadow"
            >
              {loggedInUser ? `Profile (${loggedInUser})` : "Login / Register"}
            </Link>
          </div>
        </div>
      </dialog>
    </>
  );
}
