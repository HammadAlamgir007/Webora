import React from "react";
import {
  Sparkles,
  Terminal,
  PenTool,
  Clock,
  Film,
  FileText,
  Landmark,
  ShieldCheck,
  Wrench,
  ShoppingBag,
  Newspaper,
  Download,
} from "lucide-react";
import type { CategoryItem } from "@/data/webora-data";

export function CategoryIcon({
  icon,
  className = "w-5 h-5",
}: {
  icon: CategoryItem["icon"];
  className?: string;
}) {
  switch (icon) {
    case "sparkles":
      return <Sparkles className={className} strokeWidth={1.75} />;
    case "terminal":
      return <Terminal className={className} strokeWidth={1.75} />;
    case "pen":
      return <PenTool className={className} strokeWidth={1.75} />;
    case "clock":
      return <Clock className={className} strokeWidth={1.75} />;
    case "film":
      return <Film className={className} strokeWidth={1.75} />;
    case "file":
      return <FileText className={className} strokeWidth={1.75} />;
    case "landmark":
      return <Landmark className={className} strokeWidth={1.75} />;
    case "shield":
      return <ShieldCheck className={className} strokeWidth={1.75} />;
    case "wrench":
      return <Wrench className={className} strokeWidth={1.75} />;
    case "shopping":
      return <ShoppingBag className={className} strokeWidth={1.75} />;
    case "newspaper":
      return <Newspaper className={className} strokeWidth={1.75} />;
    case "download":
      return <Download className={className} strokeWidth={1.75} />;
  }
}
