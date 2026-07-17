import { Skeleton } from "@/components/ui/skeleton";

export default function ArticleLoading() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 lg:px-8">
      <Skeleton className="h-5 w-24 mb-6" />
      <Skeleton className="h-10 w-3/4 mb-4" />
      <Skeleton className="h-6 w-32 mb-8 rounded-full" />

      <div className="space-y-4">
        <Skeleton className="h-5 w-full" />
        <Skeleton className="h-5 w-full" />
        <Skeleton className="h-5 w-4/5" />
        <Skeleton className="h-5 w-full" />
        <Skeleton className="h-5 w-2/3" />
      </div>

      <div className="mt-10">
        <Skeleton className="h-7 w-32 mb-4" />
        <Skeleton className="h-24 rounded-xl" />
        <Skeleton className="h-24 rounded-xl mt-3" />
      </div>
    </div>
  );
}
