# Pokédex

Misión M6 · Boss Final: Next.js — Web Development I.

Aplicación full-stack desarrollada con Next.js 16 (App Router) y TypeScript. Permite ver una lista de Pokémon cargada en el servidor, entrar en la ficha dinámica de cada uno y añadir nuevos registros mediante un Route Handler propio.

Enlace Vercel: https://mision6isaac.vercel.app

## Cómo probarlo
1. Instala las dependencias: `npm install`
2. Arranca el servidor de desarrollo: `npm run dev`
3. Abre http://localhost:3000 en el navegador o entra directamente en el enlace de Vercel.

Al entrar en la Pokédex verás la lista inicial de Pokémon. Si haces clic en cualquiera entras a su ruta dinámica (/pokedex/[slug]), donde puedes marcarlo como capturado. Abajo tienes un formulario para añadir Pokémon nuevos que se guardan en memoria en el servidor y actualizan la lista al momento. También puedes entrar en /pokedex/inventado para comprobar la página 404 o en /pokedex/error para ver la pantalla de error.

## Uso de IA
Utilicé Gemini como ayuda para ir sacando el proyecto paso a paso según lo que pedía la rúbrica de la misión, pidiéndole primero un esquema sencillo de los archivos necesarios sin complicarlo con estilos innecesarios ("vamos punto por punto de lo que me piden que tengo que hacer, primero hazme una tabla con las cosas que me piden" o "quiero algo sencillito, quita hasta el CSS de Tailwind"). Fui probando cada parte en local y en Vercel antes de seguir avanzando, y detecté varios fallos que tuve que ir corrigiendo: al principio puse mal la ruta del Route Handler fuera de app/api/pokemon y me daba 404, me saltó un error de compilación porque faltaba poner 'use client' arriba del todo en error.tsx, y en Vercel me fallaba la página porque estaba haciendo un fetch a http://localhost:3000 desde los Server Components, así que lo cambié para leer los datos directamente desde lib/pokedex.ts y dejé el POST validado a mano devolviendo los códigos 400 y 409.

## Autopsia
Decidí leer directamente el array pokedexDB desde lib/pokedex.ts dentro de los Server Components en vez de hacer un fetch a localhost:3000, porque en Vercel esa dirección no existe y en el servidor no tiene sentido hacer una llamada HTTP a la propia aplicación para leer datos que ya tengo en memoria, dejando el Route Handler de /api/pokemon para el POST del formulario en cliente. También guardo los datos en globalThis en vez de en una variable normal del módulo, porque Next.js empaqueta por separado las páginas y los endpoints de la API y con globalThis me aseguro de que compartan la misma lista. Por último, dejé tanto los layouts como las páginas en servidor por defecto y puse 'use client' únicamente en el botón de capturar y en el formulario, porque son las únicas dos partes que usan useState o eventos, y usé await params junto con notFound() en la ruta dinámica porque en Next.js 16 params es una promesa.