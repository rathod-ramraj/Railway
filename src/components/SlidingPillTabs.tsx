"use client";

import { useLayoutEffect, useRef } from "react";

export interface SlidingPillOption<T extends string> {
  value: T;
  label: string;
}

interface SlidingPillTabsProps<T extends string> {
  options: SlidingPillOption<T>[];
  value: T;
  onChange: (value: T) => void;
  variant?: "outlined" | "track";
  ariaLabel?: string;
}

export function SlidingPillTabs<T extends string>({
  options,
  value,
  onChange,
  variant = "outlined",
  ariaLabel,
}: SlidingPillTabsProps<T>) {
  const containerRef = useRef<HTMLDivElement>(null);
  const pillRef = useRef<HTMLSpanElement>(null);
  const btnRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const hasMountedRef = useRef(false);

  useLayoutEffect(() => {
    const container = containerRef.current;
    const pill = pillRef.current;
    const activeBtn = btnRefs.current[value];
    if (!container || !pill || !activeBtn) return;

    const updatePosition = (animate: boolean) => {
      const left = activeBtn.offsetLeft;
      const width = activeBtn.offsetWidth;

      if (!animate) {
        pill.style.transition = "none";
        pill.style.transform = `translate3d(${left}px, 0, 0)`;
        pill.style.width = `${width}px`;
        pill.style.opacity = "1";
        void pill.offsetWidth;
        pill.style.transition = "";
      } else {
        pill.style.transform = `translate3d(${left}px, 0, 0)`;
        pill.style.width = `${width}px`;
        pill.style.opacity = "1";
      }
      container.dataset.ready = "true";
    };

    updatePosition(hasMountedRef.current);
    hasMountedRef.current = true;

    const ro = new ResizeObserver(() => updatePosition(false));
    ro.observe(container);
    return () => ro.disconnect();
  }, [value, options.length]);

  const isTrack = variant === "track";

  return (
    <div
      ref={containerRef}
      role="group"
      aria-label={ariaLabel}
      className={`group relative inline-flex items-center ${
        isTrack
          ? "rounded-full bg-[#f4f4f7] p-1 gap-1"
          : "gap-1.5"
      }`}
    >
      <span
        ref={pillRef}
        aria-hidden="true"
        style={{ opacity: 0 }}
        className={`pointer-events-none absolute left-0 z-10 rounded-[22px] bg-black transition-[transform,width] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isTrack
            ? "top-1 bottom-1 pill-gloss-shadow"
            : "inset-y-0 pill-gloss-shadow-strong"
        }`}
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
            className={`relative cursor-pointer rounded-[22px] whitespace-nowrap font-medium transition-colors duration-200 ${
              isTrack
                ? "px-5 py-2 text-sm"
                : "px-3.5 py-2 text-[14px] tracking-[-0.02em]"
            } ${
              isActive
                ? isTrack
                  ? "bg-black group-data-[ready=true]:bg-transparent text-white"
                  : "border border-transparent bg-black group-data-[ready=true]:bg-transparent text-white"
                : isTrack
                  ? "text-[#2b2b2b] hover:text-black"
                  : "border border-[#dadada] bg-white text-[#2b2b2b] hover:border-black/30"
            }`}
          >
            <span className="relative z-20">{opt.label}</span>
          </button>
        );
      })}
    </div>
  );
}
