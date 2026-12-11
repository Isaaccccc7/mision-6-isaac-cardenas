
export interface Pokemon {
  slug: string;
  numero: number;
  nombre: string;
  tipo: string;
  region: string;
  descripcion: string;
}

const INICIALES: Pokemon[] = [
  {
    slug: 'bulbasaur',
    numero: 1,
    nombre: 'Bulbasaur',
    tipo: 'Planta / Veneno',
    region: 'Kanto',
    descripcion: 'Una rara semilla le fue plantada en el lomo al nacer.',
  },
  {
    slug: 'charmander',
    numero: 4,
    nombre: 'Charmander',
    tipo: 'Fuego',
    region: 'Kanto',
    descripcion: 'Cuando llueve le sale vapor de la punta de la cola.',
  },
  {
    slug: 'squirtle',
    numero: 7,
    nombre: 'Squirtle',
    tipo: 'Agua',
    region: 'Kanto',
    descripcion: 'Dispara agua a una presión increíble desde su caparazón.',
  },
];

const almacen = globalThis as typeof globalThis & { _pokedex?: Pokemon[] };

if (!almacen._pokedex) {
  almacen._pokedex = [...INICIALES];
}

export const pokedexDB = almacen._pokedex;