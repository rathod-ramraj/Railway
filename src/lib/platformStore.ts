"use client";

import { useEffect, useState } from "react";
import {
  DEFAULT_REVIEWS,
  type CustomerReview,
  type TransportBookingMode,
} from "@/data/platformData";
import { TRAIN_LISTINGS, type TrainListingItem } from "@/data/travelData";

export interface SavedPassenger {
  id: string;
  name: string;
  age: number;
  gender: "Male" | "Female" | "Other";
  berthPreference: "No Preference" | "Lower" | "Middle" | "Upper" | "Side Lower" | "Side Upper" | "Window";
  mealPreference: "Veg" | "Non-Veg" | "Jain" | "No Food";
}

export interface DemoUserProfile {
  id: string;
  username: string;
  fullName: string;
  email: string;
  phone: string;
  walletBalance: number;
  kycVerified: boolean;
  joinedDate: string;
}

export interface BookedPassenger {
  name: string;
  age: number;
  gender: string;
  berthPreference: string;
  seatAssignment: string;
  mealPreference?: string;
  status: "Confirmed" | "Cancelled";
}

export interface PlatformBooking {
  id: string;
  pnr: string;
  mode: TransportBookingMode;
  title: string;
  subtitle: string;
  from: string;
  to: string;
  dateLabel: string;
  departureTime: string;
  arrivalTime: string;
  classOrRoom: string;
  quotaOrPolicy: string;
  passengers: BookedPassenger[];
  baseFare: number;
  taxesAndFees: number;
  discount: number;
  totalPaid: number;
  promoCodeApplied?: string;
  paymentMethod: string;
  contactEmail: string;
  contactPhone: string;
  status: "Confirmed" | "Completed" | "Cancelled";
  bookedAt: string;
  refundAmount?: number;
  cancelledAt?: string;
  metadata?: Record<string, string>;
}

export interface PlatformNotification {
  id: string;
  title: string;
  message: string;
  type: "booking" | "alert" | "refund" | "offer";
  timestamp: string;
  read: boolean;
  href?: string;
}

export interface CheckoutDraft {
  mode: "trains" | "flights" | "bus" | "hotels";
  itemId: string;
  title: string;
  subtitle: string;
  from: string;
  to: string;
  dateLabel: string;
  returnDateLabel?: string;
  departureTime: string;
  arrivalTime: string;
  classOrRoom: string;
  quotaOrPolicy: string;
  unitPrice: number;
  travellerCount: number;
  selectedSeats?: string[];
  boardingPoint?: string;
  droppingPoint?: string;
  nights?: number;
  roomsCount?: number;
  passengers: {
    name: string;
    age: string;
    gender: "Male" | "Female" | "Other";
    berthPreference: SavedPassenger["berthPreference"];
    mealPreference: SavedPassenger["mealPreference"];
    idNumber?: string;
  }[];
  contactEmail: string;
  contactPhone: string;
  addZeroCancellation: boolean;
}

export interface AdminStationRecord {
  id: string;
  code: string;
  name: string;
  city: string;
  zone: string;
  platforms: number;
  dailyTrains: number;
  status: "Operational" | "Congested" | "Maintenance";
}

export interface AdminCoachRecord {
  id: string;
  trainNumber: string;
  trainName: string;
  coachCode: string;
  classType: string;
  totalBerths: number;
  availableBerths: number;
  condition: "Active" | "LHB Upgraded" | "Yard Check";
}

export interface AdminFareRule {
  id: string;
  classCode: string;
  className: string;
  basePerKm: number;
  reservationFee: number;
  tatkalCharge: number;
  gstPercent: number;
}

export interface AdminEmployeeRecord {
  id: string;
  name: string;
  role: "Loco Pilot" | "TTE" | "Station Master" | "Catering Lead" | "Signal Engineer";
  division: string;
  shift: "Morning" | "Night" | "Rotational";
  phone: string;
  status: "On Duty" | "Rest" | "Training";
}

