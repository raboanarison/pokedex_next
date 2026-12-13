import Link from "next/link";
import { Suspense } from "react";
import SearchBar from "./SearchBar";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/70 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link href="/" className="flex items-center gap-2">
          <span className="relative inline-block h-7 w-7 rounded-full border-2 border-white bg-gradient-to-b from-red-500 from-50% to-white to-50%">
            <span className="absolute left-1/2 top-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-slate-900 bg-white" />
          </span>
          <span className="bg-gradient-to-r from-yellow-300 to-orange-500 bg-clip-text text-xl font-extrabold tracking-tight text-transparent">
            Pokédex
          </span>
        </Link>

        <Suspense fallback={<div className="h-10 w-full max-w-md rounded-full bg-white/5" />}>
          <SearchBar />
        </Suspense>
      </nav>
    </header>
  );
}