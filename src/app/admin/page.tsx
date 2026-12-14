import type { Metadata } from "next";
import { AdminDashboardClient } from "@/components/AdminDashboardClient";

export const metadata: Metadata = {
  title: "Admin Operations Dashboard | IRCTC",
  description:
    "Manage trains, stations, routes, coaches, fares, bookings, users, staff, maintenance, and revenue reports.",
};

export default function AdminDashboardPage() {
  return <AdminDashboardClient />;
}
