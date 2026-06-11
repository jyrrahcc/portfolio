import { memo } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { cn } from "@/lib/utils";
import { useSoundEffects } from "@/hooks/useSoundEffects";

const chromeButtonClass =
  "relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-full border border-foreground/10 bg-foreground/[0.06] transition-all duration-200 hover:border-foreground/20 hover:bg-foreground/[0.12] group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background";

interface SoundToggleProps {
  className?: string;
}

const SoundToggle = memo(({ className }: SoundToggleProps) => {
  const { isMuted, toggleSound } = useSoundEffects();

  return (
    <button
      type="button"
      onClick={toggleSound}
      className={cn(chromeButtonClass, className)}
      title={isMuted ? "Enable sound effects" : "Disable sound effects"}
      aria-label={isMuted ? "Enable sound effects" : "Disable sound effects"}
    >
      <div className="absolute inset-0 bg-gradient-to-r from-accent/20 to-purple-500/20 opacity-0 transition-opacity group-hover:opacity-100" />
      {isMuted ? (
        <VolumeX className="relative z-10 h-5 w-5 text-muted-foreground group-hover:text-accent transition-colors" />
      ) : (
        <Volume2 className="relative z-10 h-5 w-5 text-accent transition-colors" />
      )}
    </button>
  );
});

SoundToggle.displayName = "SoundToggle";

export default SoundToggle;
