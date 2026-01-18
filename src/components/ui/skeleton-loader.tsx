import { Skeleton } from './skeleton';

export const ProjectCardSkeleton = () => (
  <div className="glass-premium rounded-3xl overflow-hidden h-full flex flex-col">
    <Skeleton className="h-56 w-full rounded-none" />
    <div className="p-6 flex flex-col flex-grow space-y-4">
      <Skeleton className="h-6 w-3/4" />
      <Skeleton className="h-4 w-1/2" />
      <Skeleton className="h-16 w-full" />
      <div className="flex flex-wrap gap-2">
        <Skeleton className="h-6 w-20" />
        <Skeleton className="h-6 w-24" />
        <Skeleton className="h-6 w-16" />
      </div>
      <div className="flex gap-3 mt-auto pt-4">
        <Skeleton className="h-10 flex-1" />
        <Skeleton className="h-10 w-24" />
      </div>
    </div>
  </div>
);

export const TestimonialCardSkeleton = () => (
  <div className="glass-premium rounded-2xl p-6 md:p-8 h-full flex flex-col">
    <div className="flex gap-1 mb-4">
      {Array.from({ length: 5 }).map((_, i) => (
        <Skeleton key={i} className="w-4 h-4 rounded-full" />
      ))}
    </div>
    <Skeleton className="h-20 w-full mb-6" />
    <div className="flex items-center gap-4">
      <Skeleton className="w-14 h-14 rounded-full" />
      <div className="flex-grow space-y-2">
        <Skeleton className="h-4 w-32" />
        <Skeleton className="h-3 w-24" />
        <Skeleton className="h-3 w-28" />
      </div>
    </div>
  </div>
);

export const AchievementCardSkeleton = () => (
  <div className="glass-premium rounded-2xl p-6 h-full flex flex-col items-center text-center">
    <Skeleton className="w-16 h-16 rounded-2xl mb-4" />
    <Skeleton className="h-6 w-20 rounded-full mb-3" />
    <Skeleton className="h-5 w-3/4 mb-1" />
    <Skeleton className="h-4 w-1/2 mb-2" />
    <Skeleton className="h-12 w-full" />
  </div>
);

export const SectionSkeleton = () => (
  <div className="section-padding">
    <div className="container mx-auto px-4">
      <div className="text-center mb-16">
        <Skeleton className="h-12 w-64 mx-auto mb-4" />
        <Skeleton className="h-6 w-96 mx-auto" />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
        {Array.from({ length: 3 }).map((_, i) => (
          <ProjectCardSkeleton key={i} />
        ))}
      </div>
    </div>
  </div>
);
