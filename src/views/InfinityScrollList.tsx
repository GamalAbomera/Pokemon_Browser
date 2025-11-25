import { useEffect, useCallback } from "react";
import { useInfinityPokemonListQuery } from "../api/pokemonQueries";
import ListPageTemplate from "../templates/ListPageTemplate";

export default function InfinityScrollList() {
  const { data, fetchNextPage, error, isError, isFetching, hasNextPage } =
    useInfinityPokemonListQuery({
      limit: 12,
      offset: 0,
    });
  const results = data?.pages.flatMap((page) => {
    return page.results;
  });

  const handleScroll = useCallback(() => {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const windowHeight = window.innerHeight;
    const documentHeight = document.documentElement.scrollHeight;

    // Trigger when user is within 200px of the bottom
    if (scrollTop + windowHeight >= documentHeight - 100) {
      if (hasNextPage && !isFetching) {
        fetchNextPage();
      }
    }
  }, [hasNextPage, isFetching, fetchNextPage]);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [handleScroll]);

  return (
    <div className="min-h-screen bg-green-100">
      <ListPageTemplate
        results={results}
        isFetching={isFetching}
        page="infinity"
      />
      {!hasNextPage && !isFetching ? (
        <div className="p-4 text-gray-600">No more data</div>
      ) : null}
      {isError && (
        <div className="p-4 text-red-600">
          Error: {error instanceof Error ? error.message : "Failed to load"}
        </div>
      )}
    </div>
  );
}
