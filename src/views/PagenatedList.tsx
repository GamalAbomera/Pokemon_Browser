import ListPageTemplate from "../templates/ListPageTemplate";
import Pagination from "../components/ui/organisms/Pagination";
import { useState } from "react";
import { usePokemonListQuery } from "../api/pokemonQueries";
import { useSearchParams } from "react-router";
import ErrorFallback from "../components/error/ErrorFallback";

export default function PagenatedList() {
  const [searchParams, setSearchParams] = useSearchParams();

  const page = Number(searchParams.get("page")) || 1;

  const [limit] = useState(10);
  const offset = (page - 1) * limit;
  const { isFetching, isError, data, error, refetch } = usePokemonListQuery({
    offset,
    limit,
  });

  const handlePageChange = (value: number) => {
    searchParams.set("page", value.toString());
    setSearchParams(searchParams);
    refetch();
  };

  if (isError) return <ErrorFallback error={error} />;
  return (
    <div className="min-h-screen bg-blue-100 flex flex-col gap-5">
      <ListPageTemplate
        isFetching={isFetching}
        results={data?.results}
        page="pagenated"
      />
      {data?.results.length ? (
        <Pagination
          count={data?.count || 0}
          currentPage={page}
          limit={limit}
          offset={offset}
          onChange={handlePageChange}
        />
      ) : null}
    </div>
  );
}
