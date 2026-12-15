// src/app/pokedex/[slug]/page.tsx
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import BotonCapturar from '@/componentes/BotonCapturar';
import { pokedexDB } from '@/lib/pokedex';

export const dynamic = 'force-dynamic';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const pokemon = pokedexDB.find((p) => p.slug === slug);

  if (!pokemon) {
    return { title: 'Pokémon no encontrado · Pokédex' };
  }

  return {
    title: `${pokemon.nombre} (#${pokemon.numero}) · Pokédex`,
    description: pokemon.descripcion,
  };
}

export default async function PokemonDetalle({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  if (!/^[a-z0-9-]+$/.test(slug)) {
    throw new Error('Identificador de Pokémon no válido');
  }

  const pokemon = pokedexDB.find((p) => p.slug === slug);

  if (!pokemon) {
    notFound();
  }

  return (
    <div className="space-y-5">
      <div className="flex items-baseline justify-between border-b pb-3">
        <h1 className="text-3xl font-bold">{pokemon.nombre}</h1>
        <span className="text-lg font-semibold text-gray-400">#{pokemon.numero}</span>
      </div>

      <div className="flex gap-2 text-sm">
        <span className="rounded-full bg-red-100 px-3 py-1 font-medium text-red-700">
          Tipo: {pokemon.tipo}
        </span>
        <span className="rounded-full bg-gray-100 px-3 py-1 font-medium text-gray-700">
          Región: {pokemon.region}
        </span>
      </div>

      <p className="leading-relaxed text-gray-700">{pokemon.descripcion}</p>

      <div className="pt-2">
        <BotonCapturar nombre={pokemon.nombre} />
      </div>

      <div className="border-t pt-4">
        <Link href="/pokedex" className="text-sm font-medium text-red-600 hover:underline">
          ← Volver al listado
        </Link>
      </div>
    </div>
  );
}