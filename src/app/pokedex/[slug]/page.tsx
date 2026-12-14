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

  if (slug === 'error') {
    throw new Error('Error simulado en la ficha del Pokémon');
  }

  const pokemon = pokedexDB.find((p) => p.slug === slug);

  if (!pokemon) {
    notFound();
  }

  return (
    <div>
      <h1>{pokemon.nombre} (#{pokemon.numero})</h1>
      <p>Tipo: {pokemon.tipo}</p>
      <p>Región: {pokemon.region}</p>
      <p>{pokemon.descripcion}</p>
      <BotonCapturar nombre={pokemon.nombre} />
      <br /><br />
      <Link href="/pokedex">Volver</Link>
    </div>
  );
}