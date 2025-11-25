import Navbar from "../components/layout/Navbar";
import PokemonList from "../components/ui/organisms/PokemonList";
import PokemonListShimmer from "../components/ui/organisms/PokemonListShimmer";
import type { PokemonList as PokemonListType } from "../types/pokemonTypes";

interface ListPageTemplateProps {
  isLoading: boolean;
  results?: PokemonListType["results"];
}
export default function ListPageTemplate({
  isLoading,
  results,
}: ListPageTemplateProps) {
  return (
    <div>
      <Navbar />
      <div className="container mx-auto">
        {isLoading ? <PokemonListShimmer /> : <PokemonList results={results} />}
      </div>
    </div>
  );
}
