export default function DetailsShimmer() {
  return (
    <div className="container mx-auto py-4 px-3 min-h-screen flex flex-col gap-3">
      <div className="flex flex-col gap-4">
        {/* Header shimmer */}
        <div className="bg-linear-to-r from-purple-500 to-pink-500 p-4 rounded text-white text-center">
          <div className="h-6 w-32 bg-white/20 rounded mx-auto mb-2 animate-pulse"></div>
          <div className="h-4 w-16 bg-white/20 rounded mx-auto animate-pulse"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
          {/* Image shimmer */}
          <div>
            <div className="bg-gray-200 rounded-full w-64 h-64 mx-auto flex items-center justify-center animate-pulse"></div>
          </div>

          {/* Stats shimmer */}
          <div className="flex flex-col gap-3">
            <div className="grid grid-cols-2 gap-2 items-start">
              <div className="bg-gray-50 p-4 rounded text-center">
                <div className="h-3 w-12 bg-gray-200 rounded mx-auto mb-2 animate-pulse"></div>
                <div className="h-6 w-16 bg-gray-200 rounded mx-auto animate-pulse"></div>
              </div>
              <div className="bg-gray-50 p-4 rounded text-center">
                <div className="h-3 w-12 bg-gray-200 rounded mx-auto mb-2 animate-pulse"></div>
                <div className="h-6 w-16 bg-gray-200 rounded mx-auto animate-pulse"></div>
              </div>
            </div>

            {/* Types shimmer */}
            <div className="flex flex-col gap-3">
              <div className="h-6 w-16 bg-gray-200 rounded animate-pulse"></div>
              <div className="flex gap-2">
                <div className="h-8 w-20 bg-gray-200 rounded border border-gray-200 animate-pulse"></div>
                <div className="h-8 w-20 bg-gray-200 rounded border border-gray-200 animate-pulse"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
