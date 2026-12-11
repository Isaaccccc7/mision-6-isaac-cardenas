import Link from 'next/link';

export default function Home() {
  return (
    <main>
      <h1>Mi Pokédex</h1>
      <Link href="/pokedex">Entrar a la Pokédex</Link>
    </main>
  );
}