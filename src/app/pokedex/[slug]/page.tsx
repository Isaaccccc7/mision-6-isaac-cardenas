import { notFound } from 'next/navigation';
import Link from 'next/link';
import BotonCapturar from '@/componentes/BotonCapturar';


export default async function PokemonDetalle({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const res = await fetch(`http://localhost:3000/api/pokemon/${slug}`, {
    cache: 'no-store',
  });

  if (res.status === 404) {
    notFound();
  }

  const pokemon = await res.json();

  return (
    <div>
      <h1>{pokemon.nombre} (#{pokemon.numero})</h1>
      <p>Tipo: {pokemon.tipo}</p>
      <p>Región: {pokemon.region}</p>
      <p>{pokemon.descripcion}</p>

      {/* Hoja interactiva en cliente dentro de una página de servidor */}
      <BotonCapturar nombre={pokemon.nombre} />

      <br /><br />
      <Link href="/pokedex">Volver</Link>
    </div>
  );
}