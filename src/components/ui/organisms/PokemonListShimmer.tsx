import PokemonListCardShimmer from "../molecules/PokemonListCardShimmer";

export default function PokemonListShimmer() {
  const pokemonList = Array.from({ length: 8 }, (_, index) => index + 1);
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {pokemonList.map((pokemon) => (
        <PokemonListCardShimmer key={pokemon} />
      ))}
    </div>
  );
}
