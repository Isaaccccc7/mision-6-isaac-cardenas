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
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">
        {pokemon.nombre} <span className="text-gray-500">(#{pokemon.numero})</span>
      </h1>
      <p><strong>Tipo:</strong> {pokemon.tipo}</p>
      <p><strong>Región:</strong> {pokemon.region}</p>
      <p className="text-gray-700">{pokemon.descripcion}</p>

      <div className="pt-2">
        <BotonCapturar nombre={pokemon.nombre} />
      </div>

      <div className="pt-4">
        <Link href="/pokedex" className="text-sm text-red-600 hover:underline">
          ← Volver al listado
        </Link>
      </div>
    </div>
  );
}