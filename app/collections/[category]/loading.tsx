export default function CollectionLoading() {
  return (
    <div className="bg-ivory min-h-screen animate-pulse">
      <div className="h-64 sm:h-72 bg-espresso/90 border-b border-warm-border" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="bg-alabaster border border-warm-border">
              <div className="aspect-[3/4] bg-sand" />
              <div className="p-3 sm:p-4 space-y-2">
                <div className="h-4 w-3/4 bg-sand mx-auto" />
                <div className="h-3 w-1/2 bg-sand mx-auto" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
