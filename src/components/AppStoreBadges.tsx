"use client";

interface AppStoreBadgesProps {
  size?: "sm" | "lg";
}

export function AppStoreBadges({ size = "sm" }: AppStoreBadgesProps) {
  const isLarge = size === "lg";

  return (
    <div
      className={`flex items-center flex-wrap ${
        isLarge ? "gap-3 sm:gap-[18.71px]" : "gap-[9.54px]"
      }`}
    >
      <a
        href="https://apps.apple.com"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Download on the App Store"
        className={`relative block shrink-0 overflow-hidden transition-transform hover:scale-[1.02] active:scale-[0.98] ${
          isLarge
            ? "h-[46px] w-[138px] sm:h-[58.63px] sm:w-[176.03px] rounded-[8.731px]"
            : "h-[29.896px] w-[89.761px] rounded-[4.452px]"
        }`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/brand/app-store-badges.png"
          alt="Download on the App Store"
          className="pointer-events-none absolute left-[-50.9%] top-[-208.41%] h-[516.43%] w-[305.78%] max-w-none"
        />
      </a>
      <a
        href="https://play.google.com"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Get it on Google Play"
        className={`relative block shrink-0 overflow-hidden transition-transform hover:scale-[1.02] active:scale-[0.98] ${
          isLarge
            ? "h-[45.6px] w-[138px] sm:h-[58.16px] sm:w-[176.14px] rounded-[9.355px]"
            : "h-[29.656px] w-[89.817px] rounded-[4.77px]"
        }`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/brand/app-store-badges.png"
          alt="Get it on Google Play"
          className="pointer-events-none absolute left-[-154.63%] top-[-210.12%] h-[520.61%] w-[305.6%] max-w-none"
        />
      </a>
    </div>
  );
}
