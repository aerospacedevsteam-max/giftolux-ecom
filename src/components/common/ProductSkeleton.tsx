export function ProductSkeleton() {
  return (
    <div className="animate-pulse space-y-3">
      <div className="aspect-square w-full bg-[#F1ECE4]" />
      <div className="space-y-2 pt-1">
        <div className="h-3 w-1/3 bg-[#F1ECE4]" />
        <div className="h-4 w-3/4 bg-[#F1ECE4]" />
        <div className="h-3.5 w-1/4 bg-[#F1ECE4]" />
      </div>
    </div>
  );
}

export function ProductGridSkeleton({ count = 4 }: { count?: number }) {
  return (
    <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4">
      {Array.from({ length: count }).map((_, idx) => (
        <ProductSkeleton key={idx} />
      ))}
    </div>
  );
}
