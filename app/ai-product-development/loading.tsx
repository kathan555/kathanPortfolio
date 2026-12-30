import { Skeleton } from "@/components/Skeleton";

export default function AIProductDevelopmentLoading() {
  return (
    <div className="min-h-screen pt-28 pb-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Hero */}
        <div className="mb-16 max-w-3xl">
          <Skeleton className="h-8 w-52 rounded-full mb-6" />
          <Skeleton className="h-14 w-full mb-3" />
          <Skeleton className="h-14 w-3/5 mb-5" />
          <Skeleton className="h-5 w-full mb-2" />
          <Skeleton className="h-5 w-full mb-2" />
          <Skeleton className="h-5 w-4/5 mb-8" />
          <div className="flex flex-wrap gap-3">
            <Skeleton className="h-12 w-40 rounded-xl" />
            <Skeleton className="h-12 w-48 rounded-xl" />
          </div>
        </div>

        {/* The shift */}
        <Skeleton className="h-52 w-full max-w-4xl rounded-2xl mb-20" />

        {/* What I ship */}
        <Skeleton className="h-4 w-28 mb-3" />
        <Skeleton className="h-10 w-72 max-w-full mb-8" />
        <div className="grid sm:grid-cols-2 gap-5 mb-20">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="glass-card rounded-2xl p-6 flex flex-col gap-3">
              <Skeleton className="w-10 h-10 rounded-xl" />
              <Skeleton className="h-5 w-56 max-w-full" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-3/4" />
            </div>
          ))}
        </div>

        {/* Why the speed is real */}
        <Skeleton className="h-4 w-32 mb-3" />
        <Skeleton className="h-10 w-96 max-w-full mb-8" />
        <div className="grid sm:grid-cols-3 gap-5 mb-20">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="glass-card rounded-2xl p-6 flex flex-col gap-3">
              <Skeleton className="w-10 h-10 rounded-xl" />
              <Skeleton className="h-5 w-40" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-2/3" />
            </div>
          ))}
        </div>

        {/* FAQ */}
        <Skeleton className="h-4 w-16 mb-3" />
        <Skeleton className="h-10 w-72 max-w-full mb-8" />
        <div className="grid sm:grid-cols-2 gap-4">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="glass-card rounded-2xl p-6">
              <Skeleton className="h-5 w-full max-w-sm mb-2" />
              <Skeleton className="h-4 w-full" />
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
