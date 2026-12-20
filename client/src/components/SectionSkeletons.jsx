function SkeletonBlock({ className = '' }) {
  return <div className={`animate-pulse rounded-xl bg-zinc-800/70 ${className}`} />;
}

export function ConfiguratorSkeleton() {
  return (
    <section aria-busy="true" aria-label="Loading service query form" className="border-b border-zinc-800/80 py-16 sm:py-20">
      <div className="mx-auto max-w-[90rem] px-3 sm:px-5 lg:px-6">
        <div className="mb-10 space-y-3">
          <SkeletonBlock className="h-3 w-36" />
          <SkeletonBlock className="h-9 w-80 max-w-full" />
        </div>
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            <div className="grid gap-3 sm:grid-cols-3">
              <SkeletonBlock className="h-20" />
              <SkeletonBlock className="h-20" />
              <SkeletonBlock className="h-20" />
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <SkeletonBlock className="h-24" />
              <SkeletonBlock className="h-24" />
              <SkeletonBlock className="h-24" />
              <SkeletonBlock className="h-24" />
            </div>
          </div>
          <div className="lg:col-span-5">
            <SkeletonBlock className="h-96 rounded-2xl" />
          </div>
        </div>
      </div>
    </section>
  );
}

export function CardsGridSkeleton({ count = 3, label = 'Loading section' }) {
  return (
    <section aria-busy="true" aria-label={label} className="border-b border-zinc-800/80 py-14 sm:py-20">
      <div className="mx-auto max-w-[90rem] px-3 sm:px-5 lg:px-6">
        <div className="mb-8 space-y-3">
          <SkeletonBlock className="h-3 w-32" />
          <SkeletonBlock className="h-8 w-72 max-w-full" />
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: count }).map((_, idx) => (
            <div key={idx} className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-5 space-y-3">
              <SkeletonBlock className="aspect-video w-full" />
              <SkeletonBlock className="h-4 w-28" />
              <SkeletonBlock className="h-5 w-3/4" />
              <SkeletonBlock className="h-3 w-full" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ContactSkeleton() {
  return (
    <section aria-busy="true" aria-label="Loading location and contact" className="py-14 pb-24 sm:py-20 lg:pb-20">
      <div className="mx-auto max-w-[90rem] px-3 sm:px-5 lg:px-6">
        <div className="mb-10 space-y-3">
          <SkeletonBlock className="h-3 w-40" />
          <SkeletonBlock className="h-8 w-80 max-w-full" />
        </div>
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-6">
            <SkeletonBlock className="h-56 rounded-2xl" />
            <SkeletonBlock className="h-60 rounded-2xl" />
          </div>
          <div className="lg:col-span-6">
            <SkeletonBlock className="h-[28rem] rounded-2xl" />
          </div>
        </div>
      </div>
    </section>
  );
}
