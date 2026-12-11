
import Link from 'next/link';

export default function PokemonNotFound() {
  return (
    <div>
      <h2>Pokémon no encontrado</h2>
      <p>No existe ningún registro con ese nombre en la Pokédex.</p>
      <Link href="/pokedex">Volver al listado</Link>
    </div>
  );
}