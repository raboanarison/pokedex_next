export type PokemonListItem = {
  id: number;
  name: string;
  image: string;
};

type ApiResponse = {
  results: { name: string; url: string }[];
};

export async function getAllPokemon(): Promise<PokemonListItem[]> {
  const res = await fetch("https://pokeapi.co/api/v2/pokemon?limit=1025&offset=0", {
    next: { revalidate: 60 * 60 * 24 },
  });

  if (!res.ok) throw new Error("Impossible de charger les Pokémon");

  const data: ApiResponse = await res.json();

  return data.results.map((p) => {
    const id = Number(p.url.split("/").filter(Boolean).pop());
    return {
      id,
      name: p.name,
      image: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`,
    };
  });
}