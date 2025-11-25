import ListPageTemplate from "../templates/ListPageTemplate";
import Pagination from "../components/ui/organisms/Pagination";
import { useState } from "react";
import { usePokemonListQuery } from "../api/pokemonQueries";

export default function PagenatedList() {
  const [page, setPage] = useState(1);
  const [limit] = useState(10);
  const offset = (page - 1) * limit;
  const { isFetching, isError, data, error, refetch } = usePokemonListQuery({
    offset,
    limit,
  });
  const handlePageChange = (page: number) => {
    setPage(page);
    refetch();
  };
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
