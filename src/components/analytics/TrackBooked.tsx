"use client";

import { useEffect } from "react";
import { track } from "@/lib/track";

/**
 * Fires `book_appointment` when the calendar redirects here with ?booked=1.
 * Configure the GoHighLevel calendar's "redirect after booking" URL to /en/thank-you?booked=1
 * (or /es/thank-you?booked=1). See README → Analytics.
 */
export function TrackBooked() {
  useEffect(() => {
    if (new URLSearchParams(window.location.search).get("booked") === "1") {
      const id = window.setTimeout(() => track("book_appointment", { source: "calendar_redirect" }), 600);
      return () => window.clearTimeout(id);
    }
  }, []);
  return null;
}
