"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";

export interface SlidingPillOption<T extends string> {
  value: T;
  label: ReactNode;
}

interface SlidingPillTabsProps<T extends string> {
  options: SlidingPillOption<T>[];
  value: T;
  onChange: (value: T) => void;
  variant?: "outlined" | "track";
  pillTone?: "black" | "blue" | "mint";
  orientation?: "horizontal" | "vertical";
  size?: "sm" | "md" | "date" | "sidebar";
  className?: string;
  buttonClassName?: string;
  ariaLabel?: string;
}

export function SlidingPillTabs<T extends string>({
  options,
  value,
  onChange,
  variant = "outlined",
  pillTone = "black",
  orientation = "horizontal",
  size = "md",
  className = "",
  buttonClassName = "",
  ariaLabel,
}: SlidingPillTabsProps<T>) {
  const containerRef = useRef<HTMLDivElement>(null);
  const pillRef = useRef<HTMLSpanElement>(null);
  const btnRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const hasMountedRef = useRef(false);
  const isVertical = orientation === "vertical";

  useLayoutEffect(() => {
    const container = containerRef.current;
    const pill = pillRef.current;
    const activeBtn = btnRefs.current[value];
    if (!container || !pill) return;

    if (!activeBtn) {
      pill.style.opacity = "0";
      container.dataset.ready = "true";
      hasMountedRef.current = true;
      return;
    }

    const updatePosition = (animate: boolean) => {
      const btn = btnRefs.current[value];
      if (!btn || !pill || btn.offsetWidth === 0 || btn.offsetHeight === 0) return;

      const apply = () => {
        pill.style.transform = `translate3d(${btn.offsetLeft}px, ${btn.offsetTop}px, 0)`;
        pill.style.width = `${btn.offsetWidth}px`;
        pill.style.height = `${btn.offsetHeight}px`;
        pill.style.left = "0px";
        pill.style.top = "0px";
        pill.style.opacity = "1";
      };

      if (!animate || !hasMountedRef.current) {
        pill.style.transition = "none";
        apply();
        void pill.offsetWidth;
        pill.style.transition = "";
      } else {
        apply();
      }
      container.dataset.ready = "true";
      hasMountedRef.current = true;
    };

    updatePosition(hasMountedRef.current);

    const ro = new ResizeObserver(() => updatePosition(false));
    ro.observe(container);
    return () => ro.disconnect();
  }, [value, options.length, isVertical]);

  const isTrack = variant === "track";

  const pillRadiusClass =
    size === "sidebar"
      ? "rounded-[16px]"
      : size === "date"
        ? "rounded-[43px]"
        : "rounded-[22px]";

  const pillSurfaceClass =
    pillTone === "blue"
      ? "border border-[#0072ed] bg-[#deefff]"
      : pillTone === "mint"
        ? "border border-[#2fc21a] bg-[#d5ffcf]"
        : isTrack
          ? "bg-black pill-gloss-shadow"
          : "bg-black pill-gloss-shadow-strong";

  const getButtonSizeClass = () => {
    if (size === "sidebar") return "w-full rounded-[16px] px-3.5 py-2.5 text-left text-sm";
    if (size === "date") {
      return "min-w-[66px] sm:min-w-[72px] shrink-0 rounded-[43px] px-4 py-3 text-center";
    }
    if (size === "sm") return "rounded-[22px] px-3 py-1.5 text-xs";
    return isTrack
      ? "rounded-[22px] px-5 py-2 text-sm"
      : "rounded-[22px] px-3.5 py-2 text-[14px] tracking-[-0.02em]";
  };

  const getActiveTextClass = () => {
    if (pillTone === "blue") return "text-[#0072ed]";
    if (pillTone === "mint") return "text-[#125e07]";
    return "text-white";
  };

  const getActiveFallbackBg = () => {
    if (pillTone === "blue") return "border border-[#0072ed] bg-[#deefff] group-data-[ready=true]:border-transparent group-data-[ready=true]:bg-transparent";
    if (pillTone === "mint") return "border border-[#2fc21a] bg-[#d5ffcf] group-data-[ready=true]:border-transparent group-data-[ready=true]:bg-transparent";
    return isTrack
      ? "bg-black group-data-[ready=true]:bg-transparent"
      : "border border-transparent bg-black group-data-[ready=true]:bg-transparent";
  };

  const getInactiveClasses = () => {
    if (size === "date") {
      return "border border-transparent bg-[#f4f4f7] text-[#2b2b2b] hover:bg-[#e8e8ee]";
    }
    if (isTrack || isVertical) {
      return "text-[#2b2b2b] hover:text-black";
    }
    return "border border-[#dadada] bg-white text-[#2b2b2b] hover:border-black/30";
  };

  return (
    <div
      ref={containerRef}
      role="group"
      aria-label={ariaLabel}
      className={`group relative ${
        isVertical
          ? "flex flex-col gap-1 w-full"
          : isTrack
            ? "inline-flex items-center rounded-full bg-[#f4f4f7] p-1 gap-1"
            : "inline-flex items-center gap-1.5"
      } ${className}`}
    >
      <span
        ref={pillRef}
        aria-hidden="true"
        style={{ opacity: 0 }}
        className={`pointer-events-none absolute z-10 transition-[transform,width,height,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${pillRadiusClass} ${pillSurfaceClass}`}
      />

      {options.map((opt) => {
        const isActive = opt.value === value;
        return (
          <button
            key={opt.value}
            ref={(el) => {
              btnRefs.current[opt.value] = el;
            }}
            type="button"
            aria-pressed={isActive}
            onClick={() => onChange(opt.value)}
            className={`relative cursor-pointer whitespace-nowrap font-medium transition-colors duration-200 ${getButtonSizeClass()} ${
              isActive
                ? `${getActiveFallbackBg()} ${getActiveTextClass()}`
                : getInactiveClasses()
            } ${buttonClassName}`}
          >
            <span className="relative z-20 block">{opt.label}</span>
          </button>
        );
      })}
    </div>
  );
}
