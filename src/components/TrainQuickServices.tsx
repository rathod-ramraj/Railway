import Link from "next/link";
import { TRAIN_QUICK_SERVICES } from "@/data/travelData";

const SERVICE_ROUTES: Record<string, string> = {
  "running-status": "/services/running-status",
  "pnr-status": "/pnr-status",
  "metro-ticket": "/services/metro-ticket",
  "order-food": "/services/order-food",
  "train-by-name": "/services/trains-between-stations",
  "seat-availability": "/services/seat-availability",
  tatkal: "/services/tatkal",
  "station-status": "/services/station-status",
};

export function TrainQuickServices() {
  return (
    <section
      aria-label="Railway quick services"
      className="mx-auto w-full max-w-[1728px] px-4 sm:px-8 md:px-12 lg:px-14 xl:px-[58px]"
    >
      <div className="grid grid-cols-2 sm:grid-cols-4 xl:grid-cols-8 items-stretch rounded-[24px] md:rounded-[32px] bg-white p-2 sm:p-3 service-bar-shadow">
        {TRAIN_QUICK_SERVICES.map((service, idx) => (
          <div key={service.id} className="relative flex items-center">
            {idx > 0 && (
              <span
                aria-hidden="true"
                className="hidden xl:block h-[68px] w-px bg-[#ececec] shrink-0"
              />
            )}
            <Link
              href={SERVICE_ROUTES[service.id] || "/services"}
              className="group flex w-full flex-col items-center justify-center gap-3.5 sm:gap-5 rounded-[24px] px-3 py-4 sm:px-4 sm:py-5 text-center transition-colors hover:bg-[#f6f9fe]"
            >
              <span className="flex h-[52px] w-[52px] sm:h-[58px] sm:w-[58px] items-center justify-center rounded-full bg-[#f0f7fe] transition-transform group-hover:scale-105">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={service.icon}
                  alt=""
                  width={service.iconWidth}
                  height={service.iconHeight}
                />
              </span>
              <span className="text-[15px] sm:text-[18px] lg:text-[20px] font-medium leading-[1.2] tracking-[-0.02em] text-[#2b2b2b]">
                {service.lines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </span>
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}
