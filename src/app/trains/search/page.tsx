import type { Metadata } from "next";
import { Suspense } from "react";
import { TrainSearchResultsClient } from "@/components/TrainSearchResultsClient";

export const metadata: Metadata = {
  title: "Train Search Results | IRCTC",
  description: "Filter available trains, check seat classes, and book IRCTC tickets.",
};

export default function TrainSearchPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-dvh bg-[#f6f6f6] flex items-center justify-center text-sm text-[#8b8b8b]">
          Loading train availability...
        </div>
      }
    >
      <TrainSearchResultsClient />
    </Suspense>
  );
}
