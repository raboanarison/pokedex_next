"use client";

import { useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

export default function SearchBar() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [value, setValue] = useState(searchParams.get("q") ?? "");
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const v = e.target.value;
    setValue(v);

    clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      const q = v.trim();
      router.replace(q ? `/?q=${encodeURIComponent(q)}` : "/", { scroll: false });
    }, 300);
  }

  return (
    <div className="relative w-full max-w-md">
      <svg
        className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        viewBox="0 0 24 24"
      >
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-3.5-3.5" strokeLinecap="round" />
      </svg>
      <input
        type="search"
        value={value}
        onChange={handleChange}
        placeholder="Rechercher un Pokémon (nom ou numéro)…"
        className="w-full rounded-full border border-white/10 bg-white/5 py-2.5 pl-12 pr-4 text-sm text-white placeholder:text-slate-400 outline-none backdrop-blur transition focus:border-yellow-400/60 focus:bg-white/10 focus:ring-4 focus:ring-yellow-400/10"
      />
    </div>
  );
}