import { useInfiniteQuery, useQuery } from "@tanstack/react-query";
import pokemonApi from "./pokemonApi";
import type { PokemonList } from "../types/pokemonTypes";

export function usePokemonListQuery(params?: Record<string, string | number>) {
  return useQuery({
    queryKey: ["pokemon"],
    queryFn: () => pokemonApi.get<PokemonList>(params),
  });
}

export function useInfinityPokemonListQuery(
  params?: Record<string, string | number>
) {
  return useInfiniteQuery({
    queryKey: ["pokemon"],
    queryFn: ({ pageParam }) => {
      console.log(pageParam);
      return pokemonApi.get<PokemonList>(params);
    },
    initialPageParam: 0,
    getNextPageParam: (lastPage: PokemonList) => {
      console.log(lastPage);
      return lastPage.next;
    },
  });
}
