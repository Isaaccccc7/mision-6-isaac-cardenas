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
      <body>
        <nav>
          <Link href="/">Inicio</Link> | <Link href="/pokedex">Pokédex</Link>
        </nav>
        <hr />
        {children}
      </body>
    </html>
  );
}