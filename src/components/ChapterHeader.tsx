import { getNarrativeChapter, type NarrativeChapter } from "@/constants/immersive-narrative";
import { cn } from "@/lib/utils";

interface ChapterHeaderProps {
  chapterId: NarrativeChapter["id"];
  title: string;
  subtitle: string;
  /** When set, replaces narrative chapter title in the eyebrow slot */
  eyebrow?: string;
  showObjective?: boolean;
  compact?: boolean;
}

const ChapterHeader = ({
  chapterId,
  title,
  subtitle,
  eyebrow,
  showObjective = true,
  compact = false,
}: ChapterHeaderProps) => {
  const chapter = getNarrativeChapter(chapterId);
  const eyebrowLabel = eyebrow ?? chapter?.title;

  return (
    <div className={cn("text-center", compact ? "mb-4" : "mb-12")}>
      {eyebrowLabel ? (
        <p className="text-xs uppercase tracking-[0.18em] text-accent mb-3">
          {eyebrowLabel}
        </p>
      ) : null}
      <h2 className="section-title">{title}</h2>
      <p className="section-subtitle mx-auto">{subtitle}</p>
      {showObjective && chapter?.objective ? (
        <p className="text-sm text-muted-foreground/90 max-w-2xl mx-auto mt-4">
          {chapter.objective}
        </p>
      ) : null}
    </div>
  );
};

export default ChapterHeader;
