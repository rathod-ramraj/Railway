"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { HOTEL_LISTINGS } from "@/data/platformData";
import { setCheckoutDraft, usePlatformStore } from "@/lib/platformStore";
import { BookingStepper } from "@/components/BookingFlowComponents";

export function HotelDetailClient({ hotelId }: { hotelId: string }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { store } = usePlatformStore();

  const hotel = HOTEL_LISTINGS.find((h) => h.id === hotelId) || HOTEL_LISTINGS[0];
  const checkin = searchParams.get("checkin") || "2026-06-22";
  const checkout = searchParams.get("checkout") || "2026-06-24";

  const [selectedRoomId, setSelectedRoomId] = useState(hotel.rooms[0].id);
  const [roomsCount, setRoomsCount] = useState(1);
  const [nights, setNights] = useState(2);

  const selectedRoom =
    hotel.rooms.find((r) => r.id === selectedRoomId) || hotel.rooms[0];

  const handleBookRoom = () => {
    setCheckoutDraft({
      mode: "hotels",
      itemId: hotel.id,
      title: `${hotel.name}`,
      subtitle: `${selectedRoom.name} • ${nights} Night(s) • ${roomsCount} Room(s)`,
      from: `Check-in ${checkin}`,
      to: `Check-out ${checkout}`,
      dateLabel: `${checkin} – ${checkout}`,
      departureTime: hotel.checkInTime,
      arrivalTime: hotel.checkOutTime,
      classOrRoom: `${selectedRoom.name} (${roomsCount} Room)`,
      quotaOrPolicy: selectedRoom.breakfastIncluded
        ? "Breakfast Included • Free Cancellation"
        : "Room Only • Free Cancellation",
      unitPrice: selectedRoom.pricePerNight,
      travellerCount: 1,
      nights,
      roomsCount,
      passengers: [],
      contactEmail: store.user?.email || "ram.rathod@irctc-demo.in",
      contactPhone: store.user?.phone || "9876543210",
      addZeroCancellation: true,
    });
    router.push("/hotels/booking/guests");
  };

  return (
    <div className="flex flex-col gap-6">
      <BookingStepper activeStep={1} steps={["Select Room", "Guest Details", "Payment & Voucher"]} />

      {/* Property Overview */}
      <section className="rounded-[24px] md:rounded-[32px] bg-white overflow-hidden grid grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-5 h-[260px] lg:h-auto bg-[#ffd88e]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={hotel.image}
            alt={hotel.name}
            className="h-full w-full object-cover"
          />
        </div>
        <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-5">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-black px-3 py-1 text-xs font-bold text-white">
                {hotel.rating} {hotel.ratingLabel} ({hotel.reviewsCount})
              </span>
              <span className="rounded-full bg-[#d5ffcf] px-3 py-1 text-xs font-bold text-[#125e07]">
                {hotel.stars}★ Luxury Property
              </span>
            </div>
            <h2 className="mt-3 text-2xl sm:text-3xl font-medium text-[#171717]">{hotel.name}</h2>
            <p className="text-sm text-[#8b8b8b] mt-1">{hotel.address}</p>
            <p className="text-sm text-[#2b2b2b] mt-3 leading-relaxed">{hotel.description}</p>

            <div className="mt-4 flex flex-wrap gap-2">
              {hotel.amenities.map((am) => (
                <span key={am} className="rounded-full bg-[#f4f4f7] px-3 py-1 text-xs font-medium text-[#2b2b2b]">
                  ✓ {am}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap gap-4 border-t border-[#ececec] pt-4 text-sm">
            <label className="flex items-center gap-2 rounded-[16px] bg-[#f4f4f7] px-4 py-2">
              <span className="text-[#8b8b8b]">Nights</span>
              <select
                value={nights}
                onChange={(e) => setNights(Number(e.target.value))}
                className="bg-transparent font-bold text-[#171717]"
              >
                {[1, 2, 3, 4, 5, 7].map((n) => (
                  <option key={n} value={n}>{n}</option>
                ))}
              </select>
            </label>
            <label className="flex items-center gap-2 rounded-[16px] bg-[#f4f4f7] px-4 py-2">
              <span className="text-[#8b8b8b]">Rooms</span>
              <select
                value={roomsCount}
                onChange={(e) => setRoomsCount(Number(e.target.value))}
                className="bg-transparent font-bold text-[#171717]"
              >
                {[1, 2, 3, 4].map((r) => (
                  <option key={r} value={r}>{r}</option>
                ))}
              </select>
            </label>
          </div>
        </div>
      </section>

      {/* Room Selection Cards */}
      <section className="rounded-[24px] bg-white p-6 flex flex-col gap-5">
        <h3 className="text-xl font-medium text-[#171717]">Available Room Categories</h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {hotel.rooms.map((room) => {
            const active = room.id === selectedRoom.id;
            return (
              <button
                key={room.id}
                type="button"
                onClick={() => setSelectedRoomId(room.id)}
                className={`rounded-[22px] border p-5 text-left flex flex-col justify-between gap-4 transition-all cursor-pointer ${
                  active
                    ? "border-[#0072ed] bg-[#f0f7fe] ring-2 ring-[#0072ed]/20"
                    : "border-[#ececec] bg-[#f4f4f7]/50 hover:border-black/30"
                }`}
              >
                <div>
                  <h4 className="text-lg font-medium text-[#171717]">{room.name}</h4>
                  <p className="text-xs text-[#8b8b8b] mt-1">
                    {room.sizeSqFt} sq.ft • {room.bedType} • Max {room.maxGuests} Guests
                  </p>
                  <ul className="mt-3 flex flex-col gap-1.5 text-xs text-[#2b2b2b]">
                    {room.inclusions.map((inc) => (
                      <li key={inc} className="text-[#125e07] font-medium">
                        ✓ {inc}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <span className="text-xs text-[#8b8b8b] line-through">
                    ₹{room.originalPrice.toLocaleString("en-IN")}
                  </span>
                  <p className="text-2xl font-bold text-[#171717]">
                    ₹{room.pricePerNight.toLocaleString("en-IN")}{" "}
                    <span className="text-xs font-normal text-[#8b8b8b]">/ night</span>
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-t border-[#ececec] pt-4">
          <div>
            <p className="text-xs text-[#8b8b8b]">
              {selectedRoom.name} • {nights} Night(s) × {roomsCount} Room(s)
            </p>
            <p className="text-2xl font-bold text-[#171717]">
              ₹{(selectedRoom.pricePerNight * nights * roomsCount).toLocaleString("en-IN")}
            </p>
          </div>

          <button
            type="button"
            onClick={handleBookRoom}
            className="h-12 rounded-[43px] bg-[#0072ed] px-8 text-base font-medium text-white pill-gloss-shadow hover:bg-[#0062cc] cursor-pointer"
          >
            Continue to Guest Details →
          </button>
        </div>
      </section>
    </div>
  );
}
