"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  addPlatformNotification,
  loginDemoUser,
  logoutDemoUser,
  updatePlatformStore,
  usePlatformStore,
  type DemoUserProfile,
  type SavedPassenger,
} from "@/lib/platformStore";
import { PortalPageShell } from "@/components/PortalPageShell";
import { SlidingPillTabs } from "@/components/SlidingPillTabs";

function AccountDetailsForm({
  user,
  onSaved,
}: {
  user: DemoUserProfile;
  onSaved: (msg: string) => void;
}) {
  const [fullName, setFullName] = useState(user.fullName);
  const [email, setEmail] = useState(user.email);
  const [phone, setPhone] = useState(user.phone);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updatePlatformStore((prev) => ({
      ...prev,
      user: prev.user
        ? { ...prev.user, fullName: fullName.trim(), email: email.trim(), phone: phone.trim() }
        : null,
    }));
    onSaved("Profile details updated.");
  };

  return (
    <form
      onSubmit={handleSaveProfile}
      className="rounded-[24px] bg-white p-6 sm:p-8 grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-[820px]"
    >
      <div>
        <label className="block text-[13px] font-medium text-[#8b8b8b] mb-1">Full Name</label>
        <input
          type="text"
          required
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          className="w-full rounded-[16px] bg-[#f4f4f7] px-4 py-3 text-[15px] font-medium text-[#171717]"
        />
      </div>
      <div>
        <label className="block text-[13px] font-medium text-[#8b8b8b] mb-1">Email</label>
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full rounded-[16px] bg-[#f4f4f7] px-4 py-3 text-[15px] font-medium text-[#171717]"
        />
      </div>
      <div>
        <label className="block text-[13px] font-medium text-[#8b8b8b] mb-1">Phone</label>
        <input
          type="tel"
          required
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          className="w-full rounded-[16px] bg-[#f4f4f7] px-4 py-3 text-[15px] font-medium text-[#171717]"
        />
      </div>
      <div className="sm:self-end">
        <button
          type="submit"
          className="h-12 rounded-[43px] bg-[#0072ed] px-7 text-sm font-medium text-white pill-gloss-shadow cursor-pointer"
        >
          Save Changes
        </button>
      </div>
    </form>
  );
}

