import type { ReactNode } from "react";

type GlassVariant = "default" | "dark" | "emerald" | "frosted" | "floating" | "light";

const VARIANTS: Record<GlassVariant, string> = {
  default: "glass",
  dark: "glass-dark",
  emerald: "glass-emerald",
  frosted: "glass-frosted",
  floating: "glass-floating",
  light: "glass-light",
};

interface GlassProps {
  variant?: GlassVariant;
  className?: string;
  children: ReactNode;
}

export default function Glass({ variant = "default", className = "", children }: GlassProps) {
  return (
    <div className={`relative ${VARIANTS[variant]} ${className}`}>{children}</div>
  );
}
