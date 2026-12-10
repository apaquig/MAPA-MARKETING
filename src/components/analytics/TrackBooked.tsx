"use client";

import { useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { track } from "@/lib/track";

/**
 * Fires `book_appointment` when the calendar redirects here with ?booked=1.
 * Configure the GoHighLevel calendar's "redirect after booking" URL to /en/thank-you?booked=1
 * (or /es/thank-you?booked=1). See README → Analytics.
 */
export function TrackBooked() {
  const params = useSearchParams();
  useEffect(() => {
    if (params.get("booked") === "1") {
      const id = window.setTimeout(() => track("book_appointment", { source: "calendar_redirect" }), 600);
      return () => window.clearTimeout(id);
    }
  }, [params]);
  return null;
}