export interface AdminMaintenanceRecord {
  id: string;
  trainNumber: string;
  trainName: string;
  yard: string;
  task: string;
  scheduledDate: string;
  priority: "Routine" | "High" | "Critical";
  status: "Scheduled" | "In Progress" | "Cleared";
}

export interface AdminState {
  trains: TrainListingItem[];
  stations: AdminStationRecord[];
  coaches: AdminCoachRecord[];
  fares: AdminFareRule[];
  employees: AdminEmployeeRecord[];
  maintenance: AdminMaintenanceRecord[];
  users: (DemoUserProfile & { status: "Active" | "Suspended" })[];
}

export interface PlatformStoreState {
  user: DemoUserProfile | null;
  savedPassengers: SavedPassenger[];
  bookings: PlatformBooking[];
  notifications: PlatformNotification[];
  reviews: CustomerReview[];
  checkoutDraft: CheckoutDraft | null;
  admin: AdminState;
}

const STORAGE_KEY = "irctc_platform_store_v1";
const UPDATE_EVENT = "irctc-platform-update";

const SEEDED_USER: DemoUserProfile = {
  id: "usr-ram-01",
  username: "rathodram",
  fullName: "Rathod Ram",
  email: "ram.rathod@irctc-demo.in",
  phone: "+91 98765 43210",
  walletBalance: 6450,
  kycVerified: true,
  joinedDate: "14 Jan 2024",
};

const SEEDED_PASSENGERS: SavedPassenger[] = [
  {
    id: "sp-1",
    name: "Rathod Ram",
    age: 26,
    gender: "Male",
    berthPreference: "Side Lower",
    mealPreference: "Veg",
  },
  {
    id: "sp-2",
    name: "Kavita Rathod",
    age: 24,
    gender: "Female",
    berthPreference: "Lower",
    mealPreference: "Jain",
  },
];

const SEEDED_BOOKINGS: PlatformBooking[] = [
  {
    id: "IRCTC-241895",
    pnr: "2418956320",
    mode: "trains",
    title: "12952 Rajdhani Express (2A)",
    subtitle: "Ratlam (23:48) → Mumbai Central (05:30)",
    from: "Ratlam (RTM)",
    to: "Mumbai Central (MMCT)",
    dateLabel: "Thu, 18 June 2026",
    departureTime: "23:48",
    arrivalTime: "05:30",
    classOrRoom: "2A — AC 2 Tier",
    quotaOrPolicy: "GN Quota • ₹0 Cancellation",
    passengers: [
      {
        name: "Rathod Ram",
        age: 26,
        gender: "Male",
        berthPreference: "Lower",
        seatAssignment: "A1 / 17 (LB)",
        mealPreference: "Veg",
        status: "Confirmed",
      },
      {
        name: "Kavita Rathod",
        age: 24,
        gender: "Female",
        berthPreference: "Side Lower",
        seatAssignment: "A1 / 23 (SL)",
        mealPreference: "Jain",
        status: "Confirmed",
      },
    ],
    baseFare: 4200,
    taxesAndFees: 210,
    discount: 400,
    totalPaid: 4010,
    promoCodeApplied: "RAIL100",
    paymentMethod: "IRCTC E-Wallet",
    contactEmail: "ram.rathod@irctc-demo.in",
    contactPhone: "+91 98765 43210",
    status: "Confirmed",
    bookedAt: "12 Jun 2026, 10:14 AM",
  },
  {
    id: "FLT-882410",
    pnr: "6E882410",
    mode: "flights",
    title: "IndiGo 6E 241 • Flexi",
    subtitle: "Ahmedabad (AMD) → Mumbai (BOM)",
    from: "AMD Ahmedabad (T1)",
    to: "BOM Mumbai (T2)",
    dateLabel: "Sat, 20 June 2026",
    departureTime: "07:15",
    arrivalTime: "08:40",
    classOrRoom: "Flexi • 15 kg Check-in",
    quotaOrPolicy: "Free Date Change",
    passengers: [
      {
        name: "Rathod Ram",
        age: 26,
        gender: "Male",
        berthPreference: "Window",
        seatAssignment: "14A (Window)",
        mealPreference: "Veg",
        status: "Confirmed",
      },
    ],
    baseFare: 5490,
    taxesAndFees: 480,
    discount: 549,
    totalPaid: 5421,
    promoCodeApplied: "HDFC700",
    paymentMethod: "UPI (rathod@okicici)",
    contactEmail: "ram.rathod@irctc-demo.in",
    contactPhone: "+91 98765 43210",
    status: "Confirmed",
    bookedAt: "11 Jun 2026, 04:22 PM",
  },
  {
    id: "HTL-559301",
    pnr: "HTL559301",
    mode: "hotels",
    title: "The Taj Skyline, Dubai",
    subtitle: "Executive Club Lounge Room • 2 Nights",
    from: "Check-in: 22 Jun 2026",
    to: "Check-out: 24 Jun 2026",
    dateLabel: "22 Jun – 24 Jun 2026",
    departureTime: "14:00",
    arrivalTime: "12:00",
    classOrRoom: "Executive Club Lounge Room (1 Room)",
    quotaOrPolicy: "Breakfast Included • Free Cancellation",
    passengers: [
      {
        name: "Rathod Ram",
        age: 26,
        gender: "Male",
        berthPreference: "No Preference",
        seatAssignment: "Room 1204",
        status: "Confirmed",
      },
    ],
    baseFare: 9780,
    taxesAndFees: 880,
    discount: 1200,
    totalPaid: 9460,
    promoCodeApplied: "FLAT45",
    paymentMethod: "Credit Card •••• 4821",
    contactEmail: "ram.rathod@irctc-demo.in",
    contactPhone: "+91 98765 43210",
    status: "Completed",
    bookedAt: "02 Jun 2026, 08:40 PM",
  },
];

