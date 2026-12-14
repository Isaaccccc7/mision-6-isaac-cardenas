// src/app/pokedex/page.tsx
import Link from 'next/link';
import FormularioPokemon from '@/componentes/Formulario';
import { pokedexDB } from '@/lib/pokedex';

export const dynamic = 'force-dynamic';

export default function PokedexPage() {
  return (
    <div>
      <h1>Listado de Pokémon</h1>
      <ul>
        {pokedexDB.map((p) => (
          <li key={p.slug}>
            <Link href={`/pokedex/${p.slug}`}>
              #{p.numero} - {p.nombre} ({p.tipo})
            </Link>
          </li>
        ))}
      </ul>
      <hr />
      <FormularioPokemon />
    </div>
  );
}