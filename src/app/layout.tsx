
import type { Metadata } from 'next';
import Link from 'next/link';
import './globals.css';

export const metadata: Metadata = {
  title: 'Pokédex Next.js · Misión M6',
  description: 'Aplicación full-stack con Next.js 16 App Router, Server Components y Route Handlers',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className="bg-gray-50 text-gray-900">
        <nav className="flex gap-4 bg-red-600 p-4 text-white font-semibold">
          <Link href="/" className="hover:underline">Inicio</Link>
          <Link href="/pokedex" className="hover:underline">Pokédex</Link>
        </nav>
        <main className="mx-auto max-w-3xl p-8">{children}</main>
      </body>
    </html>
  );
}