"use client";

import { Icon } from "@/components/ui/Icon";
import { track } from "@/lib/track";

/** Rendered by the layout ONLY when a confirmed WhatsApp number exists. */
export function WhatsAppFloat({ number, label }: { number: string; label: string }) {
  return (
    <a
      href={`https://wa.me/${number.replace(/\D/g, "")}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      onClick={() => track("click_whatsapp", { placement: "floating" })}
      className="fixed bottom-5 right-5 z-50 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-xl transition hover:scale-105 focus-visible:outline-offset-4"
    >
      <Icon name="MessageCircle" size={26} />
    </a>
  );
}
