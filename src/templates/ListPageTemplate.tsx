import Navbar from "../components/layout/Navbar";
import Spinner from "../components/ui/atoms/Spinner";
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
      <div className="container mx-auto flex flex-col gap-4 p-4">
        {page === "infinity" || !isFetching ? (
          <PokemonList results={results} />
        ) : null}
        {isFetching ? <PokemonListShimmer /> : null}
        {isFetching && (
          <div className="p-4 text-gray-600 text-center flex items-center justify-center gap-2">
            <Spinner />
            <span className="align-top">Loading more Pokemon...</span>
          </div>
        )}
      </div>
    </div>
  );
}