const SEEDED_NOTIFICATIONS: PlatformNotification[] = [
  {
    id: "ntf-1",
    title: "Chart Prepared for PNR 2418956320",
    message: "12952 Rajdhani Express Coach A1 Berths 17 & 23 confirmed. Departing on time.",
    type: "booking",
    timestamp: "10 mins ago",
    read: false,
    href: "/my-bookings/IRCTC-241895",
  },
  {
    id: "ntf-2",
    title: "Vande Bharat Tatkal Window Reminder",
    message: "AC Tatkal quota opens daily at 10:00 AM IST. Save passengers in Profile for 1-click checkout.",
    type: "alert",
    timestamp: "2 hours ago",
    read: false,
    href: "/services/tatkal",
  },
  {
    id: "ntf-3",
    title: "Flat 45% Off on Hotel Stays",
    message: "Apply code FLAT45 on Dubai & Domestic luxury properties before 31 Aug 2026.",
    type: "offer",
    timestamp: "Yesterday",
    read: true,
    href: "/offers",
  },
];

const INITIAL_ADMIN: AdminState = {
  trains: TRAIN_LISTINGS,
  stations: [
    { id: "st-1", code: "NDLS", name: "New Delhi", city: "New Delhi", zone: "Northern", platforms: 16, dailyTrains: 256, status: "Operational" },
    { id: "st-2", code: "BDTS", name: "Bandra Terminus", city: "Mumbai", zone: "Western", platforms: 7, dailyTrains: 148, status: "Operational" },
    { id: "st-3", code: "JWB", name: "Jawai Bandh", city: "Pali", zone: "North Western", platforms: 2, dailyTrains: 24, status: "Operational" },
    { id: "st-4", code: "ADI", name: "Ahmedabad Jn", city: "Ahmedabad", zone: "Western", platforms: 12, dailyTrains: 194, status: "Congested" },
    { id: "st-5", code: "HWH", name: "Howrah Jn", city: "Kolkata", zone: "Eastern", platforms: 23, dailyTrains: 312, status: "Operational" },
    { id: "st-6", code: "MAS", name: "Chennai Central", city: "Chennai", zone: "Southern", platforms: 17, dailyTrains: 231, status: "Maintenance" },
  ],
  coaches: [
    { id: "ch-1", trainNumber: "20495", trainName: "Ju Hdp Sf Exp", coachCode: "S1-S4", classType: "SL", totalBerths: 288, availableBerths: 0, condition: "Active" },
    { id: "ch-2", trainNumber: "20495", trainName: "Ju Hdp Sf Exp", coachCode: "B1-B3", classType: "3A", totalBerths: 216, availableBerths: 18, condition: "LHB Upgraded" },
    { id: "ch-3", trainNumber: "12952", trainName: "Rajdhani Express", coachCode: "A1-A2", classType: "2A", totalBerths: 104, availableBerths: 34, condition: "LHB Upgraded" },
    { id: "ch-4", trainNumber: "18215", trainName: "Shatabdi Express", coachCode: "C1-C4", classType: "CC", totalBerths: 312, availableBerths: 62, condition: "Active" },
    { id: "ch-5", trainNumber: "12001", trainName: "Duronto Express", coachCode: "H1", classType: "1A", totalBerths: 24, availableBerths: 4, condition: "Yard Check" },
  ],
  fares: [
    { id: "fr-sl", classCode: "SL", className: "Sleeper Class", basePerKm: 0.52, reservationFee: 20, tatkalCharge: 125, gstPercent: 0 },
    { id: "fr-3e", classCode: "3E", className: "AC 3 Economy", basePerKm: 1.25, reservationFee: 40, tatkalCharge: 300, gstPercent: 5 },
    { id: "fr-3a", classCode: "3A", className: "AC 3 Tier", basePerKm: 1.42, reservationFee: 40, tatkalCharge: 350, gstPercent: 5 },
    { id: "fr-2a", classCode: "2A", className: "AC 2 Tier", basePerKm: 1.98, reservationFee: 50, tatkalCharge: 450, gstPercent: 5 },
    { id: "fr-1a", classCode: "1A", className: "First AC", basePerKm: 3.15, reservationFee: 60, tatkalCharge: 500, gstPercent: 5 },
    { id: "fr-cc", classCode: "CC", className: "AC Chair Car", basePerKm: 1.55, reservationFee: 40, tatkalCharge: 225, gstPercent: 5 },
  ],
  employees: [
    { id: "emp-1", name: "Rajeshwar Singh", role: "Loco Pilot", division: "Western (ADI)", shift: "Night", phone: "+91 98250 11223", status: "On Duty" },
    { id: "emp-2", name: "Meenakshi Iyer", role: "TTE", division: "Western (BCT)", shift: "Morning", phone: "+91 98211 44556", status: "On Duty" },
    { id: "emp-3", name: "Suresh Prajapati", role: "Station Master", division: "NWR (JWB)", shift: "Rotational", phone: "+91 94141 77889", status: "On Duty" },
    { id: "emp-4", name: "Ananya Chatterjee", role: "Catering Lead", division: "Eastern (HWH)", shift: "Morning", phone: "+91 98300 33445", status: "Rest" },
    { id: "emp-5", name: "Vikramaditya Joshi", role: "Signal Engineer", division: "Northern (NDLS)", shift: "Rotational", phone: "+91 99100 66554", status: "Training" },
  ],
  maintenance: [
    { id: "mnt-1", trainNumber: "20495", trainName: "Ju Hdp Sf Exp", yard: "Bhagat Ki Kothi Yard", task: "Bogie Ultrasonic Wheel Check & AC Filter Replacement", scheduledDate: "19 Jun 2026", priority: "High", status: "Scheduled" },
    { id: "mnt-2", trainNumber: "12001", trainName: "Duronto Express", yard: "Tikiapara Coaching Complex", task: "LHB Bio-Toilet Vacuum Flush Calibration", scheduledDate: "15 Jun 2026", priority: "Critical", status: "In Progress" },
    { id: "mnt-3", trainNumber: "12952", trainName: "Rajdhani Express", yard: "Mumbai Central Pit Line 4", task: "Brake Pad & Pantograph Insulation Inspection", scheduledDate: "14 Jun 2026", priority: "Routine", status: "Cleared" },
  ],
  users: [
    { ...SEEDED_USER, status: "Active" },
    { id: "usr-priya-02", username: "priyanair", fullName: "Priya Nair", email: "priya.nair@mail.in", phone: "+91 98202 88990", walletBalance: 2450, kycVerified: true, joinedDate: "03 Mar 2025", status: "Active" },
    { id: "usr-rohan-03", username: "rohansharma", fullName: "Rohan Sharma", email: "rohan.s@mail.in", phone: "+91 99110 22334", walletBalance: 890, kycVerified: false, joinedDate: "19 Nov 2025", status: "Active" },
  ],
};

