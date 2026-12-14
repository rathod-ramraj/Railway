import Link from "next/link";
import type { Metadata } from "next";
import { PortalPageShell } from "@/components/PortalPageShell";

export const metadata: Metadata = {
  title: "Help & Support | IRCTC",
  description: "Self-service tools for cancellations, refunds, PNR status, and customer support.",
};

const HELP_TOPICS = [
  {
    title: "Cancel Ticket & Claim Full Refund",
    desc: "Cancel active train, flight, bus, or hotel bookings with ₹0 cancellation fee assurance.",
    cta: "Open Cancellation Portal",
    href: "/booking/cancellation",
  },
  {
    title: "Track Live PNR & Chart Status",
    desc: "Verify confirmed coach & berth allocations before departure.",
    cta: "Check PNR Status",
    href: "/pnr-status",
  },
  {
    title: "Track Live Train Running Position",
    desc: "View real-time station halts, expected arrivals, and platform numbers.",
    cta: "Track Running Train",
    href: "/services/running-status",
  },
  {
    title: "E-Wallet & Saved Travellers",
    desc: "Top up IRCTC E-Wallet or pre-save passengers for fast Tatkal booking.",
    cta: "Manage Profile",
    href: "/profile",
  },
  {
    title: "Order Meal Delivery On Berth",
    desc: "Schedule hot restaurant food to be delivered right to your train coach seat.",
    cta: "Browse E-Catering",
    href: "/services/order-food",
  },
  {
    title: "Talk to 24×7 Support Team",
    desc: "Submit a direct support ticket or access toll-free rail helplines.",
    cta: "Contact Us",
    href: "/contact",
  },
];

export default function HelpPage() {
  return (
    <PortalPageShell
      eyebrow="24×7 Self-Service Desk"
      title="Help & Support Center"
      subtitle="Quick shortcuts to resolve refunds, download e-tickets, and check live train advisories."
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Help & Support" },
      ]}
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {HELP_TOPICS.map((topic) => (
          <Link
            key={topic.title}
            href={topic.href}
            className="rounded-[24px] bg-white p-6 flex flex-col justify-between gap-4 hover:-translate-y-1 transition-transform"
          >
            <div>
              <h2 className="text-lg font-medium text-[#171717]">{topic.title}</h2>
              <p className="mt-1.5 text-sm text-[#555555] leading-relaxed">{topic.desc}</p>
            </div>
            <span className="text-sm font-medium text-[#0072ed]">{topic.cta} →</span>
          </Link>
        ))}
      </div>
    </PortalPageShell>
  );
}
