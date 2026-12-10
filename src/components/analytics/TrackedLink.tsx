"use client";

import Link from "next/link";
import { useEffect, type ComponentProps } from "react";
import { track, type TrackEvent } from "@/lib/track";

export function TrackedLink({ event, params, ...rest }: { event: TrackEvent; params?: Record<string, string | number | boolean> } & ComponentProps<typeof Link>) {
  return <Link {...rest} onClick={(e) => { track(event, params); rest.onClick?.(e); }} />;
}

export function TrackedAnchor({ event, params, ...rest }: { event: TrackEvent; params?: Record<string, string | number | boolean> } & ComponentProps<"a">) {
  return <a {...rest} onClick={(e) => { track(event, params); rest.onClick?.(e); }} />;
}

/** Fires an event once when the page mounts (e.g. view_pricing, view_service). */
export function TrackOnView({ event, params }: { event: TrackEvent; params?: Record<string, string | number | boolean> }) {
  useEffect(() => {
    // wait a tick so the consent state / scripts are ready
    const id = window.setTimeout(() => track(event, params), 600);
    return () => window.clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return null;
}
