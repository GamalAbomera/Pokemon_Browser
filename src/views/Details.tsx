import Button from "../components/ui/atoms/Button";
import arrowIcon from "../assets/icons/arrowIcon.svg";
import { Link, useParams } from "react-router";
import { formatId } from "../utils/numbers";
import { usePokemonDetailsQuery } from "../api/pokemonQueries";
import DetailsShimmer from "../components/ui/organisms/DetailsShimmer";
import ErrorFallback from "../components/error/ErrorFallback";
export default function Details() {
  const { id } = useParams();
  const formattedId = formatId(id ? +id : 0);
  const { data, isFetching, isError, error } = usePokemonDetailsQuery(
    id ? +id : 0
  );
  if (isError) return <ErrorFallback error={error} />;
  return (
    <div className="bg-linear-to-tl from-purple-50 to-pink-50">
      <div className="container mx-auto max-w-7/10 py-4 px-3 min-h-screen flex flex-col gap-3">
        <Link to="/">
          <Button className="flex items-center gap-2 self-start">
            <img src={arrowIcon} alt="arrowIcon" className="w-4" />
            Back to list
          </Button>
        </Link>
        {isFetching ? (
          <DetailsShimmer />
        ) : (
          <div className="flex flex-col">
            <div className="bg-linear-to-r from-purple-500 to-pink-500 p-4 rounded text-white text-center">
              <h1 className="text-xl">⚡{data?.name}</h1>
              <p>#{formattedId}</p>
            </div>
            <div className="p-4 bg-white grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
              <div>
                <div className="bg-gray-100 rounded-full w-64 h-64 mx-auto flex items-center justify-center">
                  <img
                    src={data?.sprites.front_default}
                    alt=""
                    className="w-full h-full"
                  />
                </div>
              </div>
              <div className="flex flex-col gap-3">
                <div className="grid grid-cols-2 gap-2 items-start">
                  <div className="bg-gray-50 p-4 rounded text-center">
                    <p className="text-sm text-gray-500">Height</p>
                    <p className="font-bold text-xl">{data?.height}m</p>
                  </div>
                  <div className="bg-gray-50 p-4 rounded text-center">
                    <p className="text-sm text-gray-500">Weight</p>
                    <p className="font-bold text-xl">{data?.weight}kg</p>
                  </div>
                </div>
                <div className="flex flex-col gap-3">
                  <h3 className="font-bold text-xl">Types</h3>
                  <div className="flex gap-2">
                    {data?.types.map((type) => (
                      <p className="bg-gray-50 p-1 px-3 rounded border border-gray-200">
                        {type.type.name}
                      </p>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
