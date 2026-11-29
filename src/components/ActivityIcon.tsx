import React from "react";
import {
  BookOpen,
  CodeXml,
  FileText,
  Film,
  Gamepad2,
  GraduationCap,
  PartyPopper,
  Radio,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Trophy,
  type LucideIcon,
} from "lucide-react";
import type { ActivitySlug } from "@/data/activities";

const ICONS: Record<ActivitySlug, LucideIcon> = {
  movies: Film,
  books: BookOpen,
  documents: FileText,
  sports: Trophy,
  streaming: Radio,
  anime: Sparkles,
  games: Gamepad2,
  shopping: ShoppingBag,
  coding: CodeXml,
  privacy: ShieldCheck,
  learning: GraduationCap,
  fun: PartyPopper,
};

export function ActivityIcon({
  slug,
  className = "w-5 h-5",
}: {
  slug: ActivitySlug;
  className?: string;
}) {
  const Icon = ICONS[slug];
  return <Icon className={className} aria-hidden="true" />;
}
