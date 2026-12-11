// src/app/pokedex/page.tsx
import Link from 'next/link';
import FormularioPokemon from '@/componentes/Formulario';
import { pokedexDB, type Pokemon } from '@/lib/pokedex';

export default async function PokedexPage() {
  const res = await fetch('http://localhost:3000/api/pokemon', {
    cache: 'no-store',
  });

  if (!res.ok) {
    throw new Error('No se pudo cargar la Pokédex');
  }

  const lista: Pokemon[] = await res.json();

  return (
    <div>
      <h1>Listado de Pokémon</h1>

      <ul>
        {lista.map((p) => (
          <li key={p.slug}>
            <Link href={`/pokedex/${p.slug}`}>
              #{p.numero} - {p.nombre} ({p.tipo})
            </Link>
          </li>
        ))}
      </ul>

      <hr />
      {/* Componente de cliente para añadir nuevos vía POST /api/pokemon */}
      <FormularioPokemon />
    </div>
  );
}