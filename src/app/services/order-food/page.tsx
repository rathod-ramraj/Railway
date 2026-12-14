"use client";

import { Suspense, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { CATERING_MENU, type CateringMenuItem } from "@/data/platformData";
import { createPlatformBooking, usePlatformStore } from "@/lib/platformStore";
import { PortalPageShell } from "@/components/PortalPageShell";
import { SlidingPillTabs } from "@/components/SlidingPillTabs";

function OrderFoodContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialPnr = searchParams.get("pnr") || "2418956320";

  const { store } = usePlatformStore();
  const [pnr, setPnr] = useState(initialPnr);
  const [coachSeat, setCoachSeat] = useState("A1 / 17");
  const [category, setCategory] = useState<"All" | CateringMenuItem["category"]>("All");
  const [vegOnly, setVegOnly] = useState(false);
  const [cart, setCart] = useState<Record<string, number>>({
    "food-thali-maharaja": 1,
  });

  const filteredMenu = useMemo(() => {
    return CATERING_MENU.filter((item) => {
      if (category !== "All" && item.category !== category) return false;
      if (vegOnly && !item.veg) return false;
      return true;
    });
  }, [category, vegOnly]);

  const cartItems = Object.entries(cart)
    .map(([id, qty]) => {
      const item = CATERING_MENU.find((m) => m.id === id);
      return item && qty > 0 ? { item, qty } : null;
    })
    .filter((x): x is { item: CateringMenuItem; qty: number } => Boolean(x));

  const totalAmount = cartItems.reduce((sum, entry) => sum + entry.item.price * entry.qty, 0);

  const adjustQty = (id: string, delta: number) => {
    setCart((prev) => {
      const next = (prev[id] || 0) + delta;
      if (next <= 0) {
        const copy = { ...prev };
        delete copy[id];
        return copy;
      }
      return { ...prev, [id]: Math.min(8, next) };
    });
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (cartItems.length === 0) return;

    const id = `FOOD-${Math.floor(100000 + Math.random() * 899999)}`;
    const firstStation = cartItems[0].item.station;
    createPlatformBooking({
      id,
      pnr: id,
      mode: "food",
      title: `E-Catering (${cartItems.map((c) => `${c.qty}× ${c.item.name.split(" ")[0]}`).join(", ")})`,
      subtitle: `Deliver to PNR ${pnr} • Seat ${coachSeat} at ${firstStation}`,
      from: cartItems[0].item.restaurant,
      to: `Seat ${coachSeat} (${firstStation})`,
      dateLabel: "Next Station Halt Delivery",
      departureTime: "Prepared Fresh",
      arrivalTime: `${cartItems[0].item.prepMinutes} mins`,
      classOrRoom: `${cartItems.reduce((s, c) => s + c.qty, 0)} Items`,
      quotaOrPolicy: `PNR ${pnr} • E-Catering Assured`,
      passengers: [
        {
          name: store.user?.fullName || "Rathod Ram",
          age: 26,
          gender: "Male",
          berthPreference: "No Preference",
          seatAssignment: `Berth ${coachSeat}`,
          status: "Confirmed",
        },
      ],
      baseFare: totalAmount,
      taxesAndFees: Math.round(totalAmount * 0.05),
      discount: 0,
      totalPaid: totalAmount + Math.round(totalAmount * 0.05),
      paymentMethod: "UPI On Delivery / Online",
      contactEmail: store.user?.email || "ram.rathod@irctc-demo.in",
      contactPhone: store.user?.phone || "9876543210",
      status: "Confirmed",
      bookedAt: new Date().toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }),
    });
    router.push(`/my-bookings/${id}`);
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Delivery PNR & Filter Strip */}
      <div className="rounded-[24px] bg-white p-5 sm:p-6 flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 flex-1">
          <div>
            <label className="block text-[13px] font-medium text-[#8b8b8b] mb-1">
              Passenger PNR
            </label>
            <input
              type="text"
              value={pnr}
              onChange={(e) => setPnr(e.target.value)}
              className="w-full rounded-[16px] bg-[#f4f4f7] px-4 py-3 text-sm font-medium"
            />
          </div>
          <div>
            <label className="block text-[13px] font-medium text-[#8b8b8b] mb-1">
              Coach / Berth Number
            </label>
            <input
              type="text"
              value={coachSeat}
              onChange={(e) => setCoachSeat(e.target.value)}
              className="w-full rounded-[16px] bg-[#f4f4f7] px-4 py-3 text-sm font-medium"
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="overflow-x-auto no-scrollbar">
            <SlidingPillTabs
              variant="track"
              ariaLabel="Food categories"
              value={category}
              onChange={setCategory}
              options={[
                { value: "All", label: "All" },
                { value: "Thali", label: "Thali" },
                { value: "Jain", label: "Jain" },
                { value: "South Indian", label: "South" },
                { value: "Snacks", label: "Snacks" },
              ]}
            />
          </div>
          <label className="flex items-center gap-2 rounded-full bg-[#f0ffee] border border-[#2fc21a] px-3.5 py-2 text-xs font-bold text-[#125e07] cursor-pointer">
            <input
              type="checkbox"
              checked={vegOnly}
              onChange={(e) => setVegOnly(e.target.checked)}
              className="accent-[#125e07]"
            />
            <span>Pure Veg</span>
          </label>
        </div>
      </div>

      {/* Menu Grid + Order Cart */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {filteredMenu.map((item) => {
            const qty = cart[item.id] || 0;
            return (
              <article
                key={item.id}
                className="rounded-[24px] bg-white p-5 flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                        item.veg ? "bg-[#d5ffcf] text-[#125e07]" : "bg-red-100 text-red-700"
                      }`}
                    >
                      {item.veg ? "VEG" : "NON-VEG"} • {item.category}
                    </span>
                    <span className="text-xs font-medium text-[#8b8b8b]">
                      ★ {item.rating} • {item.prepMinutes}m
                    </span>
                  </div>
                  <h2 className="mt-2.5 text-lg font-medium text-[#171717]">{item.name}</h2>
                  <p className="text-xs text-[#555555] mt-1">
                    {item.restaurant} • {item.station}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-[#f0f0f0]">
                  <p className="text-lg font-bold text-[#171717]">₹{item.price}</p>
                  {qty === 0 ? (
                    <button
                      type="button"
                      onClick={() => adjustQty(item.id, 1)}
                      className="h-9 rounded-[43px] bg-black px-5 text-xs font-medium text-white pill-gloss-shadow hover:bg-[#0072ed] cursor-pointer"
                    >
                      + Add Meal
                    </button>
                  ) : (
                    <div className="flex items-center gap-2 rounded-full bg-[#deefff] px-2.5 py-1">
                      <button
                        type="button"
                        onClick={() => adjustQty(item.id, -1)}
                        className="h-7 w-7 rounded-full bg-white text-sm font-bold text-[#0072ed] cursor-pointer"
                      >
                        −
                      </button>
                      <span className="w-5 text-center text-sm font-bold text-[#0072ed]">
                        {qty}
                      </span>
                      <button
                        type="button"
                        onClick={() => adjustQty(item.id, 1)}
                        className="h-7 w-7 rounded-full bg-white text-sm font-bold text-[#0072ed] cursor-pointer"
                      >
                        +
                      </button>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        <form
          onSubmit={handlePlaceOrder}
          className="lg:col-span-4 rounded-[24px] bg-white p-6 flex flex-col gap-4 lg:sticky lg:top-6"
        >
          <h2 className="text-xl font-medium text-[#171717]">Seat Delivery Tray</h2>
          {cartItems.length === 0 ? (
            <p className="text-sm text-[#8b8b8b]">Add freshly prepared dishes from the menu to order.</p>
          ) : (
            <>
              <div className="flex flex-col gap-2.5">
                {cartItems.map(({ item, qty }) => (
                  <div key={item.id} className="flex items-center justify-between gap-2 text-sm">
                    <span className="text-[#171717]">
                      {qty}× {item.name}
                    </span>
                    <span className="font-bold">₹{item.price * qty}</span>
                  </div>
                ))}
              </div>
              <div className="border-t border-[#ececec] pt-3 flex flex-col gap-1.5 text-sm">
                <div className="flex justify-between">
                  <span className="text-[#555555]">Item Total</span>
                  <span>₹{totalAmount}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#555555]">GST (5%)</span>
                  <span>₹{Math.round(totalAmount * 0.05)}</span>
                </div>
                <div className="flex justify-between text-lg font-bold text-[#171717] pt-2">
                  <span>Payable</span>
                  <span>₹{totalAmount + Math.round(totalAmount * 0.05)}</span>
                </div>
              </div>
              <button
                type="submit"
                className="h-12 rounded-[43px] bg-[#0072ed] text-sm font-medium text-white pill-gloss-shadow hover:bg-[#0062cc] cursor-pointer"
              >
                Place E-Catering Order
              </button>
            </>
          )}
        </form>
      </div>
    </div>
  );
}

export default function OrderFoodPage() {
  return (
    <PortalPageShell
      activeMode="trains"
      eyebrow="IRCTC E-Catering"
      title="Order Fresh Food On Train"
      subtitle="Verified station restaurants delivering hot regional thalis, Jain meals & snacks directly to your berth."
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Quick Services", href: "/services" },
        { label: "Order Food" },
      ]}
    >
      <Suspense fallback={<div className="rounded-[24px] bg-white p-8 text-center text-sm text-[#8b8b8b]">Loading menu...</div>}>
        <OrderFoodContent />
      </Suspense>
    </PortalPageShell>
  );
}
