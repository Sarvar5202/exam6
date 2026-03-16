export function CardSkeleton() {
  return (
    <div className="bg-white rounded-xl overflow-hidden animate-pulse">
      <div className="bg-gray-100 h-52 w-full" />
      <div className="p-3 space-y-2">
        <div className="h-4 bg-gray-200 rounded w-3/4" />
        <div className="h-4 bg-gray-200 rounded w-1/3" />
      </div>
    </div>
  )
}

export function DetailSkeleton() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-8 animate-pulse">
      <div className="flex flex-col md:flex-row gap-10">
        <div className="w-full md:w-1/2 space-y-4">
          <div className="bg-gray-100 rounded-2xl h-96 w-full" />
          <div className="flex gap-3">
            {[0,1,2,3].map(i => <div key={i} className="bg-gray-100 rounded-lg h-16 w-16" />)}
          </div>
        </div>
        <div className="w-full md:w-1/2 space-y-4 pt-4">
          <div className="h-8 bg-gray-200 rounded w-2/3" />
          <div className="h-7 bg-gray-200 rounded w-1/4" />
          <div className="h-4 bg-gray-100 rounded w-full" />
          <div className="h-4 bg-gray-100 rounded w-full" />
          <div className="h-4 bg-gray-100 rounded w-3/4" />
          <div className="h-12 bg-gray-200 rounded-full w-full mt-6" />
        </div>
      </div>
    </div>
  )
}
