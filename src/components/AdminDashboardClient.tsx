"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { TRAIN_DETAILS_MAP } from "@/data/platformData";
import type { TrainListingItem } from "@/data/travelData";
import {
  cancelPlatformBooking,
  updatePlatformStore,
  usePlatformStore,
  type AdminCoachRecord,
  type AdminEmployeeRecord,
  type AdminFareRule,
  type AdminMaintenanceRecord,
  type AdminStationRecord,
} from "@/lib/platformStore";
import { downloadCsvReport } from "@/lib/ticketPdf";
import { useDialogModal } from "./ServiceDialogs";
import { SlidingPillTabs } from "./SlidingPillTabs";

type AdminSection =
  | "overview"
  | "trains-stations"
  | "routes"
  | "coaches"
  | "fares"
  | "bookings-users"
  | "employees"
  | "maintenance"
  | "reports";

const NAV_ITEMS: { id: AdminSection; label: string; short: string }[] = [
  { id: "overview", label: "Dashboard & Analytics", short: "Overview" },
  { id: "trains-stations", label: "Trains & Stations", short: "Trains/Stn" },
  { id: "routes", label: "Routes & Schedules", short: "Routes" },
  { id: "coaches", label: "Coaches & Seats", short: "Coaches" },
  { id: "fares", label: "Fare Management", short: "Fares" },
  { id: "bookings-users", label: "Bookings & Users", short: "Bookings" },
  { id: "employees", label: "Employee Management", short: "Staff" },
  { id: "maintenance", label: "Train Maintenance", short: "Maintenance" },
  { id: "reports", label: "Reports & Revenue", short: "Reports" },
];

type ModalState =
  | { kind: "train"; mode: "add" | "edit"; item?: TrainListingItem }
  | { kind: "station"; mode: "add" | "edit"; item?: AdminStationRecord }
  | { kind: "coach"; mode: "add" | "edit"; item?: AdminCoachRecord }
  | { kind: "fare"; mode: "edit"; item: AdminFareRule }
  | { kind: "employee"; mode: "add" | "edit"; item?: AdminEmployeeRecord }
  | { kind: "maintenance"; mode: "add" | "edit"; item?: AdminMaintenanceRecord }
  | null;

