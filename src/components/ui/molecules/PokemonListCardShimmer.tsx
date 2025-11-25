export default function PokemonListCardShimmer() {
  return (
    <div className="flex flex-col items-center gap-2 bg-white p-4 rounded">
      <div className="bg-gray-200 p-2 h-36 rounded w-full flex justify-center animate-pulse"></div>
      <div className="w-full flex flex-col  gap-2">
        <div className="h-4 w-3/4 bg-gray-200 rounded animate-pulse" />
        <div className="h-3 w-1/2 bg-gray-200 rounded animate-pulse" />
      </div>
    </div>
  );
}
