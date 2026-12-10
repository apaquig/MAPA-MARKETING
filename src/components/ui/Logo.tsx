/** PROVISIONAL logo. Replace with the official logo when available (see PENDING.md). */
export function LogoMark({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true" focusable="false">
      <rect width="64" height="64" rx="16" fill="#E11D2E" />
      <path d="M32 11c-8 0-14.5 6.2-14.5 14 0 10.7 14.5 26.5 14.5 26.5S46.5 35.7 46.5 25c0-7.8-6.5-14-14.5-14z" fill="#0A0A0B" />
      <circle cx="32" cy="25" r="6" fill="#fff" />
    </svg>
  );
}

export function Logo({ dark = true }: { dark?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <LogoMark />
      <span className={`flex flex-col leading-none ${dark ? "text-white" : "text-ink"}`}>
        <span className="font-display text-[19px] font-bold tracking-tight">MAPA</span>
        <span className="mt-0.5 text-[9.5px] font-semibold uppercase tracking-[0.32em] text-red-soft">Marketing</span>
      </span>
    </span>
  );
}
