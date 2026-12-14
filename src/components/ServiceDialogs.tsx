"use client";

import { useEffect, useRef, useState } from "react";
import type { QuickServiceItem } from "@/data/travelData";
import { SlidingPillTabs } from "./SlidingPillTabs";

export function useDialogModal(open: boolean, onClose: () => void) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    let pressedOutside = false;
    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      );
    };

    const handleClose = () => {
      dialog.returnValue = "";
      onClose();
    };
    const handlePointerDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };
    const handlePointerUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) {
        dialog.close();
      }
      pressedOutside = false;
    };

    dialog.addEventListener("close", handleClose);
    dialog.addEventListener("pointerdown", handlePointerDown);
    dialog.addEventListener("pointerup", handlePointerUp);
    return () => {
      dialog.removeEventListener("close", handleClose);
      dialog.removeEventListener("pointerdown", handlePointerDown);
      dialog.removeEventListener("pointerup", handlePointerUp);
    };
  }, [onClose]);

  return dialogRef;
}

interface AuthModalProps {
  open: boolean;
  onClose: () => void;
  onAuthenticated: (username: string) => void;
}

export function AuthModal({ open, onClose, onAuthenticated }: AuthModalProps) {
  const dialogRef = useDialogModal(open, onClose);
  const [tab, setTab] = useState<"login" | "register">("login");
  const [userId, setUserId] = useState("");
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const displayName = userId.trim() || "Traveller";
    onAuthenticated(displayName);
    onClose();
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="auth-dialog-title"
      className="m-auto w-[min(92dvw,440px)] rounded-[28px] bg-white p-6 sm:p-8 text-[#171717] shadow-2xl border border-black/5"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-medium uppercase tracking-wider text-[#0072ed]">
            IRCTC Rail Connect
          </p>
          <h1 id="auth-dialog-title" className="mt-1 text-2xl font-medium tracking-[-0.02em]">
            {tab === "login" ? "Login to your account" : "Create IRCTC account"}
          </h1>
        </div>
        <button
          type="button"
          onClick={() => dialogRef.current?.close()}
          aria-label="Close login modal"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#f4f4f7] text-[#2b2b2b] hover:bg-black hover:text-white transition-colors cursor-pointer"
        >
          ✕
        </button>
      </div>

      <div className="mt-5">
        <SlidingPillTabs
          variant="track"
          ariaLabel="Authentication mode"
          value={tab}
          onChange={setTab}
          options={[
            { value: "login", label: "Login" },
            { value: "register", label: "Register" },
          ]}
        />
      </div>

      <form onSubmit={handleSubmit} className="mt-5 flex flex-col gap-4">
        <div>
          <label htmlFor="auth-userid" className="block text-xs font-medium text-[#8b8b8b] mb-1.5">
            IRCTC User ID
          </label>
          <input
            id="auth-userid"
            type="text"
            autoFocus
            required
            autoComplete="username"
            value={userId}
            onChange={(e) => setUserId(e.target.value)}
            placeholder="Enter username or mobile"
            className="w-full rounded-[16px] bg-[#f4f4f7] px-4 py-3 text-sm text-[#171717] placeholder:text-[#8b8b8b] border border-transparent focus:border-[#0072ed] focus:bg-white transition-colors"
          />
        </div>

        {tab === "register" && (
          <div>
            <label htmlFor="auth-email" className="block text-xs font-medium text-[#8b8b8b] mb-1.5">
              Email Address
            </label>
            <input
              id="auth-email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@example.com"
              className="w-full rounded-[16px] bg-[#f4f4f7] px-4 py-3 text-sm text-[#171717] placeholder:text-[#8b8b8b] border border-transparent focus:border-[#0072ed] focus:bg-white transition-colors"
            />
          </div>
        )}

        <div>
          <label htmlFor="auth-password" className="block text-xs font-medium text-[#8b8b8b] mb-1.5">
            Password
          </label>
          <input
            id="auth-password"
            type="password"
            required
            autoComplete={tab === "login" ? "current-password" : "new-password"}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            className="w-full rounded-[16px] bg-[#f4f4f7] px-4 py-3 text-sm text-[#171717] placeholder:text-[#8b8b8b] border border-transparent focus:border-[#0072ed] focus:bg-white transition-colors"
          />
        </div>

        <button
          type="submit"
          className="mt-2 h-12 w-full rounded-full bg-[#0072ed] text-base font-medium text-white pill-gloss-shadow hover:bg-[#0062cc] transition-colors cursor-pointer"
        >
          {tab === "login" ? "Sign In" : "Create Account"}
        </button>
      </form>
    </dialog>
  );
}

