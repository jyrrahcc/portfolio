import { memo } from "react";
import { cn } from "@/lib/utils";

export type BrandLogoMarkSize = "sm" | "md" | "lg";

const sizeClasses: Record<BrandLogoMarkSize, string> = {
  sm: "text-[clamp(1.5rem,3.5vw,1.75rem)]",
  md: "text-3xl",
  lg: "text-[clamp(2.75rem,9vw,4rem)]",
};

export interface BrandLogoMarkProps {
  size?: BrandLogoMarkSize;
  className?: string;
  /** Soft gradient halo — matches loading screen wordmark */
  showHalo?: boolean;
}

/** Canonical wordmark: JY gradient + accent period (loading screen & header). */
export const BrandLogoMark = memo(
  ({ size = "sm", className, showHalo = false }: BrandLogoMarkProps) => (
    <span
      className={cn(
        "brand-logo-mark relative inline-flex items-baseline justify-center px-0.5",
        `brand-logo-mark--${size}`,
        className,
      )}
    >
      {showHalo && (
        <span className="brand-logo-mark__halo pointer-events-none" aria-hidden />
      )}
      <span
        className={cn(
          "brand-logo-mark__text relative z-[1] inline-flex items-baseline font-heading font-extrabold leading-none tracking-[-0.04em]",
          sizeClasses[size],
        )}
      >
        <span className="text-gradient">JY</span>
        <span className="text-accent" aria-hidden="true">
          .
        </span>
      </span>
    </span>
  ),
);

BrandLogoMark.displayName = "BrandLogoMark";