export const DEFAULT_STORE_SNAPSHOT: PlatformStoreState = {
  user: null,
  savedPassengers: SEEDED_PASSENGERS,
  bookings: SEEDED_BOOKINGS,
  notifications: SEEDED_NOTIFICATIONS,
  reviews: DEFAULT_REVIEWS,
  checkoutDraft: null,
  admin: INITIAL_ADMIN,
};

function readStoreFromDisk(): PlatformStoreState {
  if (typeof window === "undefined") return DEFAULT_STORE_SNAPSHOT;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STORE_SNAPSHOT;
    const parsed = JSON.parse(raw) as Partial<PlatformStoreState>;
    return {
      user: parsed.user ?? null,
      savedPassengers: parsed.savedPassengers ?? SEEDED_PASSENGERS,
      bookings: parsed.bookings ?? SEEDED_BOOKINGS,
      notifications: parsed.notifications ?? SEEDED_NOTIFICATIONS,
      reviews: parsed.reviews ?? DEFAULT_REVIEWS,
      checkoutDraft: parsed.checkoutDraft ?? null,
      admin: {
        ...INITIAL_ADMIN,
        ...(parsed.admin || {}),
      },
    };
  } catch {
    return DEFAULT_STORE_SNAPSHOT;
  }
}

export function writeStoreToDisk(next: PlatformStoreState) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    window.dispatchEvent(new Event(UPDATE_EVENT));
  } catch {
    // Ignore quota / restricted storage errors
  }
}

