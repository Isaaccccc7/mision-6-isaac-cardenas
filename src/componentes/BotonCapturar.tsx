
'use client';

import { useState } from 'react';

export default function BotonCapturar({ nombre }: { nombre: string }) {
  const [capturado, setCapturado] = useState(false);

  return (
    <button onClick={() => setCapturado(!capturado)}>
      {capturado ? `✅ ${nombre} capturado` : `⚪ Capturar a ${nombre}`}
    </button>
  );
}