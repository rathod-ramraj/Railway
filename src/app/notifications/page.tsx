"use client";

import { useState } from "react";
import Link from "next/link";
import { updatePlatformStore, usePlatformStore } from "@/lib/platformStore";
import { PortalPageShell } from "@/components/PortalPageShell";
import { SlidingPillTabs } from "@/components/SlidingPillTabs";

export default function NotificationsPage() {
  const { store } = usePlatformStore();
  const [filter, setFilter] = useState<"all" | "unread" | "booking" | "alert" | "refund">("all");

  const unreadCount = store.notifications.filter((n) => !n.read).length;

  const filtered = store.notifications.filter((n) => {
    if (filter === "unread") return !n.read;
    if (filter === "booking" || filter === "alert" || filter === "refund") {
      return n.type === filter;
    }
    return true;
  });

  const markAllRead = () => {
    updatePlatformStore((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => ({ ...n, read: true })),
    }));
  };

  return (
    <PortalPageShell
      eyebrow="Alerts & Updates"
      title={`Notifications${unreadCount > 0 ? ` (${unreadCount} Unread)` : ""}`}
      subtitle="Booking confirmations, Tatkal reminders, refund updates, and train disruption alerts."
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Notifications" },
      ]}
      headerRight={
        <div className="flex gap-2">
          <button
            type="button"
            onClick={markAllRead}
            className="h-11 rounded-[43px] bg-white px-5 text-sm font-medium text-[#171717] hover:bg-black hover:text-white transition-colors cursor-pointer"
          >
            Mark All Read
          </button>
        </div>
      }
    >
      <div className="overflow-x-auto no-scrollbar pb-1">
        <SlidingPillTabs
          variant="track"
          ariaLabel="Filter notifications"
          value={filter}
          onChange={setFilter}
          options={[
            { value: "all", label: `All (${store.notifications.length})` },
            { value: "unread", label: `Unread (${unreadCount})` },
            { value: "booking", label: "Bookings" },
            { value: "alert", label: "Rail Alerts" },
            { value: "refund", label: "Refunds" },
          ]}
        />
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-[24px] bg-white p-10 text-center text-sm text-[#8b8b8b]">
          You are all caught up — no notifications match this filter.
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {filtered.map((n) => (
            <article
              key={n.id}
              className={`rounded-[24px] p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border transition-colors ${
                n.read ? "bg-white border-transparent" : "bg-[#f0f7fe] border-[#0072ed]/30"
              }`}
            >
              <div className="flex flex-col gap-1">
                <div className="flex items-center gap-2">
                  {!n.read && <span className="h-2.5 w-2.5 rounded-full bg-[#0072ed]" />}
                  <span className="text-xs font-bold uppercase tracking-wider text-[#8b8b8b]">
                    {n.type} • {n.timestamp}
                  </span>
                </div>
                <h2 className="text-lg font-medium text-[#171717]">{n.title}</h2>
                <p className="text-sm text-[#555555]">{n.message}</p>
              </div>

              <div className="flex items-center gap-2.5 shrink-0">
                {n.href && (
                  <Link
                    href={n.href}
                    className="inline-flex h-10 items-center rounded-[43px] bg-black px-4 text-xs font-medium text-white"
                  >
                    Open
                  </Link>
                )}
                {!n.read && (
                  <button
                    type="button"
                    onClick={() =>
                      updatePlatformStore((prev) => ({
                        ...prev,
                        notifications: prev.notifications.map((item) =>
                          item.id === n.id ? { ...item, read: true } : item
                        ),
                      }))
                    }
                    className="h-10 rounded-[43px] bg-white px-4 text-xs font-medium text-[#171717] border border-[#dadada] cursor-pointer"
                  >
                    Mark Read
                  </button>
                )}
              </div>
            </article>
          ))}
        </div>
      )}
    </PortalPageShell>
  );
}
