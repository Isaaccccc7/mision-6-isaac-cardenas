import Link from 'next/link';

export default function NotFound() {
  return (
    <div>
      <h2>404 - Pokémon o página no encontrada</h2>
      <p>Ese registro no existe en nuestra Pokédex.</p>
      <Link href="/pokedex">Volver a la Pokédex</Link>
    </div>
  );
}