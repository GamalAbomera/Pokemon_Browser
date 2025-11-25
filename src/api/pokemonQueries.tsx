import { useInfiniteQuery, useQuery } from "@tanstack/react-query";
import pokemonApi from "./pokemonApi";
import type { PokemonDetails, PokemonList } from "../types/pokemonTypes";
import { extractQueryParams } from "../utils/urls";

export function usePokemonListQuery(params?: Record<string, string | number>) {
  return useQuery({
    queryKey: ["pokemon", params?.offset, params?.limit],
    queryFn: () => pokemonApi.get<PokemonList>(params),
  });
}

export function useInfinityPokemonListQuery(
  params?: Record<string, string | number>
) {
  return useInfiniteQuery({
    queryKey: ["pokemon", "infinite", params],
    queryFn: ({ pageParam }) => {
      return pokemonApi.get<PokemonList>({ ...params, offset: pageParam });
    },
    initialPageParam: null,
    getNextPageParam: (lastPage: PokemonList) => {
      return extractQueryParams(lastPage.next || "");
    },
  });
}

export function usePokemonDetailsQuery(id: number) {
  return useQuery({
    queryKey: ["pokemon", "details", id],
    queryFn: () => pokemonApi.get<PokemonDetails>({}, `/${id}`),
  });
}
