import PokemonListCard from "../molecules/PokemonListCard";

export default function PokemonList() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      <PokemonListCard />
      <PokemonListCard />
      <PokemonListCard />
      <PokemonListCard />
      <PokemonListCard />
      <PokemonListCard />
      <PokemonListCard />
      <PokemonListCard />
    </div>
  );
}
