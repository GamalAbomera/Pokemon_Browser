import type { PokemonList } from "../../../types/pokemonTypes";
import PokemonListCard from "../molecules/PokemonListCard";
interface PokemonListProps {
  results?: PokemonList["results"];
}
export default function PokemonList({ results }: PokemonListProps) {
  const listTemplate = results?.map((el) => (
    <PokemonListCard key={el.name} item={el} />
  ));
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {listTemplate}
    </div>
  );
}
