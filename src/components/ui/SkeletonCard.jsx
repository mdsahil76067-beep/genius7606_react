/** Skeleton placeholder shown while YouTube videos are loading. */
export function SkeletonCard() {
  return (
    <div className="card pointer-events-none" aria-hidden="true">
      {/* Thumbnail */}
      <div className="skeleton aspect-video w-full" />
      {/* Body */}
      <div className="p-5 flex flex-col gap-3">
        <div className="skeleton h-3 w-4/5 rounded" />
        <div className="skeleton h-3 w-3/5 rounded" />
        <div className="skeleton h-3 w-2/5 rounded mt-1" />
      </div>
    </div>
  );
}
