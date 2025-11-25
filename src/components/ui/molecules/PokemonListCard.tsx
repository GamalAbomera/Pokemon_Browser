import { Link } from "react-router";
import type { Pokemon } from "../../../types/pokemonTypes";
import { pokemonIdFromUrl, pokemonImage } from "../../../utils/urls";
import { formatId } from "../../../utils/numbers";

export default function PokemonListCard({ item }: { item: Pokemon }) {
  const pokemonId = pokemonIdFromUrl(item.url);
  const formatedPokemonId = formatId(pokemonId);
  const image = pokemonImage(pokemonId);

  return (
    <Link to={`/details/${pokemonId}`}>
      <div className="flex flex-col items-center gap-2 bg-white p-4 rounded">
        <div className="bg-gray-50 p-2 rounded w-full flex justify-center">
          <img src={image} alt="" className="rounded h-32 " />
        </div>
        <div className="text-center">
          <h3 className="font-bold">{item.name}</h3>
          <p className="text-sm text-gray-500">#{formatedPokemonId}</p>
        </div>
      </div>
    </Link>
  );
}
