import { useEffect, useState } from 'react';
import { Clock } from 'lucide-react';
import { useLenis } from '@/hooks/useLenis';

interface ReadingProgressProps {
  sectionId?: string;
}

const ReadingProgress = ({ sectionId }: ReadingProgressProps) => {
  const lenis = useLenis();
  const [readingTime, setReadingTime] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Calculate reading time (average 200 words per minute)
    const calculateReadingTime = () => {
      const element = sectionId 
        ? document.getElementById(sectionId)
        : document.body;

      if (!element) return 0;

      const text = element.textContent || '';
      const wordCount = text.trim().split(/\s+/).length;
      const minutes = Math.ceil(wordCount / 200);
      return minutes;
    };

    setReadingTime(calculateReadingTime());
  }, [sectionId]);

  useEffect(() => {
    const updateProgress = () => {
      const element = sectionId 
        ? document.getElementById(sectionId)
        : document.body;

      if (!element) return;

      const rect = element.getBoundingClientRect();
      const elementHeight = element.scrollHeight;
      const viewportHeight = window.innerHeight;
      
      // Calculate how much of the element has been scrolled past
      const scrolled = Math.max(0, -rect.top);
      const total = elementHeight - viewportHeight;
      const percentage = Math.min(100, Math.max(0, (scrolled / total) * 100));

      setProgress(percentage);
    };

    if (lenis) {
      lenis.on('scroll', updateProgress);
      updateProgress();
      return () => {
        lenis.off('scroll', updateProgress);
      };
    } else {
      window.addEventListener('scroll', updateProgress);
      updateProgress();
      return () => window.removeEventListener('scroll', updateProgress);
    }
  }, [sectionId, lenis]);

  if (readingTime === 0) return null;

  return (
    <div className="flex items-center gap-2 text-sm text-muted-foreground">
      <Clock className="w-4 h-4" />
      <span>{readingTime} min read</span>
      <span className="text-xs opacity-70">• {Math.round(progress)}% complete</span>
    </div>
  );
};

export default ReadingProgress;