interface ServiceLookupModalProps {
  service: QuickServiceItem | null;
  onClose: () => void;
}

export function ServiceLookupModal({ service, onClose }: ServiceLookupModalProps) {
  const dialogRef = useDialogModal(Boolean(service), onClose);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="service-dialog-title"
      className="m-auto w-[min(92dvw,480px)] rounded-[28px] bg-white p-6 sm:p-8 text-[#171717] shadow-2xl border border-black/5"
    >
      {service && (
        <ServiceLookupContent
          key={service.id}
          service={service}
          onCloseRequest={() => dialogRef.current?.close()}
        />
      )}
    </dialog>
  );
}

function ServiceLookupContent({
  service,
  onCloseRequest,
}: {
  service: QuickServiceItem;
  onCloseRequest: () => void;
}) {
  const [query, setQuery] = useState("");
  const [result, setResult] = useState<string | null>(null);

  const handleCheck = (e: React.FormEvent) => {
    e.preventDefault();
    setResult(service.sampleOutput);
  };

  return (
    <>
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#f0f7fe]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={service.icon}
              alt=""
              width={service.iconWidth}
              height={service.iconHeight}
            />
          </div>
          <div>
            <h1 id="service-dialog-title" className="text-xl font-medium tracking-[-0.02em]">
              {service.label}
            </h1>
            <p className="text-xs text-[#8b8b8b] mt-0.5">{service.description}</p>
          </div>
        </div>
        <button
          type="button"
          onClick={onCloseRequest}
          aria-label="Close service dialog"
          className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#f4f4f7] text-[#2b2b2b] hover:bg-black hover:text-white transition-colors cursor-pointer"
        >
          ✕
        </button>
      </div>

      <form onSubmit={handleCheck} className="mt-6 flex flex-col gap-3">
        <label htmlFor="service-query-input" className="text-xs font-medium text-[#8b8b8b]">
          {service.inputLabel}
        </label>
        <input
          id="service-query-input"
          type="text"
          autoFocus
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={service.inputPlaceholder}
          className="w-full rounded-[18px] bg-[#f4f4f7] px-4 py-3 text-sm text-[#171717] placeholder:text-[#8b8b8b]"
        />
        <button
          type="submit"
          className="mt-1 h-12 w-full rounded-full bg-[#0072ed] text-base font-medium text-white pill-gloss-shadow hover:bg-[#0062cc] transition-colors cursor-pointer"
        >
          Check Now
        </button>
      </form>

      {result && (
        <div
          role="status"
          aria-live="polite"
          className="mt-5 rounded-[18px] border border-[#2fc21a] bg-[#f0ffee] p-4 text-sm text-[#125e07]"
        >
          <p className="font-medium">Live IRCTC Status</p>
          <p className="mt-1">{result}</p>
        </div>
      )}
    </>
  );
}

export interface BookingDraft {
  title: string;
  subtitle: string;
  price: number;
  badgeText?: string;
}

interface BookingModalProps {
  draft: BookingDraft | null;
  onClose: () => void;
}

export function BookingModal({ draft, onClose }: BookingModalProps) {
  const dialogRef = useDialogModal(Boolean(draft), onClose);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="booking-dialog-title"
      className="m-auto w-[min(92dvw,480px)] rounded-[28px] bg-white p-6 sm:p-8 text-[#171717] shadow-2xl border border-black/5"
    >
      {draft && (
        <BookingModalContent
          key={`${draft.title}-${draft.subtitle}`}
          draft={draft}
          onCloseRequest={() => dialogRef.current?.close()}
        />
      )}
    </dialog>
  );
}

