import React from "react";
import {
  Box,
  Building2,
  Factory,
  Home,
  ShieldCheck,
  Warehouse,
  Wrench,
  Zap,
} from "lucide-react";
import type { ServiceIconKey } from "@/types/site";

interface ServiceIconProps {
  name: ServiceIconKey;
  className?: string;
}

export function ServiceIcon({ name, className = "h-5 w-5" }: ServiceIconProps) {
  switch (name) {
    case "factory":
      return <Factory className={className} aria-hidden="true" />;
    case "building":
      return <Building2 className={className} aria-hidden="true" />;
    case "warehouse":
      return <Warehouse className={className} aria-hidden="true" />;
    case "home":
      return <Home className={className} aria-hidden="true" />;
    case "box":
      return <Box className={className} aria-hidden="true" />;
    case "shield-check":
      return <ShieldCheck className={className} aria-hidden="true" />;
    case "wrench":
      return <Wrench className={className} aria-hidden="true" />;
    case "zap":
    default:
      return <Zap className={className} aria-hidden="true" />;
  }
}
