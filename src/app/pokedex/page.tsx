
import Link from 'next/link';
import FormularioPokemon from '@/componentes/Formulario';
import { pokedexDB } from '@/lib/pokedex';

export const dynamic = 'force-dynamic';

export default function PokedexPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Listado de Pokémon</h1>

      <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {pokedexDB.map((p) => (
          <li key={p.slug}>
            <Link
              href={`/pokedex/${p.slug}`}
              className="block rounded-lg border bg-gray-50 p-4 transition hover:border-red-400 hover:bg-white"
            >
              <div className="flex items-center justify-between">
                <span className="font-bold text-gray-900">{p.nombre}</span>
                <span className="text-xs font-semibold text-gray-400">#{p.numero}</span>
              </div>
              <p className="mt-1 text-sm text-gray-600">
                {p.tipo} · {p.region}
              </p>
            </Link>
          </li>
        ))}
      </ul>

      <hr />
      <FormularioPokemon />
    </div>
  );
}