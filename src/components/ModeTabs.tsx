"use client";

import { useLayoutEffect, useRef } from "react";
import Link from "next/link";
import { MODE_TABS, type TravelMode } from "@/data/travelData";

interface ModeTabsProps {
  activeMode: TravelMode;
  compact?: boolean;
}

type TabRect = { left: number; width: number };

function getStoredRect(key: "hero" | "compact"): TabRect | null {
  try {
    const raw = sessionStorage.getItem(`irctc-mode-tab-${key}`);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<TabRect>;
    if (typeof parsed.left === "number" && typeof parsed.width === "number") {
      return { left: parsed.left, width: parsed.width };
    }
  } catch {
    // Ignore storage errors in restricted environments
  }
  return null;
}

function setStoredRect(key: "hero" | "compact", rect: TabRect) {
  try {
    sessionStorage.setItem(`irctc-mode-tab-${key}`, JSON.stringify(rect));
  } catch {
    // Ignore storage errors in restricted environments
  }
}

export function ModeTabs({ activeMode, compact = false }: ModeTabsProps) {
  const variantKey = compact ? "compact" : "hero";
  const navRef = useRef<HTMLElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const pillRef = useRef<HTMLSpanElement>(null);
  const linkRefs = useRef<Partial<Record<TravelMode, HTMLAnchorElement | null>>>({});

  useLayoutEffect(() => {
    const nav = navRef.current;
    const list = listRef.current;
    const pill = pillRef.current;
    const activeLink = linkRefs.current[activeMode];
    if (!nav || !list || !pill || !activeLink) return;

    const targetLeft = activeLink.offsetLeft;
    const targetWidth = activeLink.offsetWidth;
    const prevRect = getStoredRect(variantKey);

    let rafId = 0;
    if (prevRect && (prevRect.left !== targetLeft || prevRect.width !== targetWidth)) {
      pill.style.transition = "none";
      pill.style.transform = `translate3d(${prevRect.left}px, 0, 0)`;
      pill.style.width = `${prevRect.width}px`;
      pill.style.opacity = "1";
      nav.dataset.ready = "true";
      void pill.offsetWidth;
      rafId = requestAnimationFrame(() => {
        pill.style.transition = "";
        pill.style.transform = `translate3d(${targetLeft}px, 0, 0)`;
        pill.style.width = `${targetWidth}px`;
      });
    } else {
      pill.style.transition = "none";
      pill.style.transform = `translate3d(${targetLeft}px, 0, 0)`;
      pill.style.width = `${targetWidth}px`;
      pill.style.opacity = "1";
      nav.dataset.ready = "true";
      void pill.offsetWidth;
      rafId = requestAnimationFrame(() => {
        pill.style.transition = "";
      });
    }

    setStoredRect(variantKey, { left: targetLeft, width: targetWidth });

    const ro = new ResizeObserver(() => {
      const link = linkRefs.current[activeMode];
      if (!link || !pill) return;
      const nextLeft = link.offsetLeft;
      const nextWidth = link.offsetWidth;
      pill.style.transition = "none";
      pill.style.transform = `translate3d(${nextLeft}px, 0, 0)`;
      pill.style.width = `${nextWidth}px`;
      void pill.offsetWidth;
      pill.style.transition = "";
      setStoredRect(variantKey, { left: nextLeft, width: nextWidth });
    });

    ro.observe(list);
    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      if (pill) {
        const computed = getComputedStyle(pill);
        const matrix = new DOMMatrixReadOnly(computed.transform);
        const currentWidth = parseFloat(computed.width);
        if (!Number.isNaN(matrix.m41) && !Number.isNaN(currentWidth) && currentWidth > 0) {
          setStoredRect(variantKey, { left: matrix.m41, width: currentWidth });
        }
      }
    };
  }, [activeMode, variantKey]);

  const handleTabClick = (targetMode: TravelMode) => {
    const targetLink = linkRefs.current[targetMode];
    const pill = pillRef.current;
    if (pill && targetLink && targetMode !== activeMode) {
      pill.style.transform = `translate3d(${targetLink.offsetLeft}px, 0, 0)`;
      pill.style.width = `${targetLink.offsetWidth}px`;
    }
  };

  return (
    <nav
      ref={navRef}
      aria-label="Travel mode switcher"
      className="group inline-flex max-w-full items-center overflow-x-auto no-scrollbar rounded-[52px] bg-white p-1.5 shadow-sm"
    >
      <ul ref={listRef} className="relative flex items-center gap-0.5 sm:gap-1">
        <span
          ref={pillRef}
          aria-hidden="true"
          style={{ opacity: 0 }}
          className="pointer-events-none absolute inset-y-0 left-0 z-10 rounded-[44px] bg-black pill-gloss-shadow transition-[transform,width] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
        />

        {MODE_TABS.map((tab) => {
          const isActive = tab.id === activeMode;
          return (
            <li key={tab.id} className="shrink-0">
              <Link
                ref={(el) => {
                  linkRefs.current[tab.id] = el;
                }}
                href={tab.href}
                onClick={() => handleTabClick(tab.id)}
                aria-current={isActive ? "page" : undefined}
                className={`relative flex items-center justify-center gap-1.5 rounded-[44px] px-3.5 py-2.5 sm:px-5 sm:py-3 md:px-6 md:py-3.5 text-sm sm:text-base md:text-[20px] font-medium tracking-[-0.03em] whitespace-nowrap transition-colors duration-200 ${
                  isActive
                    ? "bg-black group-data-[ready=true]:bg-transparent text-white pill-gloss-shadow group-data-[ready=true]:shadow-none"
                    : "text-[#2b2b2b] hover:bg-[#f4f4f7]/70"
                }`}
              >
                <span className="relative z-20 flex items-center gap-1.5">
                  <span className="flex h-5 w-5 sm:h-6 sm:w-6 items-center justify-center shrink-0">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={isActive ? tab.iconActive : tab.iconInactive}
                      alt=""
                      width={tab.iconWidth}
                      height={tab.iconHeight}
                      className="block max-h-full max-w-full"
                    />
                  </span>
                  <span>{tab.label}</span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
