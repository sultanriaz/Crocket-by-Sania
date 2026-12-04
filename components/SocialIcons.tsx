import React from "react";
import { Instagram, Globe } from "lucide-react";
import type { SocialLink } from "@/types";

export function SocialIcon({
  icon,
  className = "h-5 w-5",
}: {
  icon: SocialLink["icon"];
  className?: string;
}) {
  switch (icon) {
    case "instagram":
      return <Instagram className={className} aria-hidden="true" />;
    default:
      return <Globe className={className} aria-hidden="true" />;
  }
}
