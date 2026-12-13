// src/app/api/pokemon/[slug]/route.ts
import { NextResponse } from 'next/server';
import { pokedexDB } from '@/lib/pokedex';

export async function GET(
  request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  const pokemon = pokedexDB.find((p) => p.slug === slug);

  if (!pokemon) {
    return NextResponse.json({ error: 'Pokémon no encontrado' }, { status: 404 });
  }

  return NextResponse.json(pokemon);
}