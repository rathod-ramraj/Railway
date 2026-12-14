import type { Metadata } from "next";
import { PortalPageShell } from "@/components/PortalPageShell";

export const metadata: Metadata = {
  title: "Terms & Conditions | IRCTC",
  description: "General rules and terms of service for booking Trains, Flights, Buses, and Hotels.",
};

export default function TermsPage() {
  return (
    <PortalPageShell
      eyebrow="Legal & Guidelines"
      title="Terms & Conditions"
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Terms & Conditions" },
      ]}
    >
      <article className="rounded-[24px] md:rounded-[32px] bg-white p-6 sm:p-10 flex flex-col gap-6 text-[15px] text-[#2b2b2b] leading-relaxed">
        <section>
          <h2 className="text-xl font-medium text-[#171717]">1. E-Ticket Validity & ID Proof</h2>
          <p className="mt-2 text-[#555555]">
            Passengers travelling on electronic reservation slips (ERS/PDF) must carry an original
            government-issued photo identity card (Aadhaar, Passport, Driving Licence, Voter ID, or PAN)
            during verification onboard.
          </p>
        </section>
        <section>
          <h2 className="text-xl font-medium text-[#171717]">2. Cancellations & ₹0 Assurance</h2>
          <p className="mt-2 text-[#555555]">
            Bookings covered by Zero Cancellation Assurance receive full base fare refunds when cancelled
            prior to chart preparation. Once charts are prepared, Indian Railways TDR rules apply.
          </p>
        </section>
        <section>
          <h2 className="text-xl font-medium text-[#171717]">3. Tatkal Booking Windows</h2>
          <p className="mt-2 text-[#555555]">
            AC Tatkal reservations open at 10:00 AM IST and Non-AC Sleeper Tatkal opens at 11:00 AM IST,
            one day in advance of train origination excluding the journey day.
          </p>
        </section>
        <section>
          <h2 className="text-xl font-medium text-[#171717]">4. Demo Platform Notice</h2>
          <p className="mt-2 text-[#555555]">
            This interactive frontend simulation stores reservations, E-Wallet balances, and administrative
            updates locally in your browser without processing live monetary charges.
          </p>
        </section>
      </article>
    </PortalPageShell>
  );
}
