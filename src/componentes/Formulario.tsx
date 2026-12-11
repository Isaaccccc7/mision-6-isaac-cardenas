'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function FormularioPokemon() {
  const router = useRouter();
  const [nombre, setNombre] = useState('');
  const [tipo, setTipo] = useState('');
  const [region, setRegion] = useState('');
  const [error, setError] = useState('');

  async function manejarEnvio(e: React.FormEvent) {
    e.preventDefault();
    setError('');

    const res = await fetch('/api/pokemon', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ nombre, tipo, region }),
    });

    if (!res.ok) {
      const data = await res.json();
      setError(data.error || 'Error al guardar');
      return;
    }

    setNombre('');
    setTipo('');
    setRegion('');
    router.refresh(); 
  }

  return (
    <form onSubmit={manejarEnvio}>
      <h3>Registrar nuevo Pokémon</h3>
      <input
        placeholder="Nombre (ej. Pikachu)"
        value={nombre}
        onChange={(e) => setNombre(e.target.value)}
        required
      />
      <input
        placeholder="Tipo (ej. Eléctrico)"
        value={tipo}
        onChange={(e) => setTipo(e.target.value)}
        required
      />
      <input
        placeholder="Región (ej. Kanto)"
        value={region}
        onChange={(e) => setRegion(e.target.value)}
        required
      />
      <button type="submit">Guardar</button>
      {error && <p>{error}</p>}
    </form>
  );
}