import { Skeleton } from "@/components/ui/skeleton";

export default function SurahLoading() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      <Skeleton className="h-5 w-24 mb-6" />
      <div className="text-center mb-8">
        <Skeleton className="h-10 w-48 mx-auto" />
        <Skeleton className="h-6 w-32 mx-auto mt-2" />
        <Skeleton className="h-4 w-40 mx-auto mt-2" />
      </div>

      {/* Ayah skeletons */}
      <div className="space-y-6">
        {Array.from({ length: 5 }, (_, i) => (
          <div key={i} className="border rounded-xl p-6">
            <Skeleton className="h-8 w-full mb-4" />
            <Skeleton className="h-5 w-full" />
            <Skeleton className="h-5 w-3/4 mt-1" />
          </div>
        ))}
      </div>
    </div>
  );
}