export function updatePlatformStore(
  updater: (prev: PlatformStoreState) => PlatformStoreState
) {
  const current = readStoreFromDisk();
  const next = updater(current);
  writeStoreToDisk(next);
  return next;
}

export function loginDemoUser(payload: {
  username: string;
  fullName?: string;
  email?: string;
  phone?: string;
}) {
  return updatePlatformStore((prev) => {
    const cleanName = payload.username.trim() || "Traveller";
    const user: DemoUserProfile = {
      id: `usr-${cleanName.toLowerCase().replace(/[^a-z0-9]/g, "") || "demo"}`,
      username: cleanName,
      fullName: payload.fullName?.trim() || cleanName,
      email: payload.email?.trim() || `${cleanName.toLowerCase()}@irctc-demo.in`,
      phone: payload.phone?.trim() || "+91 98765 43210",
      walletBalance: prev.user?.walletBalance ?? 6450,
      kycVerified: true,
      joinedDate: prev.user?.joinedDate || "14 Jun 2026",
    };
    const existsInAdmin = prev.admin.users.some((u) => u.username === user.username);
    return {
      ...prev,
      user,
      admin: {
        ...prev.admin,
        users: existsInAdmin
          ? prev.admin.users
          : [{ ...user, status: "Active" }, ...prev.admin.users],
      },
    };
  });
}

export function logoutDemoUser() {
  return updatePlatformStore((prev) => ({
    ...prev,
    user: null,
  }));
}

export function setCheckoutDraft(draft: CheckoutDraft | null) {
  return updatePlatformStore((prev) => ({
    ...prev,
    checkoutDraft: draft,
  }));
}

export function generateNumericPnr() {
  return String(Math.floor(2000000000 + Math.random() * 7999999999));
}

export function generatePrefixedBookingId(prefix: string) {
  return `${prefix}-${Math.floor(100000 + Math.random() * 899999)}`;
}