function BookingModalContent({
  draft,
  onCloseRequest,
}: {
  draft: BookingDraft;
  onCloseRequest: () => void;
}) {
  const [passengerName, setPassengerName] = useState("");
  const [passengers, setPassengers] = useState(1);
  const [confirmedRef, setConfirmedRef] = useState<string | null>(null);

  const handleBook = (e: React.FormEvent) => {
    e.preventDefault();
    const randomCode = `IRCTC-${Math.floor(100000 + Math.random() * 900000)}`;
    setConfirmedRef(randomCode);
  };

  return (
    <>
      <div className="flex items-start justify-between gap-4">
        <div>
          {draft.badgeText && (
            <span className="inline-block rounded-full bg-[#d5ffcf] px-3 py-1 text-xs font-medium text-[#125e07] mb-2">
              {draft.badgeText}
            </span>
          )}
          <h1 id="booking-dialog-title" className="text-xl font-medium tracking-[-0.02em]">
            {draft.title}
          </h1>
          <p className="text-sm text-[#8b8b8b] mt-0.5">{draft.subtitle}</p>
        </div>
        <button
          type="button"
          onClick={onCloseRequest}
          aria-label="Close booking dialog"
          className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#f4f4f7] text-[#2b2b2b] hover:bg-black hover:text-white transition-colors cursor-pointer"
        >
          ✕
        </button>
      </div>

      {!confirmedRef ? (
        <form onSubmit={handleBook} className="mt-6 flex flex-col gap-4">
          <div>
            <label htmlFor="booking-passenger" className="block text-xs font-medium text-[#8b8b8b] mb-1.5">
              Primary Passenger / Guest Name
            </label>
            <input
              id="booking-passenger"
              type="text"
              autoFocus
              required
              value={passengerName}
              onChange={(e) => setPassengerName(e.target.value)}
              placeholder="Enter full name"
              className="w-full rounded-[16px] bg-[#f4f4f7] px-4 py-3 text-sm text-[#171717] placeholder:text-[#8b8b8b]"
            />
          </div>

          <div className="flex items-center justify-between rounded-[16px] bg-[#f4f4f7] px-4 py-3">
            <span className="text-sm font-medium text-[#2b2b2b]">Travellers</span>
            <div className="flex items-center gap-3">
              <button
                type="button"
                aria-label="Decrease travellers"
                onClick={() => setPassengers((p) => Math.max(1, p - 1))}
                className="h-8 w-8 rounded-full bg-white text-base font-medium border border-[#dadada] cursor-pointer"
              >
                −
              </button>
              <span className="w-6 text-center text-sm font-medium">{passengers}</span>
              <button
                type="button"
                aria-label="Increase travellers"
                onClick={() => setPassengers((p) => Math.min(6, p + 1))}
                className="h-8 w-8 rounded-full bg-white text-base font-medium border border-[#dadada] cursor-pointer"
              >
                +
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-[#ececec] pt-4">
            <div>
              <p className="text-xs text-[#8b8b8b]">Total Payable (₹0 cancellation fee)</p>
              <p className="text-2xl font-bold text-[#171717]">
                ₹{(draft.price * passengers).toLocaleString("en-IN")}
              </p>
            </div>
            <button
              type="submit"
              className="h-12 rounded-full bg-[#0072ed] px-7 text-base font-medium text-white pill-gloss-shadow hover:bg-[#0062cc] transition-colors cursor-pointer"
            >
              Confirm & Pay
            </button>
          </div>
        </form>
      ) : (
        <div role="status" aria-live="polite" className="mt-6 flex flex-col gap-4">
          <div className="rounded-[20px] border border-[#2fc21a] bg-[#f0ffee] p-5 text-[#125e07]">
            <p className="text-xs uppercase tracking-wider font-medium">Booking Confirmed</p>
            <p className="mt-1 text-xl font-bold">{confirmedRef}</p>
            <p className="mt-2 text-sm">
              Passenger: <span className="font-medium">{passengerName}</span> ({passengers}{" "}
              {passengers === 1 ? "traveller" : "travellers"}) — Total ₹
              {(draft.price * passengers).toLocaleString("en-IN")}
            </p>
          </div>
          <button
            type="button"
            onClick={onCloseRequest}
            className="h-12 w-full rounded-full bg-black text-white text-sm font-medium pill-gloss-shadow cursor-pointer"
          >
            Done
          </button>
        </div>
      )}
    </>
  );
}
