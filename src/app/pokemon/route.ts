import { NextResponse } from 'next/server';
import { pokedexDB, type Pokemon } from '@/lib/pokedex';

export async function GET() {
  return NextResponse.json(pokedexDB);
}

export async function POST(request: Request) {
  const body = await request.json();

  if (!body.nombre || !body.tipo || !body.region) {
    return NextResponse.json(
      { error: 'Nombre, tipo y región son obligatorios' },
      { status: 400 }
    );
  }

  const nuevo: Pokemon = {
    slug: body.nombre.toLowerCase().trim().replace(/\s+/g, '-'),
    numero: pokedexDB.length + 1,
    nombre: body.nombre.trim(),
    tipo: body.tipo.trim(),
    region: body.region.trim(),
    descripcion: 'Avistamiento registrado en la Pokédex.',
  };

  pokedexDB.push(nuevo);
  return NextResponse.json(nuevo, { status: 201 });
}