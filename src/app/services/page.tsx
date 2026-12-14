import Link from "next/link";
import type { Metadata } from "next";
import { TRAIN_QUICK_SERVICES } from "@/data/travelData";
import { PortalPageShell } from "@/components/PortalPageShell";

export const metadata: Metadata = {
  title: "Railway Quick Services | IRCTC",
  description:
    "Access Train Running Status, PNR Status, Seat Availability, Tatkal Booking, Metro Tickets, Station Board, and E-Catering.",
};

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

export default function ServicesDirectoryPage() {
  return (
    <PortalPageShell
      activeMode="trains"
      eyebrow="IRCTC Rail Tools"
      title="Railway Quick Services"
      subtitle="Check live train locations, berth availability, station arrivals, Tatkal schedules, Metro passes, and in-seat dining."
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Quick Services" },
      ]}
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
        {TRAIN_QUICK_SERVICES.map((service) => (
          <Link
            key={service.id}
            href={SERVICE_ROUTES[service.id] || "/services"}
            className="group rounded-[24px] bg-white p-6 flex flex-col justify-between gap-5 service-bar-shadow hover:-translate-y-1 transition-all"
          >
            <div className="flex flex-col gap-4">
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#f0f7fe] group-hover:scale-105 transition-transform">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={service.icon}
                  alt=""
                  width={service.iconWidth}
                  height={service.iconHeight}
                />
              </span>
              <div>
                <h2 className="text-xl font-medium text-[#171717]">{service.label}</h2>
                <p className="mt-1.5 text-sm text-[#555555] leading-relaxed">
                  {service.description}
                </p>
              </div>
            </div>

            <span className="text-sm font-medium text-[#0072ed] group-hover:underline">
              Open Service →
            </span>
          </Link>
        ))}
      </div>
    </PortalPageShell>
  );
}
