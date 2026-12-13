import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";

export const metadata: Metadata = {
  title: "Pokédex",
  description: "Tous les Pokémon dans un Pokédex moderne construit avec Next.js",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body className="min-h-screen bg-slate-950 text-white antialiased">
        <div className="pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,rgba(250,204,21,0.12),transparent_50%),radial-gradient(ellipse_at_bottom_right,rgba(239,68,68,0.12),transparent_50%)]" />
        <Navbar />
        {children}
      </body>
    </html>
  );
}