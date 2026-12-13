import Image from "next/image";
import type { PokemonListItem } from "@/lib/pokemon";

export default function PokemonCard({ pokemon }: { pokemon: PokemonListItem }) {
  const hue = (pokemon.id * 47) % 360;
  const number = String(pokemon.id).padStart(4, "0");

  return (
    <article className="group relative overflow-hidden rounded-3xl border border-white/10 bg-slate-900/60 p-4 transition duration-300 hover:-translate-y-2 hover:border-white/30">
      <div
        className="absolute inset-0 opacity-60 transition duration-500 group-hover:opacity-100"
        style={{
          background: `radial-gradient(circle at 50% 35%, hsl(${hue} 85% 55% / 0.45), transparent 70%)`,
        }}
      />

      <span className="absolute right-3 top-1 select-none text-6xl font-black text-white/5 transition group-hover:text-white/10">
        {number}
      </span>

      <div className="relative mx-auto aspect-square w-full max-w-[180px]">
        <Image
          src={pokemon.image}
          alt={pokemon.name}
          fill
          sizes="(max-width: 640px) 45vw, (max-width: 1024px) 22vw, 180px"
          className="object-contain drop-shadow-[0_12px_20px_rgba(0,0,0,0.5)] transition duration-500 group-hover:scale-110 group-hover:rotate-2"
        />
      </div>

      <div className="relative mt-3 text-center">
        <p className="text-xs font-semibold tracking-widest text-slate-400">#{number}</p>
        <h2 className="mt-0.5 text-lg font-bold capitalize text-white">
          {pokemon.name.replace(/-/g, " ")}
        </h2>
        <span
          className="mx-auto mt-2 block h-1 w-10 rounded-full transition-all duration-300 group-hover:w-20"
          style={{ background: `hsl(${hue} 90% 60%)` }}
        />
      </div>
    </article>
  );
}