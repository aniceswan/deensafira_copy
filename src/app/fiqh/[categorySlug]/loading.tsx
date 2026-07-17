import { Skeleton } from "@/components/ui/skeleton";

export default function CategoryLoading() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      <Skeleton className="h-5 w-24 mb-6" />
      <div className="mb-8">
        <Skeleton className="h-9 w-36" />
        <Skeleton className="h-5 w-60 mt-2" />
      </div>

      <div className="space-y-8">
        {Array.from({ length: 2 }, (_, i) => (
          <div key={i}>
            <Skeleton className="h-7 w-40 mb-4" />
            <div className="grid gap-3">
              <Skeleton className="h-20 rounded-xl" />
              <Skeleton className="h-20 rounded-xl" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
