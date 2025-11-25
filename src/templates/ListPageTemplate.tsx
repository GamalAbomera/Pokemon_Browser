import Navbar from "../components/layout/Navbar";
import PokemonList from "../components/ui/organisms/PokemonList";
import PokemonListShimmer from "../components/ui/organisms/PokemonListShimmer";
import type { PokemonList as PokemonListType } from "../types/pokemonTypes";

interface ListPageTemplateProps {
  isFetching: boolean;
  results?: PokemonListType["results"];
  page: string;
}
export default function ListPageTemplate({
  isFetching,
  results,
  page,
}: ListPageTemplateProps) {
  return (
    <div>
      <Navbar />
      <div className="container mx-auto flex flex-col gap-4">
        {page === "infinity" || !isFetching ? (
          <PokemonList results={results} />
        ) : null}
        {isFetching ? <PokemonListShimmer /> : null}
        {isFetching && (
          <div className="p-4 text-gray-600"> Loading more Pokemon...</div>
        )}
      </div>
    </div>
  );
}
