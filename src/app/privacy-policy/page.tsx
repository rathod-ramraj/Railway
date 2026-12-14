import type { Metadata } from "next";
import { PortalPageShell } from "@/components/PortalPageShell";

export const metadata: Metadata = {
  title: "Privacy Policy | IRCTC",
  description: "How passenger data, contact details, and local session preferences are handled.",
};

export default function PrivacyPolicyPage() {
  return (
    <PortalPageShell
      eyebrow="Data Protection"
      title="Privacy Policy"
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Privacy Policy" },
      ]}
    >
      <article className="rounded-[24px] md:rounded-[32px] bg-white p-6 sm:p-10 flex flex-col gap-6 text-[15px] text-[#2b2b2b] leading-relaxed">
        <section>
          <h2 className="text-xl font-medium text-[#171717]">1. Local Demo Data Storage</h2>
          <p className="mt-2 text-[#555555]">
            All booking selections, saved master passengers, profile preferences, and E-Wallet balances
            are stored strictly in your browser&apos;s local storage (`localStorage`) so your flows remain
            fast, offline-friendly, and private.
          </p>
        </section>
        <section>
          <h2 className="text-xl font-medium text-[#171717]">2. Passenger & Journey Information</h2>
          <p className="mt-2 text-[#555555]">
            Passenger age, gender, berth preference, and email/mobile numbers are used solely to
            generate e-ticket PDF receipts and live journey notifications within this application.
          </p>
        </section>
        <section>
          <h2 className="text-xl font-medium text-[#171717]">3. Simulated Payments</h2>
          <p className="mt-2 text-[#555555]">
            Card numbers, UPI IDs, and net banking selections are validated client-side for demonstration
            and never transmitted to any external payment gateway or third-party server.
          </p>
        </section>
      </article>
    </PortalPageShell>
  );
}