export function createPlatformBooking(booking: PlatformBooking) {
  return updatePlatformStore((prev) => {
    const walletDeduction =
      booking.paymentMethod === "IRCTC E-Wallet" && prev.user
        ? Math.min(prev.user.walletBalance, booking.totalPaid)
        : 0;

    const notif: PlatformNotification = {
      id: `ntf-${Date.now()}`,
      title: `Booking Confirmed (${booking.pnr})`,
      message: `${booking.title} • ${booking.dateLabel} — ₹${booking.totalPaid.toLocaleString("en-IN")} paid via ${booking.paymentMethod}.`,
      type: "booking",
      timestamp: "Just now",
      read: false,
      href: `/my-bookings/${booking.id}`,
    };

    return {
      ...prev,
      user: prev.user
        ? { ...prev.user, walletBalance: prev.user.walletBalance - walletDeduction }
        : null,
      bookings: [booking, ...prev.bookings],
      notifications: [notif, ...prev.notifications],
      checkoutDraft: null,
    };
  });
}

export function cancelPlatformBooking(bookingId: string, passengerIndexes?: number[]) {
  return updatePlatformStore((prev) => {
    let refundCredited = 0;
    let targetPnr = bookingId;

    const updatedBookings = prev.bookings.map((b) => {
      if (b.id !== bookingId && b.pnr !== bookingId) return b;
      targetPnr = b.pnr;

      if (!passengerIndexes || passengerIndexes.length === b.passengers.length) {
        refundCredited = b.totalPaid;
        return {
          ...b,
          status: "Cancelled" as const,
          refundAmount: b.totalPaid,
          cancelledAt: new Date().toLocaleDateString("en-GB", {
            day: "2-digit",
            month: "short",
            year: "numeric",
          }),
          passengers: b.passengers.map((p) => ({ ...p, status: "Cancelled" as const })),
        };
      }

      const nextPassengers = b.passengers.map((p, idx) =>
        passengerIndexes.includes(idx) ? { ...p, status: "Cancelled" as const } : p
      );
      const ratio = passengerIndexes.length / Math.max(1, b.passengers.length);
      refundCredited = Math.round(b.totalPaid * ratio);
      const allCancelled = nextPassengers.every((p) => p.status === "Cancelled");

      return {
        ...b,
        passengers: nextPassengers,
        status: allCancelled ? ("Cancelled" as const) : b.status,
        refundAmount: (b.refundAmount ?? 0) + refundCredited,
        cancelledAt: new Date().toLocaleDateString("en-GB", {
          day: "2-digit",
          month: "short",
          year: "numeric",
        }),
      };
    });

    const notif: PlatformNotification = {
      id: `ntf-${Date.now()}`,
      title: `Refund Processed for ${targetPnr}`,
      message: `Instant full refund of ₹${refundCredited.toLocaleString("en-IN")} credited to your IRCTC E-Wallet (₹0 cancellation fee).`,
      type: "refund",
      timestamp: "Just now",
      read: false,
      href: "/profile?tab=wallet",
    };

    return {
      ...prev,
      user: prev.user
        ? { ...prev.user, walletBalance: prev.user.walletBalance + refundCredited }
        : null,
      bookings: updatedBookings,
      notifications: refundCredited > 0 ? [notif, ...prev.notifications] : prev.notifications,
    };
  });
}

export function addPlatformNotification(
  notif: Omit<PlatformNotification, "id" | "timestamp" | "read">
) {
  return updatePlatformStore((prev) => ({
    ...prev,
    notifications: [
      {
        ...notif,
        id: `ntf-${Date.now()}`,
        timestamp: "Just now",
        read: false,
      },
      ...prev.notifications,
    ],
  }));
}

export function usePlatformStore() {
  const [store, setStore] = useState<PlatformStoreState>(DEFAULT_STORE_SNAPSHOT);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const sync = () => {
      setStore(readStoreFromDisk());
      setHydrated(true);
    };
    sync();
    window.addEventListener(UPDATE_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(UPDATE_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  return { store, hydrated };
}
