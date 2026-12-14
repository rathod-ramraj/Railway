"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { PROMO_CODES } from "@/data/platformData";
import {
  createPlatformBooking,
  generateNumericPnr,
  setCheckoutDraft,
  usePlatformStore,
  type BookedPassenger,
  type CheckoutDraft,
  type DemoUserProfile,
  type PlatformBooking,
  type SavedPassenger,
} from "@/lib/platformStore";
import { downloadBookingTicketPdf } from "@/lib/ticketPdf";
import { SlidingPillTabs } from "./SlidingPillTabs";

export function BookingStepper({
  activeStep,
  steps,
}: {
  activeStep: 1 | 2 | 3;
  steps?: [string, string, string];
}) {
  const labels = steps || ["Selection", "Traveller Details", "Payment & Ticket"];

  return (
    <div className="rounded-[24px] bg-white p-4 sm:px-6 sm:py-5 flex flex-wrap items-center justify-between gap-4">
      {labels.map((label, idx) => {
        const stepNum = (idx + 1) as 1 | 2 | 3;
        const isDone = stepNum < activeStep;
        const isCurrent = stepNum === activeStep;
        return (
          <div key={label} className="flex items-center gap-3">
            <span
              className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-bold transition-colors ${
                isCurrent
                  ? "bg-[#0072ed] text-white pill-gloss-shadow"
                  : isDone
                    ? "bg-[#d5ffcf] text-[#125e07]"
                    : "bg-[#f4f4f7] text-[#8b8b8b]"
              }`}
            >
              {isDone ? "✓" : stepNum}
            </span>
            <div>
              <p className="text-[12px] font-medium uppercase tracking-wider text-[#8b8b8b]">
                Step {stepNum}
              </p>
              <p
                className={`text-[15px] sm:text-[16px] font-medium ${
                  isCurrent ? "text-[#171717]" : isDone ? "text-[#125e07]" : "text-[#8b8b8b]"
                }`}
              >
                {label}
              </p>
            </div>
            {idx < 2 && (
              <span
                aria-hidden="true"
                className="hidden md:block ml-4 h-px w-14 lg:w-24 bg-[#e5e5e5]"
              />
            )}
          </div>
        );
      })}
    </div>
  );
}

function EmptyDraftState({ mode }: { mode: "trains" | "flights" | "bus" | "hotels" }) {
  const target =
    mode === "trains"
      ? "/trains/search"
      : mode === "flights"
        ? "/flights/search"
        : mode === "bus"
          ? "/bus/search"
          : "/hotels/search";

  return (
    <div className="rounded-[24px] md:rounded-[32px] bg-white p-8 sm:p-12 text-center flex flex-col items-center gap-4">
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#f0f7fe] text-2xl font-bold text-[#0072ed]">
        !
      </div>
      <h2 className="text-2xl font-medium text-[#171717]">No active booking session</h2>
      <p className="max-w-md text-[15px] text-[#555555]">
        Select a trip, class, seat, or room first to continue with passenger details and checkout.
      </p>
      <Link
        href={target}
        className="mt-2 inline-flex h-12 items-center justify-center rounded-[43px] bg-[#0072ed] px-7 text-[15px] font-medium text-white pill-gloss-shadow hover:bg-[#0062cc] transition-colors"
      >
        Explore Available Options
      </Link>
    </div>
  );
}

export function PassengersStepClient({
  expectedMode,
  nextHref,
  backHref,
}: {
  expectedMode: "trains" | "flights" | "bus" | "hotels";
  nextHref: string;
  backHref: string;
}) {
  const { store, hydrated } = usePlatformStore();
  const draft = store.checkoutDraft;

  if (!hydrated) {
    return (
      <div className="rounded-[24px] bg-white p-8 text-center text-sm text-[#8b8b8b]">
        Loading booking session...
      </div>
    );
  }

  if (!draft || draft.mode !== expectedMode) {
    return <EmptyDraftState mode={expectedMode} />;
  }

  return (
    <PassengersStepForm
      key={`${draft.mode}-${draft.itemId}-${draft.travellerCount}-${draft.selectedSeats?.join(",") || ""}`}
      draft={draft}
      user={store.user}
      savedPassengers={store.savedPassengers}
      expectedMode={expectedMode}
      nextHref={nextHref}
      backHref={backHref}
    />
  );
}

function PassengersStepForm({
  draft,
  user,
  savedPassengers,
  expectedMode,
  nextHref,
  backHref,
}: {
  draft: CheckoutDraft;
  user: DemoUserProfile | null;
  savedPassengers: SavedPassenger[];
  expectedMode: "trains" | "flights" | "bus" | "hotels";
  nextHref: string;
  backHref: string;
}) {
  const router = useRouter();
  const [passengers, setPassengers] = useState<CheckoutDraft["passengers"]>(() => {
    if (draft.passengers.length > 0) return draft.passengers;
    const count = Math.max(1, draft.selectedSeats?.length || draft.travellerCount || 1);
    return Array.from({ length: count }).map((_, i) => ({
      name: i === 0 && user ? user.fullName : "",
      age: "26",
      gender: "Male" as const,
      berthPreference: (draft.mode === "flights" ? "Window" : "Lower") as SavedPassenger["berthPreference"],
      mealPreference: "Veg" as const,
      idNumber: "",
    }));
  });
  const [contactEmail, setContactEmail] = useState(
    draft.contactEmail || user?.email || "ram.rathod@irctc-demo.in"
  );
  const [contactPhone, setContactPhone] = useState(draft.contactPhone || "9876543210");
  const [addZeroCancellation, setAddZeroCancellation] = useState(
    draft.addZeroCancellation ?? true
  );
  const [errorMsg, setErrorMsg] = useState("");

  const isBusFixedSeats = expectedMode === "bus" && (draft.selectedSeats?.length || 0) > 0;
  const maxTravellers = expectedMode === "hotels" ? (draft.roomsCount || 1) * 4 : 6;

  const updatePassenger = (
    idx: number,
    patch: Partial<CheckoutDraft["passengers"][number]>
  ) => {
    setPassengers((prev) => prev.map((p, i) => (i === idx ? { ...p, ...patch } : p)));
    setErrorMsg("");
  };

  const applySavedPassenger = (saved: SavedPassenger) => {
    setPassengers((prev) => {
      const emptyIdx = prev.findIndex((p) => !p.name.trim());
      if (emptyIdx >= 0) {
        return prev.map((p, idx) =>
          idx === emptyIdx
            ? {
                name: saved.name,
                age: String(saved.age),
                gender: saved.gender,
                berthPreference: saved.berthPreference,
                mealPreference: saved.mealPreference,
                idNumber: p.idNumber || "",
              }
            : p
        );
      }
      if (!isBusFixedSeats && prev.length < maxTravellers) {
        return [
          ...prev,
          {
            name: saved.name,
            age: String(saved.age),
            gender: saved.gender,
            berthPreference: saved.berthPreference,
            mealPreference: saved.mealPreference,
            idNumber: "",
          },
        ];
      }
      return prev.map((p, idx) =>
        idx === 0
          ? {
              ...p,
              name: saved.name,
              age: String(saved.age),
              gender: saved.gender,
              berthPreference: saved.berthPreference,
              mealPreference: saved.mealPreference,
            }
          : p
      );
    });
  };

  const handleContinue = (e: React.FormEvent) => {
    e.preventDefault();
    for (let i = 0; i < passengers.length; i++) {
      const p = passengers[i];
      if (p.name.trim().length < 2) {
        setErrorMsg(`Enter full name for Traveller ${i + 1}.`);
        return;
      }
      const ageNum = Number(p.age);
      if (Number.isNaN(ageNum) || ageNum < 1 || ageNum > 110) {
        setErrorMsg(`Enter a valid age (1–110) for ${p.name || `Traveller ${i + 1}`}.`);
        return;
      }
    }
    if (!contactEmail.includes("@")) {
      setErrorMsg("Enter a valid contact email for e-ticket delivery.");
      return;
    }
    const cleanPhone = contactPhone.replace(/\D/g, "");
    if (cleanPhone.length < 10) {
      setErrorMsg("Enter a valid 10-digit mobile number.");
      return;
    }

    setCheckoutDraft({
      ...draft,
      travellerCount: passengers.length,
      passengers,
      contactEmail: contactEmail.trim(),
      contactPhone: contactPhone.trim(),
      addZeroCancellation,
    });
    router.push(nextHref);
  };

  const quantityMultiplier =
    expectedMode === "hotels"
      ? (draft.nights || 1) * (draft.roomsCount || 1)
      : passengers.length;
  const baseTotal = draft.unitPrice * quantityMultiplier;
  const cancelCoverFee = addZeroCancellation ? (expectedMode === "trains" ? 0 : 199) : 0;

  return (
    <div className="flex flex-col gap-6">
      <BookingStepper activeStep={2} />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Form Column */}
        <form onSubmit={handleContinue} className="lg:col-span-8 flex flex-col gap-5">
          {/* Quick Master Passenger Prefill */}
          {savedPassengers.length > 0 && (
            <div className="rounded-[24px] bg-white p-5 flex flex-col gap-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-[14px] font-medium text-[#171717]">
                  Quick Fill from Saved Travellers
                </p>
                <Link
                  href="/profile"
                  className="text-xs font-medium text-[#0072ed] hover:underline"
                >
                  Manage Master List →
                </Link>
              </div>
              <div className="flex flex-wrap gap-2">
                {savedPassengers.map((sp) => (
                  <button
                    key={sp.id}
                    type="button"
                    onClick={() => applySavedPassenger(sp)}
                    className="rounded-full border border-[#dadada] bg-[#f4f4f7] px-4 py-2 text-xs font-medium text-[#2b2b2b] hover:border-[#0072ed] hover:bg-[#deefff] hover:text-[#0072ed] transition-colors cursor-pointer"
                  >
                    + {sp.name} ({sp.age}, {sp.berthPreference})
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Passenger / Guest Cards */}
          {passengers.map((p, idx) => (
            <section
              key={idx}
              className="rounded-[24px] bg-white p-5 sm:p-6 flex flex-col gap-4"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-black text-xs font-bold text-white">
                    {idx + 1}
                  </span>
                  <h2 className="text-lg font-medium text-[#171717]">
                    {expectedMode === "hotels"
                      ? idx === 0
                        ? "Primary Guest"
                        : `Guest ${idx + 1}`
                      : `Traveller ${idx + 1}`}
                  </h2>
                  {isBusFixedSeats && draft.selectedSeats?.[idx] && (
                    <span className="rounded-full bg-[#d5ffcf] px-3 py-1 text-xs font-medium text-[#125e07]">
                      Seat {draft.selectedSeats[idx]}
                    </span>
                  )}
                </div>

                {!isBusFixedSeats && passengers.length > 1 && (
                  <button
                    type="button"
                    onClick={() =>
                      setPassengers((prev) => prev.filter((_, i) => i !== idx))
                    }
                    className="text-xs font-medium text-red-600 hover:underline cursor-pointer"
                  >
                    Remove
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                <div className="sm:col-span-2">
                  <label className="block text-[13px] font-medium text-[#8b8b8b] mb-1">
                    Full Name (as per Gov ID)
                  </label>
                  <input
                    type="text"
                    required
                    value={p.name}
                    onChange={(e) => updatePassenger(idx, { name: e.target.value })}
                    placeholder="e.g. Rathod Ram"
                    className="w-full rounded-[16px] bg-[#f4f4f7] px-4 py-3 text-[15px] font-medium text-[#171717] placeholder:text-[#8b8b8b]"
                  />
                </div>

                <div>
                  <label className="block text-[13px] font-medium text-[#8b8b8b] mb-1">
                    Age
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={110}
                    required
                    value={p.age}
                    onChange={(e) => updatePassenger(idx, { age: e.target.value })}
                    className="w-full rounded-[16px] bg-[#f4f4f7] px-4 py-3 text-[15px] font-medium text-[#171717]"
                  />
                </div>

                <div>
                  <label className="block text-[13px] font-medium text-[#8b8b8b] mb-1">
                    Gender
                  </label>
                  <select
                    value={p.gender}
                    onChange={(e) =>
                      updatePassenger(idx, {
                        gender: e.target.value as SavedPassenger["gender"],
                      })
                    }
                    className="w-full rounded-[16px] bg-[#f4f4f7] px-4 py-3 text-[15px] font-medium text-[#171717]"
                  >
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                {expectedMode !== "hotels" && expectedMode !== "bus" && (
                  <div>
                    <label className="block text-[13px] font-medium text-[#8b8b8b] mb-1">
                      {expectedMode === "trains" ? "Berth Preference" : "Seat Preference"}
                    </label>
                    <select
                      value={p.berthPreference}
                      onChange={(e) =>
                        updatePassenger(idx, {
                          berthPreference: e.target.value as SavedPassenger["berthPreference"],
                        })
                      }
                      className="w-full rounded-[16px] bg-[#f4f4f7] px-4 py-3 text-[15px] font-medium text-[#171717]"
                    >
                      <option value="No Preference">No Preference</option>
                      {expectedMode === "trains" ? (
                        <>
                          <option value="Lower">Lower Berth</option>
                          <option value="Middle">Middle Berth</option>
                          <option value="Upper">Upper Berth</option>
                          <option value="Side Lower">Side Lower</option>
                          <option value="Side Upper">Side Upper</option>
                        </>
                      ) : (
                        <>
                          <option value="Window">Window Seat</option>
                          <option value="Lower">Aisle Seat</option>
                        </>
                      )}
                    </select>
                  </div>
                )}

                <div>
                  <label className="block text-[13px] font-medium text-[#8b8b8b] mb-1">
                    Meal Preference
                  </label>
                  <select
                    value={p.mealPreference}
                    onChange={(e) =>
                      updatePassenger(idx, {
                        mealPreference: e.target.value as SavedPassenger["mealPreference"],
                      })
                    }
                    className="w-full rounded-[16px] bg-[#f4f4f7] px-4 py-3 text-[15px] font-medium text-[#171717]"
                  >
                    <option value="Veg">Veg Meal</option>
                    <option value="Jain">Pure Jain</option>
                    <option value="Non-Veg">Non-Veg</option>
                    <option value="No Food">No Meal</option>
                  </select>
                </div>

                {expectedMode === "flights" && (
                  <div className="sm:col-span-2">
                    <label className="block text-[13px] font-medium text-[#8b8b8b] mb-1">
                      Passport / Gov ID (Optional for Domestic)
                    </label>
                    <input
                      type="text"
                      value={p.idNumber || ""}
                      onChange={(e) => updatePassenger(idx, { idNumber: e.target.value })}
                      placeholder="e.g. Z4829104"
                      className="w-full rounded-[16px] bg-[#f4f4f7] px-4 py-3 text-[15px] font-medium text-[#171717]"
                    />
                  </div>
                )}
              </div>
            </section>
          ))}

          {!isBusFixedSeats && passengers.length < maxTravellers && (
            <button
              type="button"
              onClick={() =>
                setPassengers((prev) => [
                  ...prev,
                  {
                    name: "",
                    age: "24",
                    gender: "Female",
                    berthPreference: expectedMode === "trains" ? "Lower" : "Window",
                    mealPreference: "Veg",
                    idNumber: "",
                  },
                ])
              }
              className="rounded-[24px] border border-dashed border-[#0072ed]/50 bg-white px-5 py-3.5 text-sm font-medium text-[#0072ed] hover:bg-[#f0f7fe] transition-colors cursor-pointer"
            >
              + Add Another {expectedMode === "hotels" ? "Guest" : "Passenger"} (Max {maxTravellers})
            </button>
          )}

          {/* Contact & Cancellation Cover */}
          <section className="rounded-[24px] bg-white p-5 sm:p-6 flex flex-col gap-4">
            <h2 className="text-lg font-medium text-[#171717]">
              Ticket Delivery & Cancellation Protection
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label className="block text-[13px] font-medium text-[#8b8b8b] mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  value={contactEmail}
                  onChange={(e) => setContactEmail(e.target.value)}
                  className="w-full rounded-[16px] bg-[#f4f4f7] px-4 py-3 text-[15px] font-medium text-[#171717]"
                />
              </div>
              <div>
                <label className="block text-[13px] font-medium text-[#8b8b8b] mb-1">
                  Mobile Number (WhatsApp & SMS Alerts)
                </label>
                <input
                  type="tel"
                  required
                  value={contactPhone}
                  onChange={(e) => setContactPhone(e.target.value)}
                  className="w-full rounded-[16px] bg-[#f4f4f7] px-4 py-3 text-[15px] font-medium text-[#171717]"
                />
              </div>
            </div>

            <label className="flex items-start justify-between gap-3 rounded-[18px] border border-[#2fc21a] bg-[#f0ffee] p-4 cursor-pointer">
              <div>
                <p className="text-sm font-bold text-[#125e07]">
                  ₹0 Cancellation Fee & Instant Full Refund Cover
                </p>
                <p className="text-xs text-[#125e07]/90 mt-0.5">
                  Cancel anytime before chart preparation / check-in for instant wallet refund.
                </p>
              </div>
              <input
                type="checkbox"
                checked={addZeroCancellation}
                onChange={(e) => setAddZeroCancellation(e.target.checked)}
                className="mt-1 h-5 w-5 accent-[#125e07]"
              />
            </label>
          </section>

          {errorMsg && (
            <div role="alert" className="rounded-[18px] border border-red-300 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
              {errorMsg}
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3">
            <Link
              href={backHref}
              className="inline-flex h-12 items-center justify-center rounded-[43px] bg-white px-6 text-sm font-medium text-[#171717] hover:bg-black hover:text-white transition-colors"
            >
              ← Back to Selection
            </Link>
            <button
              type="submit"
              className="inline-flex h-12 sm:h-14 items-center justify-center rounded-[43px] bg-[#0072ed] px-8 text-[16px] font-medium text-white pill-gloss-shadow hover:bg-[#0062cc] transition-colors cursor-pointer"
            >
              Continue to Payment →
            </button>
          </div>
        </form>

        {/* Sticky Trip Summary Card */}
        <aside className="lg:col-span-4 rounded-[24px] bg-white p-5 sm:p-6 flex flex-col gap-4 lg:sticky lg:top-6">
          <span className="inline-flex w-fit rounded-full bg-[#d5ffcf] px-3 py-1 text-xs font-medium text-[#125e07]">
            {draft.quotaOrPolicy}
          </span>
          <div>
            <h2 className="text-xl font-medium text-[#171717]">{draft.title}</h2>
            <p className="text-sm text-[#8b8b8b] mt-1">{draft.subtitle}</p>
          </div>

          <div className="rounded-[18px] bg-[#f4f4f7] p-4 flex flex-col gap-2 text-sm">
            <div className="flex justify-between">
              <span className="text-[#8b8b8b]">Route / Stay</span>
              <span className="font-medium text-right text-[#171717]">
                {draft.from} → {draft.to}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#8b8b8b]">Date</span>
              <span className="font-medium text-[#171717]">{draft.dateLabel}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#8b8b8b]">Class / Option</span>
              <span className="font-medium text-[#171717]">{draft.classOrRoom}</span>
            </div>
            {draft.boardingPoint && (
              <div className="flex justify-between gap-2">
                <span className="text-[#8b8b8b]">Boarding</span>
                <span className="font-medium text-right text-[#171717]">{draft.boardingPoint}</span>
              </div>
            )}
          </div>

          <div className="border-t border-[#ececec] pt-4 flex flex-col gap-2 text-sm">
            <div className="flex justify-between">
              <span className="text-[#555555]">
                Base Fare ({quantityMultiplier} × ₹{draft.unitPrice.toLocaleString("en-IN")})
              </span>
              <span className="font-medium">₹{baseTotal.toLocaleString("en-IN")}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#555555]">Cancellation Assurance</span>
              <span className="font-medium text-[#125e07]">
                {cancelCoverFee === 0 ? "Included (₹0)" : `₹${cancelCoverFee}`}
              </span>
            </div>
            <div className="flex justify-between border-t border-[#ececec] pt-3 text-lg font-bold text-[#171717]">
              <span>Estimated Total</span>
              <span>₹{(baseTotal + cancelCoverFee).toLocaleString("en-IN")}</span>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

export function PaymentStepClient({
  expectedMode,
  confirmationBaseHref,
  backHref,
}: {
  expectedMode: "trains" | "flights" | "bus" | "hotels";
  confirmationBaseHref: string;
  backHref: string;
}) {
  const router = useRouter();
  const { store, hydrated } = usePlatformStore();
  const draft = store.checkoutDraft;

  const [paymentMethod, setPaymentMethod] = useState<"upi" | "card" | "wallet" | "netbanking">("upi");
  const [upiId, setUpiId] = useState("rathodram@okicici");
  const [cardNumber, setCardNumber] = useState("4532 8890 1244 4821");
  const [cardExpiry, setCardExpiry] = useState("09/29");
  const [cardCvv, setCardCvv] = useState("418");
  const [bankName, setBankName] = useState("HDFC Bank");
  const [promoInput, setPromoInput] = useState("");
  const [appliedCode, setAppliedCode] = useState<string | null>(null);
  const [promoFeedback, setPromoFeedback] = useState<string | null>(null);
  const [processing, setProcessing] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  if (!hydrated) {
    return (
      <div className="rounded-[24px] bg-white p-8 text-center text-sm text-[#8b8b8b]">
        Preparing secure checkout...
      </div>
    );
  }

  if (!draft || draft.mode !== expectedMode) {
    return <EmptyDraftState mode={expectedMode} />;
  }

  const quantityMultiplier =
    expectedMode === "hotels"
      ? (draft.nights || 1) * (draft.roomsCount || 1)
      : Math.max(1, draft.passengers.length || draft.travellerCount);

  const baseFare = draft.unitPrice * quantityMultiplier;
  const coverFee = draft.addZeroCancellation && expectedMode !== "trains" ? 199 : 0;
  const taxesAndFees = Math.round(baseFare * 0.05) + coverFee;

  let discount = 0;
  if (appliedCode && PROMO_CODES[appliedCode]) {
    const rule = PROMO_CODES[appliedCode];
    discount = Math.min(rule.maxDiscount, Math.round((baseFare * rule.percent) / 100));
  }
  const totalPayable = Math.max(1, baseFare + taxesAndFees - discount);
  const walletBalance = store.user?.walletBalance ?? 6450;

  const handleApplyPromo = () => {
    const clean = promoInput.trim().toUpperCase();
    if (!clean) return;
    if (PROMO_CODES[clean]) {
      setAppliedCode(clean);
      setPromoFeedback(`Applied ${clean}: ${PROMO_CODES[clean].label}`);
    } else {
      setPromoFeedback("Invalid code. Try IRCTC15, FLAT45, RAIL100, HDFC700, or BUS40.");
    }
  };

  const handleCompletePayment = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (paymentMethod === "upi" && !upiId.includes("@")) {
      setErrorMsg("Enter a valid UPI ID (example: name@okicici).");
      return;
    }
    if (paymentMethod === "card") {
      if (cardNumber.replace(/\s+/g, "").length < 16 || cardCvv.length < 3) {
        setErrorMsg("Enter a valid 16-digit card number and 3-digit CVV.");
        return;
      }
    }
    if (paymentMethod === "wallet" && walletBalance < totalPayable) {
      setErrorMsg(`Insufficient IRCTC E-Wallet balance (₹${walletBalance}). Top up in Profile or choose UPI/Card.`);
      return;
    }

    setProcessing(true);
    setTimeout(() => {
      const pnr =
        expectedMode === "trains"
          ? generateNumericPnr()
          : `${expectedMode.slice(0, 3).toUpperCase()}${Math.floor(100000 + Math.random() * 899999)}`;
      const bookingId =
        expectedMode === "trains"
          ? `IRCTC-${pnr.slice(0, 6)}`
          : pnr;

      const assignedPassengers: BookedPassenger[] = draft.passengers.map((p, i) => {
        let seatAssignment = "";
        if (expectedMode === "trains") {
          const coachPrefix = draft.classOrRoom.includes("2A")
            ? "A1"
            : draft.classOrRoom.includes("SL")
              ? "S3"
              : "B2";
          seatAssignment = `${coachPrefix} / ${14 + i * 3} (${p.berthPreference.slice(0, 2).toUpperCase()})`;
        } else if (expectedMode === "flights") {
          seatAssignment = `${12 + i}${p.berthPreference === "Window" ? "A" : "C"}`;
        } else if (expectedMode === "bus") {
          seatAssignment = draft.selectedSeats?.[i] || `L${i + 3}`;
        } else {
          seatAssignment = `Room ${1102 + Math.floor(i / 2)}`;
        }
        return {
          name: p.name,
          age: Number(p.age) || 26,
          gender: p.gender,
          berthPreference: p.berthPreference,
          seatAssignment,
          mealPreference: p.mealPreference,
          status: "Confirmed",
        };
      });

      const methodLabel =
        paymentMethod === "upi"
          ? `UPI (${upiId})`
          : paymentMethod === "card"
            ? `Card •••• ${cardNumber.slice(-4)}`
            : paymentMethod === "wallet"
              ? "IRCTC E-Wallet"
              : `NetBanking (${bankName})`;

      const newBooking: PlatformBooking = {
        id: bookingId,
        pnr,
        mode: expectedMode,
        title: draft.title,
        subtitle: draft.subtitle,
        from: draft.from,
        to: draft.to,
        dateLabel: draft.dateLabel,
        departureTime: draft.departureTime,
        arrivalTime: draft.arrivalTime,
        classOrRoom: draft.classOrRoom,
        quotaOrPolicy: draft.quotaOrPolicy,
        passengers: assignedPassengers,
        baseFare,
        taxesAndFees,
        discount,
        totalPaid: totalPayable,
        promoCodeApplied: appliedCode || undefined,
        paymentMethod: methodLabel,
        contactEmail: draft.contactEmail,
        contactPhone: draft.contactPhone,
        status: "Confirmed",
        bookedAt: new Date().toLocaleDateString("en-GB", {
          day: "2-digit",
          month: "short",
          year: "numeric",
        }),
        metadata: {
          ...(draft.boardingPoint ? { boardingPoint: draft.boardingPoint } : {}),
          ...(draft.droppingPoint ? { droppingPoint: draft.droppingPoint } : {}),
        },
      };

      createPlatformBooking(newBooking);
      router.push(`${confirmationBaseHref}/${bookingId}`);
    }, 650);
  };

  return (
    <div className="flex flex-col gap-6">
      <BookingStepper activeStep={3} />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <form onSubmit={handleCompletePayment} className="lg:col-span-8 flex flex-col gap-5">
          {/* Promo Code */}
          <div className="rounded-[24px] bg-white p-5 sm:p-6 flex flex-col gap-3">
            <h2 className="text-lg font-medium text-[#171717]">Apply Offer / Promo Code</h2>
            <div className="flex flex-col sm:flex-row gap-2.5">
              <input
                type="text"
                value={promoInput}
                onChange={(e) => setPromoInput(e.target.value)}
                placeholder="Try IRCTC15, FLAT45, RAIL100, HDFC700, BUS40"
                className="flex-1 rounded-[18px] bg-[#f4f4f7] px-4 py-3 text-sm font-medium uppercase text-[#171717]"
              />
              <button
                type="button"
                onClick={handleApplyPromo}
                className="h-12 rounded-[43px] bg-black px-6 text-sm font-medium text-white pill-gloss-shadow hover:bg-[#0072ed] transition-colors cursor-pointer"
              >
                Apply Code
              </button>
            </div>
            <div className="overflow-x-auto no-scrollbar pb-0.5">
              <SlidingPillTabs
                ariaLabel="Available promo codes"
                size="sm"
                pillTone="mint"
                value={appliedCode || ""}
                onChange={(code) => {
                  setPromoInput(code);
                  setAppliedCode(code);
                  setPromoFeedback(`Applied ${code}: ${PROMO_CODES[code].label}`);
                }}
                options={Object.keys(PROMO_CODES).map((code) => ({
                  value: code,
                  label: code,
                }))}
              />
            </div>
            {promoFeedback && (
              <p className="text-xs font-medium text-[#125e07]">{promoFeedback}</p>
            )}
          </div>

          {/* Payment Methods */}
          <div className="rounded-[24px] bg-white p-5 sm:p-6 flex flex-col gap-5">
            <h2 className="text-lg font-medium text-[#171717]">Select Payment Method (Demo)</h2>
            <div className="overflow-x-auto no-scrollbar pb-1">
              <SlidingPillTabs
                variant="track"
                ariaLabel="Payment method"
                value={paymentMethod}
                onChange={setPaymentMethod}
                options={[
                  { value: "upi", label: "UPI" },
                  { value: "card", label: "Card" },
                  { value: "wallet", label: "E-Wallet" },
                  { value: "netbanking", label: "NetBanking" },
                ]}
              />
            </div>

            {paymentMethod === "upi" && (
              <div className="flex flex-col gap-3">
                <label className="text-[13px] font-medium text-[#8b8b8b]">
                  UPI ID / VPA (Google Pay, PhonePe, Paytm, BHIM)
                </label>
                <input
                  type="text"
                  value={upiId}
                  onChange={(e) => setUpiId(e.target.value)}
                  placeholder="username@upi"
                  className="w-full rounded-[16px] bg-[#f4f4f7] px-4 py-3 text-[15px] font-medium text-[#171717]"
                />
              </div>
            )}

            {paymentMethod === "card" && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div className="sm:col-span-2">
                  <label className="block text-[13px] font-medium text-[#8b8b8b] mb-1">
                    Card Number
                  </label>
                  <input
                    type="text"
                    value={cardNumber}
                    onChange={(e) => setCardNumber(e.target.value)}
                    className="w-full rounded-[16px] bg-[#f4f4f7] px-4 py-3 text-[15px] font-medium text-[#171717]"
                  />
                </div>
                <div>
                  <label className="block text-[13px] font-medium text-[#8b8b8b] mb-1">
                    Expiry (MM/YY)
                  </label>
                  <input
                    type="text"
                    value={cardExpiry}
                    onChange={(e) => setCardExpiry(e.target.value)}
                    className="w-full rounded-[16px] bg-[#f4f4f7] px-4 py-3 text-[15px] font-medium text-[#171717]"
                  />
                </div>
                <div>
                  <label className="block text-[13px] font-medium text-[#8b8b8b] mb-1">
                    CVV
                  </label>
                  <input
                    type="password"
                    maxLength={4}
                    value={cardCvv}
                    onChange={(e) => setCardCvv(e.target.value)}
                    className="w-full rounded-[16px] bg-[#f4f4f7] px-4 py-3 text-[15px] font-medium text-[#171717]"
                  />
                </div>
              </div>
            )}

            {paymentMethod === "wallet" && (
              <div className="rounded-[18px] bg-[#f0ffee] border border-[#2fc21a] p-4 flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-bold text-[#125e07]">IRCTC E-Wallet Balance</p>
                  <p className="text-xs text-[#125e07]/90 mt-0.5">
                    Zero payment gateway fee • Instant auto-refunds on cancellation
                  </p>
                </div>
                <p className="text-xl font-bold text-[#125e07]">
                  ₹{walletBalance.toLocaleString("en-IN")}
                </p>
              </div>
            )}

            {paymentMethod === "netbanking" && (
              <div>
                <label className="block text-[13px] font-medium text-[#8b8b8b] mb-1.5">
                  Choose Bank
                </label>
                <select
                  value={bankName}
                  onChange={(e) => setBankName(e.target.value)}
                  className="w-full rounded-[16px] bg-[#f4f4f7] px-4 py-3 text-[15px] font-medium text-[#171717]"
                >
                  <option value="HDFC Bank">HDFC Bank</option>
                  <option value="State Bank of India">State Bank of India (SBI)</option>
                  <option value="ICICI Bank">ICICI Bank</option>
                  <option value="Axis Bank">Axis Bank</option>
                  <option value="HSBC India">HSBC India</option>
                </select>
              </div>
            )}
          </div>

          {errorMsg && (
            <div role="alert" className="rounded-[18px] border border-red-300 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
              {errorMsg}
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3">
            <Link
              href={backHref}
              className="inline-flex h-12 items-center justify-center rounded-[43px] bg-white px-6 text-sm font-medium text-[#171717] hover:bg-black hover:text-white transition-colors"
            >
              ← Edit Travellers
            </Link>
            <button
              type="submit"
              disabled={processing}
              className="inline-flex h-12 sm:h-14 items-center justify-center rounded-[43px] bg-[#0072ed] px-8 text-[16px] font-medium text-white pill-gloss-shadow hover:bg-[#0062cc] disabled:opacity-60 transition-colors cursor-pointer"
            >
              {processing
                ? "Processing Payment..."
                : `Pay ₹${totalPayable.toLocaleString("en-IN")} Securely`}
            </button>
          </div>
        </form>

        {/* Fare Breakdown Summary */}
        <aside className="lg:col-span-4 rounded-[24px] bg-white p-5 sm:p-6 flex flex-col gap-4 lg:sticky lg:top-6">
          <h2 className="text-xl font-medium text-[#171717]">Fare Summary</h2>
          <div className="rounded-[18px] bg-[#f4f4f7] p-4">
            <p className="font-medium text-[#171717]">{draft.title}</p>
            <p className="text-xs text-[#8b8b8b] mt-1">
              {draft.from} → {draft.to} • {draft.dateLabel}
            </p>
            <p className="text-xs text-[#0072ed] font-medium mt-1">
              {draft.passengers.length} {draft.passengers.length === 1 ? "Traveller" : "Travellers"} • {draft.classOrRoom}
            </p>
          </div>

          <div className="flex flex-col gap-2.5 text-sm">
            <div className="flex justify-between">
              <span className="text-[#555555]">Base Fare</span>
              <span className="font-medium">₹{baseFare.toLocaleString("en-IN")}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#555555]">Taxes, GST & Protection</span>
              <span className="font-medium">₹{taxesAndFees.toLocaleString("en-IN")}</span>
            </div>
            {discount > 0 && (
              <div className="flex justify-between text-[#125e07] font-medium">
                <span>Promo Savings ({appliedCode})</span>
                <span>−₹{discount.toLocaleString("en-IN")}</span>
              </div>
            )}
            <div className="flex justify-between border-t border-[#ececec] pt-3 text-xl font-bold text-[#171717]">
              <span>Total Payable</span>
              <span>₹{totalPayable.toLocaleString("en-IN")}</span>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

export function ConfirmationViewClient({ bookingId }: { bookingId: string }) {
  const { store, hydrated } = usePlatformStore();
  const booking = store.bookings.find(
    (b) => b.id === bookingId || b.pnr === bookingId
  );

  if (!hydrated) {
    return (
      <div className="rounded-[24px] bg-white p-8 text-center text-sm text-[#8b8b8b]">
        Loading electronic ticket...
      </div>
    );
  }

  if (!booking) {
    return (
      <div className="rounded-[24px] bg-white p-8 sm:p-12 text-center flex flex-col items-center gap-4">
        <h2 className="text-2xl font-medium text-[#171717]">Booking not found</h2>
        <p className="text-sm text-[#555555] max-w-md">
          We couldn&apos;t locate reference <span className="font-bold">{bookingId}</span> in this browser session.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/my-bookings"
            className="inline-flex h-11 items-center rounded-[43px] bg-[#0072ed] px-6 text-sm font-medium text-white pill-gloss-shadow"
          >
            View My Bookings
          </Link>
          <Link
            href="/"
            className="inline-flex h-11 items-center rounded-[43px] bg-[#f4f4f7] px-6 text-sm font-medium text-[#171717]"
          >
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  const isCancelled = booking.status === "Cancelled";

  return (
    <div className="flex flex-col gap-6">
      {/* Status Banner */}
      <div
        className={`rounded-[24px] md:rounded-[32px] border p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 ${
          isCancelled
            ? "border-red-300 bg-red-50 text-red-900"
            : "border-[#2fc21a] bg-[#f0ffee] text-[#125e07]"
        }`}
      >
        <div>
          <p className="text-xs font-bold uppercase tracking-wider">
            {isCancelled ? "Ticket Cancelled & Refunded" : "Electronic Reservation Confirmed"}
          </p>
          <h2 className="mt-1 text-2xl sm:text-3xl font-bold tracking-tight">
            PNR / Ref: {booking.pnr}
          </h2>
          <p className="mt-1 text-sm opacity-90">
            Booking ID: {booking.id} • Paid ₹{booking.totalPaid.toLocaleString("en-IN")} via {booking.paymentMethod}
          </p>
        </div>

        <div className="print:hidden flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={() => downloadBookingTicketPdf(booking)}
            className="inline-flex h-11 items-center justify-center rounded-[43px] bg-[#0072ed] px-5 text-sm font-medium text-white pill-gloss-shadow hover:bg-[#0062cc] cursor-pointer"
          >
            Download PDF Ticket
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex h-11 items-center justify-center rounded-[43px] bg-white px-5 text-sm font-medium text-[#171717] border border-[#dadada] hover:bg-black hover:text-white transition-colors cursor-pointer"
          >
            Print
          </button>
        </div>
      </div>

      {/* Main Ticket Card */}
      <article className="rounded-[24px] md:rounded-[32px] bg-white p-6 sm:p-8 flex flex-col gap-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-[#ececec] pb-5">
          <div>
            <span className="inline-block rounded-full bg-[#f4f4f7] px-3 py-1 text-xs font-medium uppercase tracking-wider text-[#2b2b2b]">
              {booking.mode} Booking
            </span>
            <h3 className="mt-2 text-2xl font-medium text-[#171717]">{booking.title}</h3>
            <p className="text-sm text-[#8b8b8b]">{booking.subtitle}</p>
          </div>
          <div className="text-left sm:text-right">
            <p className="text-xs font-medium text-[#8b8b8b]">Travel / Check-in Date</p>
            <p className="text-lg font-bold text-[#171717]">{booking.dateLabel}</p>
            <p className="text-xs font-medium text-[#0072ed]">{booking.classOrRoom}</p>
          </div>
        </div>

        {/* Route Timeline */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 rounded-[20px] bg-[#f4f4f7] p-5 items-center">
          <div>
            <p className="text-xs text-[#8b8b8b]">Origin / Check-in</p>
            <p className="text-xl font-bold text-[#171717]">{booking.departureTime}</p>
            <p className="text-sm font-medium text-[#2b2b2b]">{booking.from}</p>
          </div>
          <div className="text-left sm:text-center">
            <span className="inline-block rounded-full bg-white px-4 py-1.5 text-xs font-medium text-[#2b2b2b]">
              {booking.quotaOrPolicy}
            </span>
          </div>
          <div className="text-left sm:text-right">
            <p className="text-xs text-[#8b8b8b]">Destination / Check-out</p>
            <p className="text-xl font-bold text-[#171717]">{booking.arrivalTime}</p>
            <p className="text-sm font-medium text-[#2b2b2b]">{booking.to}</p>
          </div>
        </div>

        {/* Passenger Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#ececec] text-xs font-medium uppercase text-[#8b8b8b]">
                <th className="py-3 pr-4">#</th>
                <th className="py-3 pr-4">Passenger / Guest</th>
                <th className="py-3 pr-4">Age / Gender</th>
                <th className="py-3 pr-4">Allocation / Seat</th>
                <th className="py-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#f0f0f0] text-sm">
              {booking.passengers.map((p, idx) => (
                <tr key={`${p.name}-${idx}`}>
                  <td className="py-3.5 pr-4 font-medium">{idx + 1}</td>
                  <td className="py-3.5 pr-4 font-medium text-[#171717]">{p.name}</td>
                  <td className="py-3.5 pr-4 text-[#555555]">
                    {p.age} yrs • {p.gender}
                  </td>
                  <td className="py-3.5 pr-4 font-bold text-[#0072ed]">{p.seatAssignment}</td>
                  <td className="py-3.5">
                    <span
                      className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${
                        p.status === "Confirmed"
                          ? "bg-[#d5ffcf] text-[#125e07]"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {p.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Receipt & Actions */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-t border-[#ececec] pt-5">
          <div className="text-sm text-[#555555]">
            <p>
              Contact: <span className="font-medium text-[#171717]">{booking.contactEmail}</span> •{" "}
              {booking.contactPhone}
            </p>
            <p className="mt-0.5">
              Base ₹{booking.baseFare.toLocaleString("en-IN")} + Taxes ₹
              {booking.taxesAndFees.toLocaleString("en-IN")}
              {booking.discount > 0 ? ` − Savings ₹${booking.discount.toLocaleString("en-IN")}` : ""}
              {" = "}
              <span className="font-bold text-[#171717]">
                ₹{booking.totalPaid.toLocaleString("en-IN")}
              </span>
            </p>
          </div>

          <div className="print:hidden flex flex-wrap gap-2.5">
            {!isCancelled && (
              <Link
                href={`/booking/cancellation?pnr=${encodeURIComponent(booking.pnr)}`}
                className="inline-flex h-11 items-center rounded-[43px] border border-red-200 bg-red-50 px-5 text-sm font-medium text-red-700 hover:bg-red-100 transition-colors"
              >
                Cancel Ticket
              </Link>
            )}
            <Link
              href="/my-bookings"
              className="inline-flex h-11 items-center rounded-[43px] bg-black px-6 text-sm font-medium text-white pill-gloss-shadow hover:bg-[#0072ed] transition-colors"
            >
              Go to My Bookings
            </Link>
          </div>
        </div>
      </article>
    </div>
  );
}
