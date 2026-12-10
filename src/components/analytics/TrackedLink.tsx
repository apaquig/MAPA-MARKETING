import type { ComponentProps } from "react";
import type { TrackEvent } from "@/lib/track";

type P = Record<string, string | number | boolean>;
const attrs = (event: TrackEvent, params?: P) => ({ "data-track": event, ...(params ? { "data-track-params": JSON.stringify(params) } : {}) });

/** Anchors that fire an analytics event on click. Handled by the delegated listener in `Base.astro` (no per-link JS). */
export function TrackedLink({ event, params, ...rest }: { event: TrackEvent; params?: P } & ComponentProps<"a">) {
  return <a {...rest} {...attrs(event, params)} />;
}
export const TrackedAnchor = TrackedLink;

/** Fires an event once when the page loads (e.g. view_pricing, view_service). Handled in `Base.astro`. */
export function TrackOnView({ event, params }: { event: TrackEvent; params?: P }) {
  return <span hidden data-track-view={event} {...(params ? { "data-track-params": JSON.stringify(params) } : {})} />;
}
