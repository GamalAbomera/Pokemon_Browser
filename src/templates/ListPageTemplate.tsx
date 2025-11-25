import Navbar from "../components/layout/Navbar";
import PokemonList from "../components/ui/organisms/PokemonList";
import PokemonListShimmer from "../components/ui/organisms/PokemonListShimmer";

export default function ListPageTemplate() {
  return (
    <div>
      <Navbar />
      <div className="container mx-auto">
        <PokemonListShimmer />
        <PokemonList />
      </div>
    </div>
  );
}
