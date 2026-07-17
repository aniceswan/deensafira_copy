import { Skeleton } from "@/components/ui/skeleton";

export default function QuranLoading() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8">
        <Skeleton className="h-9 w-32" />
        <Skeleton className="mt-2 h-5 w-80" />
      </div>

      {/* Juz nav skeleton */}
      <div className="mb-8">
        <Skeleton className="h-4 w-24 mb-3" />
        <div className="flex flex-wrap gap-2">
          {Array.from({ length: 30 }, (_, i) => (
            <Skeleton key={i} className="h-9 w-9 rounded-lg" />
          ))}
        </div>
      </div>

      {/* Surah cards skeleton */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 12 }, (_, i) => (
          <Skeleton key={i} className="h-24 rounded-xl" />
        ))}
      </div>
    </div>
  );
}