function ProfileContent() {
  const searchParams = useSearchParams();
  const initialTab =
    searchParams.get("tab") === "wallet"
      ? "wallet"
      : searchParams.get("tab") === "passengers"
        ? "passengers"
        : "details";

  const { store, hydrated } = usePlatformStore();
  const [tab, setTab] = useState<"details" | "passengers" | "wallet">(initialTab);
  const [savedNotice, setSavedNotice] = useState<string | null>(null);

  const [newName, setNewName] = useState("");
  const [newAge, setNewAge] = useState("28");
  const [newGender, setNewGender] = useState<SavedPassenger["gender"]>("Male");
  const [newBerth, setNewBerth] = useState<SavedPassenger["berthPreference"]>("Lower");
  const [newMeal, setNewMeal] = useState<SavedPassenger["mealPreference"]>("Veg");
  const [topUpAmount, setTopUpAmount] = useState("1000");

  if (!hydrated) {
    return (
      <div className="rounded-[24px] bg-white p-8 text-center text-sm text-[#8b8b8b]">
        Loading profile...
      </div>
    );
  }

  if (!store.user) {
    return (
      <div className="rounded-[24px] md:rounded-[32px] bg-white p-8 sm:p-12 text-center flex flex-col items-center gap-4">
        <h2 className="text-2xl font-medium text-[#171717]">Sign in to view your Profile</h2>
        <p className="max-w-md text-sm text-[#555555]">
          Access your IRCTC E-Wallet, saved travellers, and booking history with your account.
        </p>
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() =>
              loginDemoUser({
                username: "rathodram",
                fullName: "Rathod Ram",
                email: "ram.rathod@irctc-demo.in",
                phone: "+91 98765 43210",
              })
            }
            className="h-12 rounded-[43px] bg-[#0072ed] px-7 text-sm font-medium text-white pill-gloss-shadow cursor-pointer"
          >
            Instant Demo Sign In
          </button>
          <Link
            href="/login"
            className="inline-flex h-12 items-center rounded-[43px] bg-[#f4f4f7] px-6 text-sm font-medium text-[#171717]"
          >
            Open Login Page
          </Link>
        </div>
      </div>
    );
  }

  const handleAddPassenger = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;
    const passenger: SavedPassenger = {
      id: `sp-${Date.now()}`,
      name: newName.trim(),
      age: Number(newAge) || 26,
      gender: newGender,
      berthPreference: newBerth,
      mealPreference: newMeal,
    };
    updatePlatformStore((prev) => ({
      ...prev,
      savedPassengers: [passenger, ...prev.savedPassengers],
    }));
    setNewName("");
    setSavedNotice(`Added ${passenger.name} to saved passengers.`);
  };

  const handleTopUp = (e: React.FormEvent) => {
    e.preventDefault();
    const amt = Math.max(100, Number(topUpAmount) || 0);
    updatePlatformStore((prev) => ({
      ...prev,
      user: prev.user
        ? { ...prev.user, walletBalance: prev.user.walletBalance + amt }
        : null,
    }));
    addPlatformNotification({
      title: "IRCTC E-Wallet Top-Up",
      message: `₹${amt.toLocaleString("en-IN")} added successfully to your IRCTC E-Wallet.`,
      type: "booking",
      href: "/profile?tab=wallet",
    });
    setSavedNotice(`Added ₹${amt.toLocaleString("en-IN")} to your E-Wallet.`);
  };

  return (
    <div className="flex flex-col gap-6">
      {/* User Summary Hero Strip */}
      <section className="rounded-[24px] md:rounded-[32px] bg-white p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-black text-xl font-bold text-white">
            {store.user.fullName
              .split(" ")
              .map((w) => w[0])
              .join("")
              .slice(0, 2)
              .toUpperCase()}
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h2 className="text-2xl font-medium text-[#171717]">{store.user.fullName}</h2>
              <span className="rounded-full bg-[#d5ffcf] px-3 py-0.5 text-xs font-medium text-[#125e07]">
                KYC Verified
              </span>
            </div>
            <p className="text-sm text-[#8b8b8b]">
              @{store.user.username} • {store.user.email} • Member since {store.user.joinedDate}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="rounded-[20px] bg-[#f4f4f7] px-5 py-3">
            <p className="text-xs font-medium text-[#8b8b8b]">E-Wallet Balance</p>
            <p className="text-xl font-bold text-[#125e07]">
              ₹{store.user.walletBalance.toLocaleString("en-IN")}
            </p>
          </div>
          <Link
            href="/my-bookings"
            className="inline-flex h-11 items-center rounded-[43px] bg-[#0072ed] px-5 text-sm font-medium text-white pill-gloss-shadow"
          >
            My Bookings ({store.bookings.length})
          </Link>
          <button
            type="button"
            onClick={() => logoutDemoUser()}
            className="h-11 rounded-[43px] border border-[#dadada] px-5 text-sm font-medium text-[#171717] hover:bg-black hover:text-white transition-colors cursor-pointer"
          >
            Sign Out
          </button>
        </div>
      </section>

      <div className="overflow-x-auto no-scrollbar pb-1">
        <SlidingPillTabs
          variant="track"
          ariaLabel="Profile sections"
          value={tab}
          onChange={(v) => {
            setTab(v);
            setSavedNotice(null);
          }}
          options={[
            { value: "details", label: "Account Details" },
            { value: "passengers", label: `Master Passengers (${store.savedPassengers.length})` },
            { value: "wallet", label: "IRCTC E-Wallet" },
          ]}
        />
      </div>

      {savedNotice && (
        <div role="status" className="rounded-[18px] border border-[#2fc21a] bg-[#f0ffee] px-5 py-3 text-sm font-medium text-[#125e07]">
          {savedNotice}
        </div>
      )}

      {tab === "details" && (
        <AccountDetailsForm
          key={`${store.user.id}-${store.user.fullName}-${store.user.email}-${store.user.phone}`}
          user={store.user}
          onSaved={setSavedNotice}
        />
      )}

      {tab === "passengers" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 rounded-[24px] bg-white p-6 flex flex-col gap-3">
            <h3 className="text-lg font-medium text-[#171717]">Saved Master List</h3>
            {store.savedPassengers.map((sp) => (
              <div
                key={sp.id}
                className="flex items-center justify-between gap-3 rounded-[18px] bg-[#f4f4f7] p-4"
              >
                <div>
                  <p className="font-medium text-[#171717]">{sp.name}</p>
                  <p className="text-xs text-[#555555]">
                    {sp.age} yrs • {sp.gender} • Berth: {sp.berthPreference} • Food: {sp.mealPreference}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    updatePlatformStore((prev) => ({
                      ...prev,
                      savedPassengers: prev.savedPassengers.filter((p) => p.id !== sp.id),
                    }))
                  }
                  className="text-xs font-medium text-red-600 hover:underline cursor-pointer"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>

          <form
            onSubmit={handleAddPassenger}
            className="lg:col-span-5 rounded-[24px] bg-white p-6 flex flex-col gap-3.5"
          >
            <h3 className="text-lg font-medium text-[#171717]">Add Frequent Traveller</h3>
            <input
              type="text"
              required
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              placeholder="Full Name"
              className="rounded-[16px] bg-[#f4f4f7] px-4 py-3 text-sm font-medium"
            />
            <div className="grid grid-cols-2 gap-3">
              <input
                type="number"
                min={1}
                max={110}
                value={newAge}
                onChange={(e) => setNewAge(e.target.value)}
                placeholder="Age"
                className="rounded-[16px] bg-[#f4f4f7] px-4 py-3 text-sm font-medium"
              />
              <select
                value={newGender}
                onChange={(e) => setNewGender(e.target.value as SavedPassenger["gender"])}
                className="rounded-[16px] bg-[#f4f4f7] px-4 py-3 text-sm font-medium"
              >
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <select
                value={newBerth}
                onChange={(e) =>
                  setNewBerth(e.target.value as SavedPassenger["berthPreference"])
                }
                className="rounded-[16px] bg-[#f4f4f7] px-4 py-3 text-sm font-medium"
              >
                <option value="Lower">Lower Berth</option>
                <option value="Side Lower">Side Lower</option>
                <option value="Upper">Upper Berth</option>
                <option value="Window">Window Seat</option>
              </select>
              <select
                value={newMeal}
                onChange={(e) =>
                  setNewMeal(e.target.value as SavedPassenger["mealPreference"])
                }
                className="rounded-[16px] bg-[#f4f4f7] px-4 py-3 text-sm font-medium"
              >
                <option value="Veg">Veg</option>
                <option value="Jain">Pure Jain</option>
                <option value="Non-Veg">Non-Veg</option>
                <option value="No Food">No Meal</option>
              </select>
            </div>
            <button
              type="submit"
              className="h-11 rounded-[43px] bg-[#0072ed] text-sm font-medium text-white pill-gloss-shadow cursor-pointer"
            >
              + Save Passenger
            </button>
          </form>
        </div>
      )}

      {tab === "wallet" && (
        <form
          onSubmit={handleTopUp}
          className="rounded-[24px] bg-white p-6 sm:p-8 flex flex-col gap-5 max-w-[640px]"
        >
          <div>
            <p className="text-xs font-medium uppercase text-[#8b8b8b]">Available Balance</p>
            <p className="text-3xl font-bold text-[#125e07] mt-1">
              ₹{store.user.walletBalance.toLocaleString("en-IN")}
            </p>
          </div>

          <div className="overflow-x-auto no-scrollbar pb-0.5">
            <SlidingPillTabs
              variant="track"
              ariaLabel="Quick wallet top-up amounts"
              value={topUpAmount}
              onChange={setTopUpAmount}
              options={["500", "1000", "2000", "5000"].map((amt) => ({
                value: amt,
                label: `+ ₹${amt}`,
              }))}
            />
          </div>

          <div className="flex gap-3">
            <input
              type="number"
              min={100}
              max={50000}
              value={topUpAmount}
              onChange={(e) => setTopUpAmount(e.target.value)}
              className="flex-1 rounded-[16px] bg-[#f4f4f7] px-4 py-3 text-base font-medium"
            />
            <button
              type="submit"
              className="h-12 rounded-[43px] bg-[#0072ed] px-7 text-sm font-medium text-white pill-gloss-shadow cursor-pointer"
            >
              Add Money (Demo)
            </button>
          </div>
        </form>
      )}
    </div>
  );
}

export default function ProfilePage() {
  return (
    <PortalPageShell
      eyebrow="IRCTC Member Portal"
      title="My Profile & E-Wallet"
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Profile" },
      ]}
    >
      <Suspense
        fallback={
          <div className="rounded-[24px] bg-white p-8 text-center text-sm text-[#8b8b8b]">
            Loading profile...
          </div>
        }
      >
        <ProfileContent />
      </Suspense>
    </PortalPageShell>
  );
}
