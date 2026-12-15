// src/app/layout.tsx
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
      <body className="min-h-screen bg-gray-100 text-gray-900">
        <nav className="bg-red-600 px-6 py-4 text-white shadow">
          <div className="mx-auto flex max-w-3xl items-center justify-between">
            <Link href="/" className="text-lg font-bold">
              Pokédex Lab
            </Link>
            <div className="flex gap-4 text-sm font-medium">
              <Link href="/" className="hover:underline">Inicio</Link>
              <Link href="/pokedex" className="hover:underline">Pokédex</Link>
            </div>
          </div>
        </nav>
        <main className="mx-auto max-w-3xl p-6">{children}</main>
      </body>
    </html>
  );
}