export function AdminDashboardClient() {
  const { store, hydrated } = usePlatformStore();
  const [section, setSection] = useState<AdminSection>("overview");
  const [search, setSearch] = useState("");
  const [subTab, setSubTab] = useState<"primary" | "secondary">("primary");
  const [statusFilter, setStatusFilter] = useState("all");
  const [modal, setModal] = useState<ModalState>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const notify = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast((cur) => (cur === msg ? null : cur)), 3000);
  };

  const revenueStats = useMemo(() => {
    const confirmedOrDone = store.bookings.filter((b) => b.status !== "Cancelled");
    const totalRevenue = confirmedOrDone.reduce((s, b) => s + b.totalPaid, 0);
    const byMode = confirmedOrDone.reduce<Record<string, number>>((acc, b) => {
      acc[b.mode] = (acc[b.mode] || 0) + b.totalPaid;
      return acc;
    }, {});
    return {
      totalRevenue,
      totalBookings: store.bookings.length,
      confirmedCount: store.bookings.filter((b) => b.status === "Confirmed").length,
      activeTrains: store.admin.trains.length,
      totalUsers: store.admin.users.length,
      byMode,
    };
  }, [store.admin.trains.length, store.admin.users.length, store.bookings]);

  const query = search.trim().toLowerCase();

  if (!hydrated) {
    return (
      <div className="min-h-dvh bg-[#f6f6f6] flex items-center justify-center text-sm text-[#8b8b8b]">
        Loading IRCTC Operations Console...
      </div>
    );
  }

  return (
    <div className="min-h-dvh bg-[#f6f6f6] flex flex-col">
      {/* Top Admin Header matching Site Brand */}
      <header className="bg-white border-b border-[#ececec] px-4 sm:px-8 py-3.5 sticky top-0 z-30">
        <div className="mx-auto max-w-[1728px] flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Toggle admin sidebar"
              className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#f4f4f7] text-sm font-bold cursor-pointer"
            >
              ☰
            </button>
            <Link href="/" className="flex items-center gap-2.5">
              <span className="relative block h-9 w-9 overflow-hidden shrink-0">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/brand/irctc-logo.png"
                  alt="IRCTC"
                  className="pointer-events-none absolute left-0 top-0 h-[122%] w-full max-w-none"
                />
              </span>
              <div>
                <p className="text-base font-bold text-[#171717] leading-tight">
                  IRCTC Operations Admin
                </p>
                <p className="text-[11px] text-[#8b8b8b]">
                  Railway & Multi-Transport Control Center
                </p>
              </div>
            </Link>
          </div>

          <div className="flex items-center gap-2.5">
            <Link
              href="/my-bookings"
              className="hidden sm:inline-flex h-10 items-center rounded-[43px] bg-[#f4f4f7] px-4 text-xs font-medium text-[#171717] hover:bg-black hover:text-white transition-colors"
            >
              Customer Portal
            </Link>
            <Link
              href="/"
              className="inline-flex h-10 items-center rounded-[43px] bg-[#0072ed] px-5 text-xs font-medium text-white pill-gloss-shadow hover:bg-[#0062cc]"
            >
              Exit to Site
            </Link>
          </div>
        </div>
      </header>

      <div className="mx-auto w-full max-w-[1728px] flex-1 grid grid-cols-1 lg:grid-cols-12 gap-6 px-4 sm:px-8 py-6 items-start">
        {/* Sidebar Navigation */}
        <aside
          className={`${
            mobileMenuOpen ? "block" : "hidden"
          } lg:block lg:col-span-3 xl:col-span-2 rounded-[24px] bg-white p-3 lg:sticky lg:top-20`}
        >
          <p className="px-3 py-2 text-[11px] font-bold uppercase tracking-wider text-[#8b8b8b]">
            Management Modules
          </p>
          <nav aria-label="Admin sections">
            <SlidingPillTabs
              orientation="vertical"
              size="sidebar"
              ariaLabel="Admin sections"
              value={section}
              onChange={(nextId) => {
                setSection(nextId);
                setSearch("");
                setStatusFilter("all");
                setSubTab("primary");
                setMobileMenuOpen(false);
              }}
              options={NAV_ITEMS.map((item) => ({
                value: item.id,
                label: item.label,
              }))}
            />
          </nav>
        </aside>

        {/* Main Content Workspace */}
        <main className="lg:col-span-9 xl:col-span-10 flex flex-col gap-5 min-w-0">
          {toast && (
            <div role="status" className="rounded-[18px] border border-[#2fc21a] bg-[#f0ffee] px-5 py-3 text-sm font-medium text-[#125e07]">
              {toast}
            </div>
          )}

          {/* Overview */}
          {section === "overview" && (
            <div className="flex flex-col gap-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
                <div className="rounded-[24px] bg-white p-5">
                  <p className="text-xs font-medium text-[#8b8b8b]">Total Platform Revenue</p>
                  <p className="mt-1 text-2xl font-bold text-[#171717]">
                    ₹{revenueStats.totalRevenue.toLocaleString("en-IN")}
                  </p>
                  <p className="mt-1 text-xs font-medium text-[#125e07]">+18.4% vs last week</p>
                </div>
                <div className="rounded-[24px] bg-white p-5">
                  <p className="text-xs font-medium text-[#8b8b8b]">Active Bookings</p>
                  <p className="mt-1 text-2xl font-bold text-[#0072ed]">
                    {revenueStats.totalBookings}
                  </p>
                  <p className="mt-1 text-xs text-[#555555]">
                    {revenueStats.confirmedCount} upcoming trips
                  </p>
                </div>
                <div className="rounded-[24px] bg-white p-5">
                  <p className="text-xs font-medium text-[#8b8b8b]">Scheduled Fleet Trains</p>
                  <p className="mt-1 text-2xl font-bold text-[#171717]">
                    {revenueStats.activeTrains}
                  </p>
                  <p className="mt-1 text-xs text-[#555555]">
                    {store.admin.stations.length} monitored junctions
                  </p>
                </div>
                <div className="rounded-[24px] bg-white p-5">
                  <p className="text-xs font-medium text-[#8b8b8b]">Registered Travellers</p>
                  <p className="mt-1 text-2xl font-bold text-[#171717]">
                    {revenueStats.totalUsers}
                  </p>
                  <p className="mt-1 text-xs text-[#125e07]">
                    {store.admin.employees.length} active rail staff
                  </p>
                </div>
              </div>

              {/* Analytics Bar Visualization */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                <section className="lg:col-span-7 rounded-[24px] bg-white p-6 flex flex-col gap-4">
                  <h2 className="text-lg font-medium text-[#171717]">
                    Daily Booking Volume (Last 7 Days)
                  </h2>
                  <div className="grid grid-cols-7 gap-2 items-end h-44 pt-4">
                    {[
                      { day: "Mon", val: 62 },
                      { day: "Tue", val: 78 },
                      { day: "Wed", val: 84 },
                      { day: "Thu", val: 70 },
                      { day: "Fri", val: 95 },
                      { day: "Sat", val: 100 },
                      { day: "Sun", val: 88 },
                    ].map((bar) => (
                      <div key={bar.day} className="flex flex-col items-center gap-2 h-full justify-end">
                        <span className="text-[11px] font-bold text-[#0072ed]">{bar.val}%</span>
                        <div
                          style={{ height: `${Math.max(18, bar.val * 0.72)}%` }}
                          className="w-full max-w-[38px] rounded-t-xl bg-[#0072ed] pill-gloss-shadow"
                        />
                        <span className="text-xs font-medium text-[#8b8b8b]">{bar.day}</span>
                      </div>
                    ))}
                  </div>
                </section>

                <section className="lg:col-span-5 rounded-[24px] bg-white p-6 flex flex-col gap-3">
                  <h2 className="text-lg font-medium text-[#171717]">Revenue by Mode</h2>
                  {["trains", "flights", "hotels", "bus", "metro", "food"].map((modeKey) => {
                    const amount = revenueStats.byMode[modeKey] || 0;
                    const pct =
                      revenueStats.totalRevenue > 0
                        ? Math.round((amount / revenueStats.totalRevenue) * 100)
                        : 0;
                    return (
                      <div key={modeKey} className="flex flex-col gap-1">
                        <div className="flex justify-between text-xs font-medium">
                          <span className="uppercase text-[#2b2b2b]">{modeKey}</span>
                          <span className="font-bold text-[#171717]">
                            ₹{amount.toLocaleString("en-IN")} ({pct}%)
                          </span>
                        </div>
                        <div className="h-2.5 rounded-full bg-[#f4f4f7] overflow-hidden">
                          <div
                            style={{ width: `${Math.max(pct, amount > 0 ? 6 : 0)}%` }}
                            className="h-full rounded-full bg-black"
                          />
                        </div>
                      </div>
                    );
                  })}
                </section>
              </div>

              {/* Recent Bookings Table */}
              <section className="rounded-[24px] bg-white p-6 overflow-x-auto">
                <div className="flex items-center justify-between gap-3 mb-4">
                  <h2 className="text-lg font-medium text-[#171717]">Latest Transactions</h2>
                  <button
                    type="button"
                    onClick={() => setSection("bookings-users")}
                    className="text-xs font-medium text-[#0072ed] hover:underline cursor-pointer"
                  >
                    Manage All Bookings →
                  </button>
                </div>
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="border-b border-[#ececec] text-xs uppercase text-[#8b8b8b]">
                      <th className="py-2.5 pr-4">PNR / ID</th>
                      <th className="py-2.5 pr-4">Mode</th>
                      <th className="py-2.5 pr-4">Service</th>
                      <th className="py-2.5 pr-4">Amount</th>
                      <th className="py-2.5">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#f4f4f7]">
                    {store.bookings.slice(0, 6).map((b) => (
                      <tr key={b.id}>
                        <td className="py-3 pr-4 font-bold">{b.pnr}</td>
                        <td className="py-3 pr-4 uppercase text-xs font-medium">{b.mode}</td>
                        <td className="py-3 pr-4 text-[#2b2b2b]">{b.title}</td>
                        <td className="py-3 pr-4 font-bold">₹{b.totalPaid.toLocaleString("en-IN")}</td>
                        <td className="py-3">
                          <span
                            className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
                              b.status === "Cancelled"
                                ? "bg-red-100 text-red-700"
                                : "bg-[#d5ffcf] text-[#125e07]"
                            }`}
                          >
                            {b.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </section>
            </div>
          )}

          {/* Trains & Stations */}
          {section === "trains-stations" && (
            <div className="rounded-[24px] bg-white p-6 flex flex-col gap-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <SlidingPillTabs
                  variant="track"
                  ariaLabel="Trains or Stations"
                  value={subTab}
                  onChange={setSubTab}
                  options={[
                    { value: "primary", label: `Trains (${store.admin.trains.length})` },
                    { value: "secondary", label: `Stations (${store.admin.stations.length})` },
                  ]}
                />

                <div className="flex flex-wrap gap-2.5">
                  <input
                    type="search"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder={subTab === "primary" ? "Search train name/no..." : "Search station/code..."}
                    className="h-10 rounded-[43px] bg-[#f4f4f7] px-4 text-sm"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setModal(
                        subTab === "primary"
                          ? { kind: "train", mode: "add" }
                          : { kind: "station", mode: "add" }
                      )
                    }
                    className="h-10 rounded-[43px] bg-[#0072ed] px-5 text-xs font-medium text-white pill-gloss-shadow cursor-pointer"
                  >
                    + Add {subTab === "primary" ? "Train" : "Station"}
                  </button>
                </div>
              </div>

              {subTab === "primary" ? (
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-sm">
                    <thead>
                      <tr className="border-b border-[#ececec] text-xs uppercase text-[#8b8b8b]">
                        <th className="py-3 pr-4">Train No. & Name</th>
                        <th className="py-3 pr-4">Route</th>
                        <th className="py-3 pr-4">Timings</th>
                        <th className="py-3 pr-4">Classes</th>
                        <th className="py-3 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#f4f4f7]">
                      {store.admin.trains
                        .filter(
                          (t) =>
                            !query ||
                            t.name.toLowerCase().includes(query) ||
                            t.fromStation.toLowerCase().includes(query) ||
                            t.toStation.toLowerCase().includes(query)
                        )
                        .map((t) => (
                          <tr key={t.id}>
                            <td className="py-3.5 pr-4 font-medium">{t.name}</td>
                            <td className="py-3.5 pr-4 text-[#555555]">
                              {t.fromStation} → {t.toStation}
                            </td>
                            <td className="py-3.5 pr-4">
                              {t.departureTime} – {t.arrivalTime} ({t.duration})
                            </td>
                            <td className="py-3.5 pr-4 text-xs text-[#0072ed] font-medium">
                              {t.classes.map((c) => c.code).join(", ")}
                            </td>
                            <td className="py-3.5 text-right space-x-2">
                              <button
                                type="button"
                                onClick={() => setModal({ kind: "train", mode: "edit", item: t })}
                                className="text-xs font-medium text-[#0072ed] hover:underline cursor-pointer"
                              >
                                Edit
                              </button>
                              <button
                                type="button"
                                onClick={() => {
                                  updatePlatformStore((prev) => ({
                                    ...prev,
                                    admin: {
                                      ...prev.admin,
                                      trains: prev.admin.trains.filter((row) => row.id !== t.id),
                                    },
                                  }));
                                  notify(`Deleted ${t.name}`);
                                }}
                                className="text-xs font-medium text-red-600 hover:underline cursor-pointer"
                              >
                                Delete
                              </button>
                            </td>
                          </tr>
                        ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-sm">
                    <thead>
                      <tr className="border-b border-[#ececec] text-xs uppercase text-[#8b8b8b]">
                        <th className="py-3 pr-4">Code</th>
                        <th className="py-3 pr-4">Station</th>
                        <th className="py-3 pr-4">Zone</th>
                        <th className="py-3 pr-4">Platforms</th>
                        <th className="py-3 pr-4">Status</th>
                        <th className="py-3 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#f4f4f7]">
                      {store.admin.stations
                        .filter(
                          (s) =>
                            !query ||
                            s.name.toLowerCase().includes(query) ||
                            s.code.toLowerCase().includes(query)
                        )
                        .map((s) => (
                          <tr key={s.id}>
                            <td className="py-3.5 pr-4 font-bold">{s.code}</td>
                            <td className="py-3.5 pr-4 font-medium">{s.name} ({s.city})</td>
                            <td className="py-3.5 pr-4 text-[#555555]">{s.zone}</td>
                            <td className="py-3.5 pr-4">{s.platforms} PF</td>
                            <td className="py-3.5 pr-4">
                              <span
                                className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
                                  s.status === "Operational"
                                    ? "bg-[#d5ffcf] text-[#125e07]"
                                    : "bg-amber-100 text-amber-800"
                                }`}
                              >
                                {s.status}
                              </span>
                            </td>
                            <td className="py-3.5 text-right space-x-2">
                              <button
                                type="button"
                                onClick={() => setModal({ kind: "station", mode: "edit", item: s })}
                                className="text-xs font-medium text-[#0072ed] hover:underline cursor-pointer"
                              >
                                Edit
                              </button>
                              <button
                                type="button"
                                onClick={() => {
                                  updatePlatformStore((prev) => ({
                                    ...prev,
                                    admin: {
                                      ...prev.admin,
                                      stations: prev.admin.stations.filter((row) => row.id !== s.id),
                                    },
                                  }));
                                  notify(`Removed station ${s.code}`);
                                }}
                                className="text-xs font-medium text-red-600 hover:underline cursor-pointer"
                              >
                                Delete
                              </button>
                            </td>
                          </tr>
                        ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {/* Routes & Schedules */}
          {section === "routes" && (
            <div className="rounded-[24px] bg-white p-6 flex flex-col gap-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-xl font-medium text-[#171717]">Routes & Schedules Overview</h2>
                <button
                  type="button"
                  onClick={() => setModal({ kind: "train", mode: "add" })}
                  className="h-10 rounded-[43px] bg-[#0072ed] px-5 text-xs font-medium text-white pill-gloss-shadow cursor-pointer"
                >
                  + Add New Route Schedule
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {store.admin.trains.map((t) => {
                  const ext = TRAIN_DETAILS_MAP[t.id];
                  return (
                    <div key={t.id} className="rounded-[20px] bg-[#f4f4f7] p-5 flex flex-col gap-2">
                      <div className="flex justify-between items-start gap-2">
                        <div>
                          <h3 className="font-bold text-[#171717]">{t.name}</h3>
                          <p className="text-xs text-[#555555]">
                            {t.fromStation} ({t.departureTime}) → {t.toStation} ({t.arrivalTime})
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => setModal({ kind: "train", mode: "edit", item: t })}
                          className="rounded-full bg-white px-3 py-1 text-xs font-medium text-[#0072ed] cursor-pointer"
                        >
                          Edit Timing
                        </button>
                      </div>
                      <p className="text-xs text-[#8b8b8b]">
                        Stops: {ext ? ext.haltingStations.map((h) => h.code).join(" → ") : `${t.fromCode} → ${t.toCode}`}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Coaches & Seats */}
          {section === "coaches" && (
            <div className="rounded-[24px] bg-white p-6 flex flex-col gap-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-xl font-medium text-[#171717]">Coaches & Berth Configuration</h2>
                <div className="flex gap-2">
                  <input
                    type="search"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Filter train or class..."
                    className="h-10 rounded-[43px] bg-[#f4f4f7] px-4 text-sm"
                  />
                  <button
                    type="button"
                    onClick={() => setModal({ kind: "coach", mode: "add" })}
                    className="h-10 rounded-[43px] bg-[#0072ed] px-5 text-xs font-medium text-white pill-gloss-shadow cursor-pointer"
                  >
                    + Add Coach
                  </button>
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="border-b border-[#ececec] text-xs uppercase text-[#8b8b8b]">
                      <th className="py-3 pr-4">Train</th>
                      <th className="py-3 pr-4">Coaches</th>
                      <th className="py-3 pr-4">Class</th>
                      <th className="py-3 pr-4">Berths (Avail/Total)</th>
                      <th className="py-3 pr-4">Condition</th>
                      <th className="py-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#f4f4f7]">
                    {store.admin.coaches
                      .filter(
                        (c) =>
                          !query ||
                          c.trainName.toLowerCase().includes(query) ||
                          c.classType.toLowerCase().includes(query)
                      )
                      .map((c) => (
                        <tr key={c.id}>
                          <td className="py-3.5 pr-4 font-medium">
                            {c.trainNumber} {c.trainName}
                          </td>
                          <td className="py-3.5 pr-4 font-bold">{c.coachCode}</td>
                          <td className="py-3.5 pr-4 text-[#0072ed] font-medium">{c.classType}</td>
                          <td className="py-3.5 pr-4">
                            {c.availableBerths} / {c.totalBerths}
                          </td>
                          <td className="py-3.5 pr-4">
                            <span className="rounded-full bg-[#d5ffcf] px-2.5 py-0.5 text-xs font-medium text-[#125e07]">
                              {c.condition}
                            </span>
                          </td>
                          <td className="py-3.5 text-right space-x-2">
                            <button
                              type="button"
                              onClick={() => setModal({ kind: "coach", mode: "edit", item: c })}
                              className="text-xs font-medium text-[#0072ed] hover:underline cursor-pointer"
                            >
                              Edit
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                updatePlatformStore((prev) => ({
                                  ...prev,
                                  admin: {
                                    ...prev.admin,
                                    coaches: prev.admin.coaches.filter((row) => row.id !== c.id),
                                  },
                                }));
                                notify(`Removed coach group ${c.coachCode}`);
                              }}
                              className="text-xs font-medium text-red-600 hover:underline cursor-pointer"
                            >
                              Delete
                            </button>
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Fare Management */}
          {section === "fares" && (
            <div className="rounded-[24px] bg-white p-6 flex flex-col gap-4 overflow-x-auto">
              <h2 className="text-xl font-medium text-[#171717]">Class Fare & Surcharge Rules</h2>
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-[#ececec] text-xs uppercase text-[#8b8b8b]">
                    <th className="py-3 pr-4">Class</th>
                    <th className="py-3 pr-4">Base ₹ / km</th>
                    <th className="py-3 pr-4">Reservation Fee</th>
                    <th className="py-3 pr-4">Tatkal Charge</th>
                    <th className="py-3 pr-4">GST %</th>
                    <th className="py-3 text-right">Edit</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#f4f4f7]">
                  {store.admin.fares.map((f) => (
                    <tr key={f.id}>
                      <td className="py-3.5 pr-4 font-bold">
                        {f.classCode} — <span className="font-normal text-[#555555]">{f.className}</span>
                      </td>
                      <td className="py-3.5 pr-4">₹{f.basePerKm.toFixed(2)}</td>
                      <td className="py-3.5 pr-4">₹{f.reservationFee}</td>
                      <td className="py-3.5 pr-4">₹{f.tatkalCharge}</td>
                      <td className="py-3.5 pr-4">{f.gstPercent}%</td>
                      <td className="py-3.5 text-right">
                        <button
                          type="button"
                          onClick={() => setModal({ kind: "fare", mode: "edit", item: f })}
                          className="text-xs font-medium text-[#0072ed] hover:underline cursor-pointer"
                        >
                          Edit Tariff
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Bookings & Users */}
          {section === "bookings-users" && (
            <div className="rounded-[24px] bg-white p-6 flex flex-col gap-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <SlidingPillTabs
                  variant="track"
                  ariaLabel="Bookings or Users"
                  value={subTab}
                  onChange={setSubTab}
                  options={[
                    { value: "primary", label: `Bookings (${store.bookings.length})` },
                    { value: "secondary", label: `Users (${store.admin.users.length})` },
                  ]}
                />
                <input
                  type="search"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search PNR, passenger, email..."
                  className="h-10 rounded-[43px] bg-[#f4f4f7] px-4 text-sm"
                />
              </div>

              {subTab === "primary" && (
                <div className="overflow-x-auto no-scrollbar pb-0.5">
                  <SlidingPillTabs
                    variant="track"
                    size="sm"
                    pillTone="blue"
                    ariaLabel="Filter bookings by status"
                    value={statusFilter}
                    onChange={setStatusFilter}
                    options={[
                      { value: "all", label: "All Statuses" },
                      { value: "Confirmed", label: "Confirmed" },
                      { value: "Completed", label: "Completed" },
                      { value: "Cancelled", label: "Cancelled" },
                    ]}
                  />
                </div>
              )}

              {subTab === "primary" ? (
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-sm">
                    <thead>
                      <tr className="border-b border-[#ececec] text-xs uppercase text-[#8b8b8b]">
                        <th className="py-3 pr-4">PNR / ID</th>
                        <th className="py-3 pr-4">Mode & Service</th>
                        <th className="py-3 pr-4">Travellers</th>
                        <th className="py-3 pr-4">Amount</th>
                        <th className="py-3 pr-4">Status</th>
                        <th className="py-3 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#f4f4f7]">
                      {store.bookings
                        .filter(
                          (b) =>
                            (statusFilter === "all" || b.status === statusFilter) &&
                            (!query ||
                              b.pnr.toLowerCase().includes(query) ||
                              b.title.toLowerCase().includes(query) ||
                              b.contactEmail.toLowerCase().includes(query))
                        )
                        .map((b) => (
                          <tr key={b.id}>
                            <td className="py-3.5 pr-4 font-bold">{b.pnr}</td>
                            <td className="py-3.5 pr-4">
                              <span className="uppercase text-[11px] font-bold text-[#0072ed] mr-1.5">
                                {b.mode}
                              </span>
                              {b.title}
                            </td>
                            <td className="py-3.5 pr-4">{b.passengers.length}</td>
                            <td className="py-3.5 pr-4 font-bold">₹{b.totalPaid.toLocaleString("en-IN")}</td>
                            <td className="py-3.5 pr-4">
                              <span
                                className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
                                  b.status === "Cancelled"
                                    ? "bg-red-100 text-red-700"
                                    : "bg-[#d5ffcf] text-[#125e07]"
                                }`}
                              >
                                {b.status}
                              </span>
                            </td>
                            <td className="py-3.5 text-right space-x-2">
                              <Link
                                href={`/my-bookings/${b.id}`}
                                className="text-xs font-medium text-[#0072ed] hover:underline"
                              >
                                View
                              </Link>
                              {b.status === "Confirmed" && (
                                <button
                                  type="button"
                                  onClick={() => {
                                    cancelPlatformBooking(b.id);
                                    notify(`Cancelled booking ${b.pnr}`);
                                  }}
                                  className="text-xs font-medium text-red-600 hover:underline cursor-pointer"
                                >
                                  Cancel
                                </button>
                              )}
                            </td>
                          </tr>
                        ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-sm">
                    <thead>
                      <tr className="border-b border-[#ececec] text-xs uppercase text-[#8b8b8b]">
                        <th className="py-3 pr-4">Name</th>
                        <th className="py-3 pr-4">Username / Email</th>
                        <th className="py-3 pr-4">Wallet</th>
                        <th className="py-3 pr-4">Status</th>
                        <th className="py-3 text-right">Toggle</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#f4f4f7]">
                      {store.admin.users
                        .filter(
                          (u) =>
                            !query ||
                            u.fullName.toLowerCase().includes(query) ||
                            u.email.toLowerCase().includes(query)
                        )
                        .map((u) => (
                          <tr key={u.id}>
                            <td className="py-3.5 pr-4 font-medium">{u.fullName}</td>
                            <td className="py-3.5 pr-4 text-[#555555]">
                              @{u.username} • {u.email}
                            </td>
                            <td className="py-3.5 pr-4 font-bold">₹{u.walletBalance.toLocaleString("en-IN")}</td>
                            <td className="py-3.5 pr-4">
                              <span
                                className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
                                  u.status === "Active"
                                    ? "bg-[#d5ffcf] text-[#125e07]"
                                    : "bg-red-100 text-red-700"
                                }`}
                              >
                                {u.status}
                              </span>
                            </td>
                            <td className="py-3.5 text-right">
                              <button
                                type="button"
                                onClick={() => {
                                  updatePlatformStore((prev) => ({
                                    ...prev,
                                    admin: {
                                      ...prev.admin,
                                      users: prev.admin.users.map((row) =>
                                        row.id === u.id
                                          ? {
                                              ...row,
                                              status: row.status === "Active" ? "Suspended" : "Active",
                                            }
                                          : row
                                      ),
                                    },
                                  }));
                                  notify(`Updated ${u.username} status`);
                                }}
                                className="text-xs font-medium text-[#0072ed] hover:underline cursor-pointer"
                              >
                                {u.status === "Active" ? "Suspend" : "Activate"}
                              </button>
                            </td>
                          </tr>
                        ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {/* Employee Management */}
          {section === "employees" && (
            <div className="rounded-[24px] bg-white p-6 flex flex-col gap-5">
              <div className="flex flex-col gap-3">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h2 className="text-xl font-medium text-[#171717]">Railway Personnel Roster</h2>
                  <button
                    type="button"
                    onClick={() => setModal({ kind: "employee", mode: "add" })}
                    className="h-10 rounded-[43px] bg-[#0072ed] px-5 text-xs font-medium text-white pill-gloss-shadow cursor-pointer"
                  >
                    + Add Employee
                  </button>
                </div>
                <div className="overflow-x-auto no-scrollbar pb-0.5">
                  <SlidingPillTabs
                    variant="track"
                    size="sm"
                    ariaLabel="Filter employees by role"
                    value={statusFilter}
                    onChange={setStatusFilter}
                    options={[
                      { value: "all", label: "All Roles" },
                      { value: "Loco Pilot", label: "Loco Pilot" },
                      { value: "TTE", label: "TTE" },
                      { value: "Station Master", label: "Station Master" },
                      { value: "Catering Lead", label: "Catering Lead" },
                      { value: "Signal Engineer", label: "Signal Engineer" },
                    ]}
                  />
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="border-b border-[#ececec] text-xs uppercase text-[#8b8b8b]">
                      <th className="py-3 pr-4">Name</th>
                      <th className="py-3 pr-4">Role</th>
                      <th className="py-3 pr-4">Division</th>
                      <th className="py-3 pr-4">Shift</th>
                      <th className="py-3 pr-4">Status</th>
                      <th className="py-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#f4f4f7]">
                    {store.admin.employees
                      .filter((e) => statusFilter === "all" || e.role === statusFilter)
                      .map((emp) => (
                        <tr key={emp.id}>
                          <td className="py-3.5 pr-4 font-medium">{emp.name}</td>
                          <td className="py-3.5 pr-4 text-[#0072ed] font-medium">{emp.role}</td>
                          <td className="py-3.5 pr-4 text-[#555555]">{emp.division}</td>
                          <td className="py-3.5 pr-4">{emp.shift}</td>
                          <td className="py-3.5 pr-4">
                            <span className="rounded-full bg-[#d5ffcf] px-2.5 py-0.5 text-xs font-medium text-[#125e07]">
                              {emp.status}
                            </span>
                          </td>
                          <td className="py-3.5 text-right space-x-2">
                            <button
                              type="button"
                              onClick={() => setModal({ kind: "employee", mode: "edit", item: emp })}
                              className="text-xs font-medium text-[#0072ed] hover:underline cursor-pointer"
                            >
                              Edit
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                updatePlatformStore((prev) => ({
                                  ...prev,
                                  admin: {
                                    ...prev.admin,
                                    employees: prev.admin.employees.filter((row) => row.id !== emp.id),
                                  },
                                }));
                                notify(`Removed ${emp.name}`);
                              }}
                              className="text-xs font-medium text-red-600 hover:underline cursor-pointer"
                            >
                              Delete
                            </button>
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Train Maintenance */}
          {section === "maintenance" && (
            <div className="rounded-[24px] bg-white p-6 flex flex-col gap-5">
              <div className="flex flex-col gap-3">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h2 className="text-xl font-medium text-[#171717]">Rake Maintenance & Pit Schedules</h2>
                  <button
                    type="button"
                    onClick={() => setModal({ kind: "maintenance", mode: "add" })}
                    className="h-10 rounded-[43px] bg-[#0072ed] px-5 text-xs font-medium text-white pill-gloss-shadow cursor-pointer"
                  >
                    + Schedule Maintenance
                  </button>
                </div>
                <div className="overflow-x-auto no-scrollbar pb-0.5">
                  <SlidingPillTabs
                    variant="track"
                    size="sm"
                    ariaLabel="Filter maintenance status"
                    value={statusFilter}
                    onChange={setStatusFilter}
                    options={[
                      { value: "all", label: "All Tasks" },
                      { value: "Scheduled", label: "Scheduled" },
                      { value: "In Progress", label: "In Progress" },
                      { value: "Cleared", label: "Cleared" },
                    ]}
                  />
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="border-b border-[#ececec] text-xs uppercase text-[#8b8b8b]">
                      <th className="py-3 pr-4">Train</th>
                      <th className="py-3 pr-4">Yard</th>
                      <th className="py-3 pr-4">Inspection Task</th>
                      <th className="py-3 pr-4">Date</th>
                      <th className="py-3 pr-4">Status</th>
                      <th className="py-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#f4f4f7]">
                    {store.admin.maintenance
                      .filter((m) => statusFilter === "all" || m.status === statusFilter)
                      .map((m) => (
                      <tr key={m.id}>
                        <td className="py-3.5 pr-4 font-medium">
                          {m.trainNumber} {m.trainName}
                        </td>
                        <td className="py-3.5 pr-4 text-[#555555]">{m.yard}</td>
                        <td className="py-3.5 pr-4">{m.task}</td>
                        <td className="py-3.5 pr-4">{m.scheduledDate}</td>
                        <td className="py-3.5 pr-4">
                          <span
                            className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
                              m.status === "Cleared"
                                ? "bg-[#d5ffcf] text-[#125e07]"
                                : "bg-amber-100 text-amber-800"
                            }`}
                          >
                            {m.status}
                          </span>
                        </td>
                        <td className="py-3.5 text-right space-x-2">
                          <button
                            type="button"
                            onClick={() => setModal({ kind: "maintenance", mode: "edit", item: m })}
                            className="text-xs font-medium text-[#0072ed] hover:underline cursor-pointer"
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              updatePlatformStore((prev) => ({
                                ...prev,
                                admin: {
                                  ...prev.admin,
                                  maintenance: prev.admin.maintenance.filter((row) => row.id !== m.id),
                                },
                              }));
                              notify(`Deleted maintenance log`);
                            }}
                            className="text-xs font-medium text-red-600 hover:underline cursor-pointer"
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Reports & Revenue */}
          {section === "reports" && (
            <div className="rounded-[24px] bg-white p-6 flex flex-col gap-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-xl font-medium text-[#171717]">Revenue & Settlement Reports</h2>
                  <p className="text-sm text-[#8b8b8b]">
                    Export transaction ledger across Trains, Flights, Buses & Hotels.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    downloadCsvReport(
                      "IRCTC-Revenue-Report.csv",
                      ["Booking ID", "PNR", "Mode", "Service", "Status", "Paid (INR)", "Booked At"],
                      store.bookings.map((b) => [
                        b.id,
                        b.pnr,
                        b.mode,
                        b.title,
                        b.status,
                        b.totalPaid,
                        b.bookedAt,
                      ])
                    );
                    notify("Downloaded IRCTC-Revenue-Report.csv");
                  }}
                  className="h-11 rounded-[43px] bg-[#0072ed] px-6 text-sm font-medium text-white pill-gloss-shadow cursor-pointer"
                >
                  Export CSV Report
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="rounded-[20px] bg-[#f4f4f7] p-5">
                  <p className="text-xs text-[#8b8b8b]">Net Settled Revenue</p>
                  <p className="mt-1 text-2xl font-bold text-[#171717]">
                    ₹{revenueStats.totalRevenue.toLocaleString("en-IN")}
                  </p>
                </div>
                <div className="rounded-[20px] bg-[#f4f4f7] p-5">
                  <p className="text-xs text-[#8b8b8b]">Refunds Issued</p>
                  <p className="mt-1 text-2xl font-bold text-red-600">
                    ₹
                    {store.bookings
                      .reduce((s, b) => s + (b.refundAmount || 0), 0)
                      .toLocaleString("en-IN")}
                  </p>
                </div>
                <div className="rounded-[20px] bg-[#f0ffee] border border-[#2fc21a] p-5">
                  <p className="text-xs text-[#125e07]">System Uptime</p>
                  <p className="mt-1 text-2xl font-bold text-[#125e07]">99.98%</p>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>

      <AdminCrudModal
        modal={modal}
        onClose={() => setModal(null)}
        onSaved={(msg) => {
          setModal(null);
          notify(msg);
        }}
      />
    </div>
  );
}

function AdminCrudModal({
  modal,
  onClose,
  onSaved,
}: {
  modal: ModalState;
  onClose: () => void;
  onSaved: (message: string) => void;
}) {
  const dialogRef = useDialogModal(Boolean(modal), onClose);

  return (
    <dialog
      ref={dialogRef}
      aria-label="Admin record editor"
      className="m-auto w-[min(92dvw,500px)] rounded-[28px] bg-white p-6 sm:p-7 text-[#171717] shadow-2xl border border-black/5"
    >
      {modal && (
        <AdminCrudForm
          key={`${modal.kind}-${modal.mode}-${"item" in modal && modal.item ? modal.item.id : "new"}`}
          modal={modal}
          onClose={() => dialogRef.current?.close()}
          onSaved={onSaved}
        />
      )}
    </dialog>
  );
}

function AdminCrudForm({
  modal,
  onClose,
  onSaved,
}: {
  modal: NonNullable<ModalState>;
  onClose: () => void;
  onSaved: (message: string) => void;
}) {
  const [f1, setF1] = useState(() => {
    if (modal.kind === "train") return modal.item?.number || "12954";
    if (modal.kind === "station") return modal.item?.code || "BRC";
    if (modal.kind === "coach") return modal.item?.trainNumber || "20495";
    if (modal.kind === "fare") return String(modal.item.basePerKm);
    if (modal.kind === "employee") return modal.item?.name || "";
    return modal.item?.trainNumber || "12952";
  });
  const [f2, setF2] = useState(() => {
    if (modal.kind === "train") return modal.item?.name || "12954 August Kranti Exp";
    if (modal.kind === "station") return modal.item?.name || "Vadodara Jn";
    if (modal.kind === "coach") return modal.item?.coachCode || "B4";
    if (modal.kind === "fare") return String(modal.item.reservationFee);
    if (modal.kind === "employee") return modal.item?.role || "TTE";
    return modal.item?.yard || "Mumbai Central Yard";
  });
  const [f3, setF3] = useState(() => {
    if (modal.kind === "train") return modal.item?.fromStation || "Mumbai Central";
    if (modal.kind === "station") return modal.item?.zone || "Western";
    if (modal.kind === "coach") return modal.item?.classType || "3A";
    if (modal.kind === "fare") return String(modal.item.tatkalCharge);
    if (modal.kind === "employee") return modal.item?.division || "Western (BCT)";
    return modal.item?.task || "Routine LHB Rake Inspection";
  });
  const [f4, setF4] = useState(() => {
    if (modal.kind === "train") return modal.item?.toStation || "New Delhi";
    if (modal.kind === "station") return String(modal.item?.platforms || 6);
    if (modal.kind === "coach") return String(modal.item?.totalBerths || 72);
    if (modal.kind === "fare") return String(modal.item.gstPercent);
    if (modal.kind === "employee") return modal.item?.status || "On Duty";
    return modal.item?.status || "Scheduled";
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (modal.kind === "train") {
      updatePlatformStore((prev) => {
        const record: TrainListingItem = modal.item
          ? { ...modal.item, number: f1, name: f2, fromStation: f3, toStation: f4 }
          : {
              id: f1,
              number: f1,
              name: f2,
              departureTime: "17:10",
              arrivalTime: "09:50",
              fromCode: f3.slice(0, 3).toUpperCase(),
              toCode: f4.slice(0, 3).toUpperCase(),
              fromStation: f3,
              toStation: f4,
              duration: "16h 40m",
              departureDate: "Jun 18, Thu",
              arrivalDate: "Jun 19, Fri",
              dateNumber: 18,
              hasAlternateTrip: true,
              classes: [
                { code: "SL", price: 540, availability: "CNF", status: "Confirmed", isAC: false, hasTatkal: true },
                { code: "3A", price: 1490, availability: "CNF", status: "Confirmed", isAC: true, hasTatkal: true },
              ],
            };
        const exists = prev.admin.trains.some((t) => t.id === modal.item?.id);
        return {
          ...prev,
          admin: {
            ...prev.admin,
            trains: exists
              ? prev.admin.trains.map((t) => (t.id === modal.item?.id ? record : t))
              : [record, ...prev.admin.trains],
          },
        };
      });
      onSaved(`Saved train ${f2}`);
      return;
    }

    if (modal.kind === "station") {
      updatePlatformStore((prev) => {
        const record: AdminStationRecord = {
          id: modal.item?.id || `st-${Date.now()}`,
          code: f1.toUpperCase(),
          name: f2,
          city: f2,
          zone: f3,
          platforms: Number(f4) || 4,
          dailyTrains: modal.item?.dailyTrains || 85,
          status: modal.item?.status || "Operational",
        };
        const exists = prev.admin.stations.some((s) => s.id === modal.item?.id);
        return {
          ...prev,
          admin: {
            ...prev.admin,
            stations: exists
              ? prev.admin.stations.map((s) => (s.id === modal.item?.id ? record : s))
              : [record, ...prev.admin.stations],
          },
        };
      });
      onSaved(`Saved station ${f2}`);
      return;
    }

    if (modal.kind === "coach") {
      updatePlatformStore((prev) => {
        const record: AdminCoachRecord = {
          id: modal.item?.id || `ch-${Date.now()}`,
          trainNumber: f1,
          trainName: modal.item?.trainName || "Express Service",
          coachCode: f2,
          classType: f3,
          totalBerths: Number(f4) || 72,
          availableBerths: modal.item?.availableBerths ?? Math.round((Number(f4) || 72) * 0.4),
          condition: modal.item?.condition || "Active",
        };
        const exists = prev.admin.coaches.some((c) => c.id === modal.item?.id);
        return {
          ...prev,
          admin: {
            ...prev.admin,
            coaches: exists
              ? prev.admin.coaches.map((c) => (c.id === modal.item?.id ? record : c))
              : [record, ...prev.admin.coaches],
          },
        };
      });
      onSaved(`Saved coach group ${f2}`);
      return;
    }

    if (modal.kind === "fare") {
      updatePlatformStore((prev) => ({
        ...prev,
        admin: {
          ...prev.admin,
          fares: prev.admin.fares.map((f) =>
            f.id === modal.item.id
              ? {
                  ...f,
                  basePerKm: Number(f1) || f.basePerKm,
                  reservationFee: Number(f2) || 0,
                  tatkalCharge: Number(f3) || 0,
                  gstPercent: Number(f4) || 0,
                }
              : f
          ),
        },
      }));
      onSaved(`Updated tariff for ${modal.item.classCode}`);
      return;
    }

    if (modal.kind === "employee") {
      updatePlatformStore((prev) => {
        const record: AdminEmployeeRecord = {
          id: modal.item?.id || `emp-${Date.now()}`,
          name: f1,
          role: f2 as AdminEmployeeRecord["role"],
          division: f3,
          shift: modal.item?.shift || "Morning",
          phone: modal.item?.phone || "+91 98200 12345",
          status: f4 as AdminEmployeeRecord["status"],
        };
        const exists = prev.admin.employees.some((eRow) => eRow.id === modal.item?.id);
        return {
          ...prev,
          admin: {
            ...prev.admin,
            employees: exists
              ? prev.admin.employees.map((eRow) => (eRow.id === modal.item?.id ? record : eRow))
              : [record, ...prev.admin.employees],
          },
        };
      });
      onSaved(`Saved employee ${f1}`);
      return;
    }

    updatePlatformStore((prev) => {
      const record: AdminMaintenanceRecord = {
        id: modal.item?.id || `mnt-${Date.now()}`,
        trainNumber: f1,
        trainName: modal.item?.trainName || "Express Rake",
        yard: f2,
        task: f3,
        scheduledDate: modal.item?.scheduledDate || "20 Jun 2026",
        priority: modal.item?.priority || "Routine",
        status: f4 as AdminMaintenanceRecord["status"],
      };
      const exists = prev.admin.maintenance.some((m) => m.id === modal.item?.id);
      return {
        ...prev,
        admin: {
          ...prev.admin,
          maintenance: exists
            ? prev.admin.maintenance.map((m) => (m.id === modal.item?.id ? record : m))
            : [record, ...prev.admin.maintenance],
        },
      };
    });
    onSaved("Saved maintenance schedule");
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-medium capitalize">
          {modal.mode} {modal.kind}
        </h2>
        <button
          type="button"
          onClick={onClose}
          className="h-9 w-9 rounded-full bg-[#f4f4f7] text-sm font-bold cursor-pointer"
        >
          ✕
        </button>
      </div>

      <input
        type="text"
        required
        value={f1}
        onChange={(e) => setF1(e.target.value)}
        placeholder="Field 1"
        className="rounded-[14px] bg-[#f4f4f7] px-4 py-2.5 text-sm font-medium"
      />
      <input
        type="text"
        required
        value={f2}
        onChange={(e) => setF2(e.target.value)}
        placeholder="Field 2"
        className="rounded-[14px] bg-[#f4f4f7] px-4 py-2.5 text-sm font-medium"
      />
      <input
        type="text"
        required
        value={f3}
        onChange={(e) => setF3(e.target.value)}
        placeholder="Field 3"
        className="rounded-[14px] bg-[#f4f4f7] px-4 py-2.5 text-sm font-medium"
      />
      <input
        type="text"
        required
        value={f4}
        onChange={(e) => setF4(e.target.value)}
        placeholder="Field 4"
        className="rounded-[14px] bg-[#f4f4f7] px-4 py-2.5 text-sm font-medium"
      />

      <div className="flex justify-end gap-2 pt-2">
        <button
          type="button"
          onClick={onClose}
          className="h-10 rounded-[43px] bg-[#f4f4f7] px-5 text-sm font-medium cursor-pointer"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="h-10 rounded-[43px] bg-[#0072ed] px-6 text-sm font-medium text-white pill-gloss-shadow cursor-pointer"
        >
          Save Record
        </button>
      </div>
    </form>
  );
}
