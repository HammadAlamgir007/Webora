import React from "react";
import {
  Briefcase,
  Calculator,
  Camera,
  Clapperboard,
  Code2,
  Compass,
  GraduationCap,
  Languages,
  Megaphone,
  Mic,
  Microscope,
  Music,
  Palette,
  PenLine,
  Scale,
  ShieldCheck,
  Stethoscope,
  Store,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";

const PROFESSION_ICONS: Record<string, LucideIcon> = {
  "seo-specialists": TrendingUp,
  "doctors-healthcare": Stethoscope,
  musicians: Music,
  "editors-creators": Clapperboard,
  developers: Code2,
  cybersecurity: ShieldCheck,
  "ui-ux-designers": Palette,
  "writers-authors": PenLine,
  "digital-marketers": Megaphone,
  photographers: Camera,
  researchers: Microscope,
  "teachers-educators": GraduationCap,
  "accountants-finance": Calculator,
  "lawyers-legal": Scale,
  "architects-engineers": Compass,
  freelancers: Briefcase,
  podcasters: Mic,
  translators: Languages,
  "ecommerce-sellers": Store,
};

/** Consistent Lucide icon rendered for each Professional Toolkit module. */
export function ProfessionIcon({
  slug,
  className = "w-4 h-4",
}: {
  slug: string;
  className?: string;
}) {
  const Icon = PROFESSION_ICONS[slug] ?? Briefcase;
  return <Icon className={className} strokeWidth={1.85} aria-hidden="true" />;
}
