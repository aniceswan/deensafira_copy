import { Skeleton } from "@/components/ui/skeleton";

export default function ChapterHadithsLoading() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      <Skeleton className="h-5 w-24 mb-6" />
      <div className="mb-8">
        <Skeleton className="h-9 w-60" />
        <Skeleton className="h-5 w-40 mt-2" />
      </div>

      <div className="space-y-4">
        {Array.from({ length: 4 }, (_, i) => (
          <div key={i} className="border rounded-xl p-6">
            <Skeleton className="h-8 w-full mb-4" />
            <Skeleton className="h-5 w-full" />
            <Skeleton className="h-5 w-2/3 mt-1" />
            <Skeleton className="h-6 w-16 mt-3 rounded-full" />
          </div>
        ))}
      </div>
    </div>
  );
}
