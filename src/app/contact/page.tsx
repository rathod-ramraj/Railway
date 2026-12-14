"use client";

import { useState } from "react";
import Link from "next/link";
import { addPlatformNotification } from "@/lib/platformStore";
import { PortalPageShell } from "@/components/PortalPageShell";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState("Booking / PNR Issue");
  const [pnr, setPnr] = useState("");
  const [message, setMessage] = useState("");
  const [ticketId, setTicketId] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.includes("@") || !message.trim()) return;
    const ref = `TKT-${Math.floor(100000 + Math.random() * 899999)}`;
    addPlatformNotification({
      title: `Support Ticket ${ref} Logged`,
      message: `${topic}${pnr ? ` (PNR ${pnr})` : ""} received. Expected reply within 30 minutes.`,
      type: "alert",
      href: "/notifications",
    });
    setTicketId(ref);
    setMessage("");
  };

  return (
    <PortalPageShell
      eyebrow="24×7 Passenger Helpline"
      title="Contact Us"
      subtitle="Reach out for ticket refunds, PNR amendments, e-catering assistance, or partner travel agent queries."
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Contact Us" },
      ]}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-5 flex flex-col gap-4">
          <div className="rounded-[24px] bg-white p-6">
            <span className="rounded-full bg-[#d5ffcf] px-3 py-1 text-xs font-bold text-[#125e07]">
              Toll-Free Railway Helplines
            </span>
            <h2 className="mt-3 text-xl font-medium text-[#171717]">14646 & 139</h2>
            <p className="mt-1 text-sm text-[#555555]">
              Available 24×7 across India in Hindi, English, and regional languages.
            </p>
          </div>
          <div className="rounded-[24px] bg-white p-6">
            <h2 className="text-lg font-medium text-[#171717]">Registered Corporate Office</h2>
            <p className="mt-2 text-sm text-[#555555] leading-relaxed">
              IRCTC Internet Ticketing Centre, 11th Floor, B-148, Statesman House, Barakhamba Road,
              Connaught Place, New Delhi 110001
            </p>
            <p className="mt-2 text-sm font-medium text-[#0072ed]">care@irctc-portal-demo.in</p>
          </div>
          <div className="rounded-[24px] bg-white p-6 flex flex-wrap gap-2">
            <Link href="/help" className="rounded-full bg-[#f4f4f7] px-4 py-2 text-xs font-medium text-[#171717]">
              Help Center →
            </Link>
            <Link href="/faqs" className="rounded-full bg-[#f4f4f7] px-4 py-2 text-xs font-medium text-[#171717]">
              Read FAQs →
            </Link>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="lg:col-span-7 rounded-[24px] bg-white p-6 sm:p-8 flex flex-col gap-4"
        >
          <h2 className="text-xl font-medium text-[#171717]">Send a Message</h2>

          {ticketId && (
            <div role="status" className="rounded-[18px] border border-[#2fc21a] bg-[#f0ffee] p-4 text-sm text-[#125e07]">
              Ticket <strong>{ticketId}</strong> submitted. You can track status inside{" "}
              <Link href="/notifications" className="underline font-bold">
                Notifications
              </Link>
              .
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label className="block text-[13px] font-medium text-[#8b8b8b] mb-1">Full Name</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                className="w-full rounded-[16px] bg-[#f4f4f7] px-4 py-3 text-sm font-medium"
              />
            </div>
            <div>
              <label className="block text-[13px] font-medium text-[#8b8b8b] mb-1">Email</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full rounded-[16px] bg-[#f4f4f7] px-4 py-3 text-sm font-medium"
              />
            </div>
            <div>
              <label className="block text-[13px] font-medium text-[#8b8b8b] mb-1">Topic</label>
              <select
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="w-full rounded-[16px] bg-[#f4f4f7] px-4 py-3 text-sm font-medium"
              >
                <option>Booking / PNR Issue</option>
                <option>Refund & Cancellation</option>
                <option>Flight / Bus / Hotel Support</option>
                <option>E-Catering Food Feedback</option>
                <option>Travel Agent Partnership</option>
              </select>
            </div>
            <div>
              <label className="block text-[13px] font-medium text-[#8b8b8b] mb-1">
                PNR / Reference (Optional)
              </label>
              <input
                type="text"
                value={pnr}
                onChange={(e) => setPnr(e.target.value)}
                placeholder="e.g. 2418956320"
                className="w-full rounded-[16px] bg-[#f4f4f7] px-4 py-3 text-sm font-medium"
              />
            </div>
          </div>

          <div>
            <label className="block text-[13px] font-medium text-[#8b8b8b] mb-1">Message</label>
            <textarea
              required
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Tell us how we can assist your trip..."
              className="w-full rounded-[16px] bg-[#f4f4f7] px-4 py-3 text-sm font-medium"
            />
          </div>

          <button
            type="submit"
            className="h-12 w-full sm:w-fit rounded-[43px] bg-[#0072ed] px-8 text-sm font-medium text-white pill-gloss-shadow hover:bg-[#0062cc] cursor-pointer"
          >
            Submit Support Request
          </button>
        </form>
      </div>
    </PortalPageShell>
  );
}
