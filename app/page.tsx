import PokemonCard from "@/components/PokemonCard";
import { getAllPokemon } from "@/lib/pokemon";

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;
  const all = await getAllPokemon();

  const query = (q ?? "").toLowerCase().trim();
  const pokemons = query
    ? all.filter((p) => p.name.includes(query) || String(p.id) === query)
    : all;

  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
          {query ? `Résultats pour « ${query} »` : "Tous les Pokémon"}
        </h1>
        <p className="mt-1 text-slate-400">
          {pokemons.length} Pokémon {query ? "trouvé(s)" : "au total"}
        </p>
      </div>

      {pokemons.length === 0 ? (
        <p className="py-20 text-center text-slate-400">
          Aucun Pokémon ne correspond à votre recherche 😢
        </p>
      ) : (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:gap-6">
          {pokemons.map((p) => (
            <PokemonCard key={p.id} pokemon={p} />
          ))}
        </div>
      )}
    </main>
  );
}