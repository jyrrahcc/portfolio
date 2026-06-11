import { memo } from "react";
import { motion } from "framer-motion";
import { BrandLogoMark } from "@/components/brand/BrandLogoMark";
import { cn } from "@/lib/utils";

interface LogoProps {
  onClick?: () => void;
  className?: string;
}

/** Header wordmark — same mark as the boot screen, without extra chrome or glow layers. */
const InteractiveLogo = memo(({ onClick, className }: LogoProps) => (
  <motion.a
    href="#home"
    onClick={onClick}
    className={cn("site-header__logo inline-flex shrink-0", className)}
    aria-label="John Yrrah Cabiles — home"
    whileHover={{ scale: 1.03 }}
    whileTap={{ scale: 0.97 }}
  >
    <BrandLogoMark size="sm" showHalo />
  </motion.a>
));

InteractiveLogo.displayName = "InteractiveLogo";

export default InteractiveLogo;
