"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { loginDemoUser } from "@/lib/platformStore";
import { PortalPageShell } from "@/components/PortalPageShell";
import { SlidingPillTabs } from "@/components/SlidingPillTabs";

function LoginFormContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirect = searchParams.get("redirect") || "/profile";

  const [authMode, setAuthMode] = useState<"password" | "otp">("password");
  const [userId, setUserId] = useState("");
  const [password, setPassword] = useState("");
  const [mobile, setMobile] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const handlePasswordLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (userId.trim().length < 2) {
      setErrorMsg("Enter a valid IRCTC User ID or Email.");
      return;
    }
    if (authMode === "password" && password.length < 4) {
      setErrorMsg("Password must be at least 4 characters.");
      return;
    }
    if (authMode === "otp" && otp.trim() !== "1234") {
      setErrorMsg("Enter demo OTP 1234 sent to your mobile.");
      return;
    }

    loginDemoUser({
      username: authMode === "otp" ? `user_${mobile.slice(-4) || "demo"}` : userId.trim(),
      phone: mobile || undefined,
    });
    router.push(redirect);
  };

  const handleQuickDemo = () => {
    loginDemoUser({
      username: "rathodram",
      fullName: "Rathod Ram",
      email: "ram.rathod@irctc-demo.in",
      phone: "+91 98765 43210",
    });
    router.push(redirect);
  };

  return (
    <div className="mx-auto w-full max-w-[960px] grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
      <div className="lg:col-span-7 rounded-[24px] md:rounded-[32px] bg-white p-6 sm:p-8 flex flex-col gap-5">
        <div>
          <SlidingPillTabs
            variant="track"
            ariaLabel="Login method"
            value={authMode}
            onChange={(m) => {
              setAuthMode(m);
              setErrorMsg("");
            }}
            options={[
              { value: "password", label: "Password Login" },
              { value: "otp", label: "Mobile OTP (Demo)" },
            ]}
          />
        </div>

        <form onSubmit={handlePasswordLogin} className="flex flex-col gap-4">
          {authMode === "password" ? (
            <>
              <div>
                <label htmlFor="login-uid" className="block text-[13px] font-medium text-[#8b8b8b] mb-1">
                  IRCTC User ID or Email
                </label>
                <input
                  id="login-uid"
                  type="text"
                  required
                  value={userId}
                  onChange={(e) => setUserId(e.target.value)}
                  placeholder="e.g. rathodram"
                  className="w-full rounded-[16px] bg-[#f4f4f7] px-4 py-3 text-[15px] font-medium text-[#171717]"
                />
              </div>
              <div>
                <label htmlFor="login-pw" className="block text-[13px] font-medium text-[#8b8b8b] mb-1">
                  Password
                </label>
                <input
                  id="login-pw"
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full rounded-[16px] bg-[#f4f4f7] px-4 py-3 text-[15px] font-medium text-[#171717]"
                />
              </div>
            </>
          ) : (
            <>
              <div>
                <label htmlFor="login-mobile" className="block text-[13px] font-medium text-[#8b8b8b] mb-1">
                  Registered Mobile Number
                </label>
                <div className="flex gap-2">
                  <input
                    id="login-mobile"
                    type="tel"
                    required
                    value={mobile}
                    onChange={(e) => setMobile(e.target.value)}
                    placeholder="9876543210"
                    className="flex-1 rounded-[16px] bg-[#f4f4f7] px-4 py-3 text-[15px] font-medium text-[#171717]"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      setOtpSent(true);
                      setUserId(mobile || "9876543210");
                    }}
                    className="rounded-[43px] bg-black px-5 text-xs font-medium text-white cursor-pointer"
                  >
                    {otpSent ? "Resend OTP" : "Send OTP"}
                  </button>
                </div>
              </div>
              <div>
                <label htmlFor="login-otp" className="block text-[13px] font-medium text-[#8b8b8b] mb-1">
                  Enter OTP (use <span className="font-bold text-[#0072ed]">1234</span>)
                </label>
                <input
                  id="login-otp"
                  type="text"
                  required
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  placeholder="1234"
                  className="w-full rounded-[16px] bg-[#f4f4f7] px-4 py-3 text-[15px] font-medium text-[#171717]"
                />
              </div>
            </>
          )}

          {errorMsg && (
            <div role="alert" className="rounded-[14px] bg-red-50 border border-red-200 px-4 py-2.5 text-xs font-medium text-red-700">
              {errorMsg}
            </div>
          )}

          <button
            type="submit"
            className="mt-1 h-12 rounded-[43px] bg-[#0072ed] text-base font-medium text-white pill-gloss-shadow hover:bg-[#0062cc] transition-colors cursor-pointer"
          >
            Sign In
          </button>

          <button
            type="button"
            onClick={handleQuickDemo}
            className="h-12 rounded-[43px] border border-[#dadada] bg-[#f4f4f7] text-sm font-medium text-[#171717] hover:bg-black hover:text-white transition-colors cursor-pointer"
          >
            Instant 1-Click Demo Login (rathodram)
          </button>
        </form>

        <p className="text-sm text-[#555555] text-center">
          New to IRCTC Rail Connect?{" "}
          <Link href="/register" className="font-medium text-[#0072ed] hover:underline">
            Create an account
          </Link>
        </p>
      </div>

      <aside className="lg:col-span-5 rounded-[24px] md:rounded-[32px] bg-white p-6 sm:p-8 flex flex-col justify-between gap-6">
        <div className="flex flex-col gap-4">
          <span className="inline-flex w-fit rounded-full bg-[#d5ffcf] px-3 py-1 text-xs font-medium text-[#125e07]">
            IRCTC Unified Account
          </span>
          <h2 className="text-2xl font-medium text-[#171717]">
            One login for Trains, Flights, Buses & Stays
          </h2>
          <ul className="flex flex-col gap-3 text-sm text-[#2b2b2b]">
            <li className="flex items-start gap-2.5">
              <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#f0f7fe] text-xs font-bold text-[#0072ed]">
                ✓
              </span>
              <span>Access all booked PNRs, PDF e-tickets & instant cancellations</span>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#f0f7fe] text-xs font-bold text-[#0072ed]">
                ✓
              </span>
              <span>Save family master passengers for 10-second Tatkal checkout</span>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#f0f7fe] text-xs font-bold text-[#0072ed]">
                ✓
              </span>
              <span>Track ₹0 cancellation refunds inside IRCTC E-Wallet</span>
            </li>
          </ul>
        </div>

        <div className="rounded-[20px] bg-[#f4f4f7] p-4 text-xs text-[#555555]">
          Demo mode persists your session, wallet balance, and tickets directly in browser storage.
        </div>
      </aside>
    </div>
  );
}

export default function LoginPage() {
  return (
    <PortalPageShell
      eyebrow="IRCTC Member Access"
      title="Login to Your Account"
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Login" },
      ]}
    >
      <Suspense
        fallback={
          <div className="rounded-[24px] bg-white p-8 text-center text-sm text-[#8b8b8b]">
            Loading login form...
          </div>
        }
      >
        <LoginFormContent />
      </Suspense>
    </PortalPageShell>
  );
}
