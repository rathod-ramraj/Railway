"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { loginDemoUser } from "@/lib/platformStore";
import { PortalPageShell } from "@/components/PortalPageShell";

export default function RegisterPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [acceptTerms, setAcceptTerms] = useState(true);
  const [errorMsg, setErrorMsg] = useState("");

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (username.trim().length < 3) {
      setErrorMsg("User ID must be at least 3 characters.");
      return;
    }
    if (fullName.trim().length < 2) {
      setErrorMsg("Enter your full name.");
      return;
    }
    if (!email.includes("@")) {
      setErrorMsg("Enter a valid email address.");
      return;
    }
    if (phone.replace(/\D/g, "").length < 10) {
      setErrorMsg("Enter a valid 10-digit mobile number.");
      return;
    }
    if (password.length < 6) {
      setErrorMsg("Password must be at least 6 characters.");
      return;
    }
    if (password !== confirmPassword) {
      setErrorMsg("Passwords do not match.");
      return;
    }
    if (!acceptTerms) {
      setErrorMsg("Please accept Terms & Conditions to continue.");
      return;
    }

    loginDemoUser({ username, fullName, email, phone });
    router.push("/profile");
  };

  return (
    <PortalPageShell
      eyebrow="New Traveller Registration"
      title="Create IRCTC Account"
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Register" },
      ]}
    >
      <div className="mx-auto w-full max-w-[760px] rounded-[24px] md:rounded-[32px] bg-white p-6 sm:p-8 flex flex-col gap-5">
        <form onSubmit={handleRegister} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="reg-username" className="block text-[13px] font-medium text-[#8b8b8b] mb-1">
              Preferred User ID
            </label>
            <input
              id="reg-username"
              type="text"
              required
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="e.g. aarav_rail"
              className="w-full rounded-[16px] bg-[#f4f4f7] px-4 py-3 text-[15px] font-medium text-[#171717]"
            />
          </div>
          <div>
            <label htmlFor="reg-fullname" className="block text-[13px] font-medium text-[#8b8b8b] mb-1">
              Full Name
            </label>
            <input
              id="reg-fullname"
              type="text"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="As on Aadhaar / Passport"
              className="w-full rounded-[16px] bg-[#f4f4f7] px-4 py-3 text-[15px] font-medium text-[#171717]"
            />
          </div>
          <div>
            <label htmlFor="reg-email" className="block text-[13px] font-medium text-[#8b8b8b] mb-1">
              Email Address
            </label>
            <input
              id="reg-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@example.com"
              className="w-full rounded-[16px] bg-[#f4f4f7] px-4 py-3 text-[15px] font-medium text-[#171717]"
            />
          </div>
          <div>
            <label htmlFor="reg-phone" className="block text-[13px] font-medium text-[#8b8b8b] mb-1">
              Mobile Number
            </label>
            <input
              id="reg-phone"
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="9876543210"
              className="w-full rounded-[16px] bg-[#f4f4f7] px-4 py-3 text-[15px] font-medium text-[#171717]"
            />
          </div>
          <div>
            <label htmlFor="reg-pw" className="block text-[13px] font-medium text-[#8b8b8b] mb-1">
              Password (min 6 chars)
            </label>
            <input
              id="reg-pw"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full rounded-[16px] bg-[#f4f4f7] px-4 py-3 text-[15px] font-medium text-[#171717]"
            />
          </div>
          <div>
            <label htmlFor="reg-pw2" className="block text-[13px] font-medium text-[#8b8b8b] mb-1">
              Confirm Password
            </label>
            <input
              id="reg-pw2"
              type="password"
              required
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full rounded-[16px] bg-[#f4f4f7] px-4 py-3 text-[15px] font-medium text-[#171717]"
            />
          </div>

          <label className="sm:col-span-2 flex items-center gap-2.5 text-sm text-[#2b2b2b] cursor-pointer">
            <input
              type="checkbox"
              checked={acceptTerms}
              onChange={(e) => setAcceptTerms(e.target.checked)}
              className="h-4 w-4 accent-[#0072ed]"
            />
            <span>
              I agree to the{" "}
              <Link href="/terms" className="text-[#0072ed] underline">
                Terms & Conditions
              </Link>{" "}
              and{" "}
              <Link href="/privacy-policy" className="text-[#0072ed] underline">
                Privacy Policy
              </Link>
              .
            </span>
          </label>

          {errorMsg && (
            <div role="alert" className="sm:col-span-2 rounded-[14px] bg-red-50 border border-red-200 px-4 py-2.5 text-xs font-medium text-red-700">
              {errorMsg}
            </div>
          )}

          <button
            type="submit"
            className="sm:col-span-2 h-12 rounded-[43px] bg-[#0072ed] text-base font-medium text-white pill-gloss-shadow hover:bg-[#0062cc] cursor-pointer"
          >
            Create Account & Continue
          </button>
        </form>

        <p className="text-sm text-[#555555] text-center">
          Already registered?{" "}
          <Link href="/login" className="font-medium text-[#0072ed] hover:underline">
            Login here
          </Link>
        </p>
      </div>
    </PortalPageShell>
  );
}
