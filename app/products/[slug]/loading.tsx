export default function ProductDetailLoading() {
  return (
    <div className="bg-ivory min-h-screen animate-pulse">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10">
        <div className="h-9 w-24 bg-sand border border-warm-border mb-6" />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
          <div className="aspect-[3/4] w-full bg-sand border border-warm-border" />

          <div className="space-y-5 bg-alabaster border border-warm-border p-4 sm:p-8">
            <div className="space-y-3 border-b border-warm-border pb-4">
              <div className="h-3 w-28 bg-sand" />
              <div className="h-8 w-3/4 bg-sand" />
              <div className="h-6 w-1/3 bg-sand" />
              <div className="h-6 w-24 bg-sand pt-2" />
            </div>

            <div className="h-14 w-full bg-ivory border border-warm-border" />

            <div className="space-y-2">
              <div className="h-3 w-20 bg-sand" />
              <div className="flex gap-2">
                <div className="h-9 w-16 bg-sand border border-warm-border" />
                <div className="h-9 w-16 bg-sand border border-warm-border" />
                <div className="h-9 w-28 bg-sand border border-warm-border" />
              </div>
            </div>

            <div className="space-y-2.5 pt-1">
              <div className="h-12 w-full bg-sand" />
              <div className="h-11 w-full bg-sand" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
