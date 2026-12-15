// src/app/api/pokemon/route.ts
import { NextResponse } from 'next/server';
import { pokedexDB, type Pokemon } from '@/lib/pokedex';

function crearSlug(texto: string): string {
  return texto
    .normalize('NFD') // Separa las letras de sus tildes/diéresis
    .replace(/[\u0300-\u036f]/g, '') // Elimina las tildes
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-') // Cambia espacios y caracteres especiales por guiones
    .replace(/^-+|-+$/g, ''); // Limpia guiones sobrantes al inicio o al final
}

export async function GET() {
  return NextResponse.json(pokedexDB);
}

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'JSON inválido' }, { status: 400 });
  }

  const { nombre, tipo, region } = (body ?? {}) as Record<string, unknown>;

  if (
    typeof nombre !== 'string' || !nombre.trim() ||
    typeof tipo !== 'string' || !tipo.trim() ||
    typeof region !== 'string' || !region.trim()
  ) {
    return NextResponse.json(
      { error: 'Nombre, tipo y región deben ser textos no vacíos' },
      { status: 400 }
    );
  }

  const slug = crearSlug(nombre);

  if (!slug) {
    return NextResponse.json(
      { error: 'El nombre debe contener al menos una letra o número' },
      { status: 400 }
    );
  }

  if (pokedexDB.some((p) => p.slug === slug)) {
    return NextResponse.json(
      { error: 'Ese Pokémon ya existe en la Pokédex' },
      { status: 409 }
    );
  }

  const maxNumero = Math.max(0, ...pokedexDB.map((p) => p.numero));

  const nuevo: Pokemon = {
    slug,
    numero: maxNumero + 1,
    nombre: nombre.trim(),
    tipo: tipo.trim(),
    region: region.trim(),
    descripcion: 'Avistamiento registrado en la Pokédex.',
  };

  pokedexDB.push(nuevo);
  return NextResponse.json(nuevo, { status: 201 });
}