"use client";

import { useState } from "react";
import type { CustomerReview } from "@/data/platformData";
import { updatePlatformStore, usePlatformStore } from "@/lib/platformStore";
import { PortalPageShell } from "@/components/PortalPageShell";
import { SlidingPillTabs } from "@/components/SlidingPillTabs";

export default function ReviewsPage() {
  const { store } = usePlatformStore();
  const [modeFilter, setModeFilter] = useState<"All" | CustomerReview["mode"]>("All");
  const [author, setAuthor] = useState(store.user?.fullName || "");
  const [city, setCity] = useState("Ahmedabad");
  const [mode, setMode] = useState<CustomerReview["mode"]>("Trains");
  const [rating, setRating] = useState(5);
  const [title, setTitle] = useState("");
  const [comment, setComment] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const visible = store.reviews.filter((r) => modeFilter === "All" || r.mode === modeFilter);
  const avgRating = (
    store.reviews.reduce((sum, r) => sum + r.rating, 0) / Math.max(1, store.reviews.length)
  ).toFixed(1);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!author.trim() || !title.trim() || !comment.trim()) return;
    const entry: CustomerReview = {
      id: `rev-${Date.now()}`,
      author: author.trim(),
      city: city.trim() || "India",
      mode,
      rating,
      title: title.trim(),
      comment: comment.trim(),
      date: new Date().toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }),
      verified: true,
    };
    updatePlatformStore((prev) => ({
      ...prev,
      reviews: [entry, ...prev.reviews],
    }));
    setTitle("");
    setComment("");
    setSubmitted(true);
  };

  return (
    <PortalPageShell
      eyebrow="Verified Traveller Feedback"
      title="Customer Reviews & Ratings"
      subtitle="See what thousands of rail, air, bus, and hotel travellers say about their booking journey."
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Customer Reviews" },
      ]}
      headerRight={
        <div className="rounded-[20px] bg-white px-5 py-3 text-center">
          <p className="text-2xl font-bold text-[#171717]">{avgRating} / 5.0</p>
          <p className="text-xs text-[#125e07] font-medium">
            {store.reviews.length} Verified Reviews
          </p>
        </div>
      }
    >
      <div className="overflow-x-auto no-scrollbar pb-1">
        <SlidingPillTabs
          variant="track"
          ariaLabel="Filter reviews by travel mode"
          value={modeFilter}
          onChange={setModeFilter}
          options={[
            { value: "All", label: "All Modes" },
            { value: "Trains", label: "Trains" },
            { value: "Flights", label: "Flights" },
            { value: "Bus", label: "Bus" },
            { value: "Hotels", label: "Hotels" },
          ]}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 flex flex-col gap-4">
          {visible.map((rev) => (
            <article key={rev.id} className="rounded-[24px] bg-white p-6 flex flex-col gap-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="rounded-full bg-[#f0f7fe] px-3 py-1 text-xs font-bold text-[#0072ed]">
                    {rev.mode}
                  </span>
                  <span className="rounded-full bg-[#d5ffcf] px-3 py-1 text-xs font-bold text-[#125e07]">
                    {"★".repeat(rev.rating)} ({rev.rating}.0)
                  </span>
                </div>
                <span className="text-xs text-[#8b8b8b]">{rev.date}</span>
              </div>
              <h2 className="text-lg font-medium text-[#171717]">{rev.title}</h2>
              <p className="text-sm text-[#555555] leading-relaxed">{rev.comment}</p>
              <p className="text-xs font-medium text-[#8b8b8b]">
                — {rev.author} ({rev.city})
              </p>
            </article>
          ))}
        </div>

        <form
          onSubmit={handleSubmit}
          className="lg:col-span-5 rounded-[24px] bg-white p-6 flex flex-col gap-3.5"
        >
          <h2 className="text-xl font-medium text-[#171717]">Share Your Trip Review</h2>
          {submitted && (
            <p role="status" className="rounded-[14px] bg-[#f0ffee] border border-[#2fc21a] px-4 py-2.5 text-xs font-medium text-[#125e07]">
              Thank you! Your verified review has been published.
            </p>
          )}
          <input
            type="text"
            required
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            placeholder="Your Full Name"
            className="rounded-[16px] bg-[#f4f4f7] px-4 py-3 text-sm font-medium"
          />
          <div className="grid grid-cols-2 gap-3">
            <input
              type="text"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder="City"
              className="rounded-[16px] bg-[#f4f4f7] px-4 py-3 text-sm font-medium"
            />
            <select
              value={mode}
              onChange={(e) => setMode(e.target.value as CustomerReview["mode"])}
              className="rounded-[16px] bg-[#f4f4f7] px-4 py-3 text-sm font-medium"
            >
              <option value="Trains">Trains</option>
              <option value="Flights">Flights</option>
              <option value="Bus">Bus</option>
              <option value="Hotels">Hotels</option>
            </select>
          </div>
          <select
            value={rating}
            onChange={(e) => setRating(Number(e.target.value))}
            className="rounded-[16px] bg-[#f4f4f7] px-4 py-3 text-sm font-medium"
          >
            <option value={5}>5 Stars — Excellent</option>
            <option value={4}>4 Stars — Very Good</option>
            <option value={3}>3 Stars — Good</option>
            <option value={2}>2 Stars — Needs Improvement</option>
          </select>
          <input
            type="text"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Headline summary"
            className="rounded-[16px] bg-[#f4f4f7] px-4 py-3 text-sm font-medium"
          />
          <textarea
            required
            rows={3}
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="Describe your booking and travel experience..."
            className="rounded-[16px] bg-[#f4f4f7] px-4 py-3 text-sm font-medium"
          />
          <button
            type="submit"
            className="h-11 rounded-[43px] bg-[#0072ed] text-sm font-medium text-white pill-gloss-shadow cursor-pointer"
          >
            Publish Review
          </button>
        </form>
      </div>
    </PortalPageShell>
  );
}
