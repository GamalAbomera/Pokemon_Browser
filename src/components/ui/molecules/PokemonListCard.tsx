import { Link } from "react-router";

export default function PokemonListCard() {
  return (
    <Link to={"/details/1"}>
      <div className="flex flex-col items-center gap-2 bg-white p-4 rounded">
        <div className="bg-gray-50 p-2 rounded w-full flex justify-center">
          <img
            src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/31.png"
            alt=""
            className="rounded h-32 "
          />
        </div>
        <div className="text-center">
          <h3 className="font-bold">Name jerr</h3>
          <p className="text-sm text-gray-500">condition</p>
        </div>
      </div>
    </Link>
  );
}
