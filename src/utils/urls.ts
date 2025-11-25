export function pokemonIdFromUrl(url: string): number {
  const path = url.split("/");
  const pokemonId = +path[path.length - 2];
  return pokemonId;
}

export function pokemonImage(id: number): string {
  return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`;
}

export function extractQueryParams(url: string): string | null {
  const urlObj = new URL(url);
  return urlObj.searchParams.get("offset");
}
