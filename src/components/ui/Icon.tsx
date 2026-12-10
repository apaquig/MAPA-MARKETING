import {
  ArrowRight, ArrowUpRight, Briefcase, Calculator, CalendarClock, CalendarX, CalendarX2, Check, ChevronDown, ClipboardList,
  Compass, CreditCard, Eye, Gauge, HardHat, Hammer, Languages, Layers, LayoutTemplate, LifeBuoy, Magnet, Mail, MapPin,
  Megaphone, Menu, MessageCircle, MessageCircleWarning, MonitorX, Phone, PenLine, Plug, Repeat, SearchX, ShieldCheck,
  Share2, Sparkles, SprayCan, Target, Telescope, Truck, UsersRound, UtensilsCrossed, Video, Workflow, Wrench, X, KeyRound,
  BadgeDollarSign, ChartNoAxesCombined, Globe, Minus, Plus, Info, type LucideProps,
} from "lucide-react";
import type { ComponentType } from "react";

const icons: Record<string, ComponentType<LucideProps>> = {
  ArrowRight, ArrowUpRight, Briefcase, Calculator, CalendarClock, CalendarX, CalendarX2, Check, ChevronDown, ClipboardList,
  Compass, CreditCard, Eye, Gauge, HardHat, Hammer, Languages, Layers, LayoutTemplate, LifeBuoy, Magnet, Mail, MapPin,
  Megaphone, Menu, MessageCircle, MessageCircleWarning, MonitorX, Phone, PenLine, Plug, Repeat, SearchX, ShieldCheck,
  Share2, Sparkles, SprayCan, Target, Telescope, Truck, UsersRound, UtensilsCrossed, Video, Workflow, Wrench, X, KeyRound,
  BadgeDollarSign, ChartNoAxesCombined, Globe, Minus, Plus, Info,
};

export function Icon({ name, className, size = 20, strokeWidth = 1.75 }: { name: string; className?: string; size?: number; strokeWidth?: number }) {
  const C = icons[name] ?? Sparkles;
  return <C className={className} size={size} strokeWidth={strokeWidth} aria-hidden="true" focusable="false" />;
}
