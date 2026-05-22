import { getNarrativeChapter, type NarrativeChapter } from "@/constants/immersive-narrative";

interface ChapterHeaderProps {
  chapterId: NarrativeChapter["id"];
  title: string;
  subtitle: string;
}

const ChapterHeader = ({ chapterId, title, subtitle }: ChapterHeaderProps) => {
  const chapter = getNarrativeChapter(chapterId);

  return (
    <div className="text-center mb-12">
      {chapter && (
        <p className="text-xs uppercase tracking-[0.18em] text-accent mb-3">
          {chapter.title}
        </p>
      )}
      <h2 className="section-title">{title}</h2>
      <p className="section-subtitle mx-auto">{subtitle}</p>
      {chapter && (
        <p className="text-sm text-muted-foreground/90 max-w-2xl mx-auto">
          {chapter.objective}
        </p>
      )}
    </div>
  );
};

export default ChapterHeader;
