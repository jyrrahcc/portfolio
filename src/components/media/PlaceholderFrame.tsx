import { cn } from "@/lib/utils";

interface PlaceholderFrameProps {
  slot: string;
  label?: string;
  aspectRatio?: "16/9" | "4/3" | "1/1" | "3/4";
  src?: string;
  className?: string;
  overlay?: boolean;
}

const aspectClasses: Record<NonNullable<PlaceholderFrameProps["aspectRatio"]>, string> = {
  "16/9": "aspect-video",
  "4/3": "aspect-[4/3]",
  "1/1": "aspect-square",
  "3/4": "aspect-[3/4]",
};

const PlaceholderFrame = ({
  slot,
  label,
  aspectRatio = "16/9",
  src,
  className,
  overlay = true,
}: PlaceholderFrameProps) => (
  <div
    data-asset-slot={slot}
    className={cn(
      "relative overflow-hidden rounded-2xl border border-white/10 bg-[#0E1018]",
      aspectClasses[aspectRatio],
      className,
    )}
  >
    {src ? (
      <img
        src={src}
        alt={label ?? slot}
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover"
      />
    ) : (
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 30% 20%, rgba(47,231,255,0.18) 0%, transparent 45%), radial-gradient(circle at 80% 70%, rgba(123,108,255,0.2) 0%, transparent 50%), linear-gradient(145deg, #0a0b10 0%, #12141c 100%)",
        }}
      />
    )}
    {overlay && (
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent pointer-events-none" />
    )}
    {label && (
      <span className="absolute bottom-3 left-3 text-[10px] uppercase tracking-[0.18em] text-white/60">
        {label}
      </span>
    )}
  </div>
);

export default PlaceholderFrame;
