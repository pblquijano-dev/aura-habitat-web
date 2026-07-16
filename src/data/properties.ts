export interface Property {
  id: string;
  title: string;
  type: 'Casa' | 'Terreno' | 'Departamento';
  location: string;
  price: number; // in MXN
  images: string[];
  status: 'Preventa Exclusiva' | 'Entrega Inmediata';
  area: number; // m²
  bedrooms?: number;
  bathrooms?: number;
  description: string;
  tagline: string;
}

export const mockProperties: Property[] = [
  {
    id: 'prop-1',
    title: 'Aura Ocean Dwellings',
    type: 'Departamento',
    location: 'Tulum, Quintana Roo',
    price: 4950000, // $4.95M MXN
    images: [
      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=800&q=80'
    ],
    status: 'Preventa Exclusiva',
    area: 110,
    bedrooms: 2,
    bathrooms: 2,
    description: 'Penthouse premium con alberca privada y terraza panorámica inmerso en la selva maya. Diseñado para maximizar el retorno de inversión por rentas vacacionales.',
    tagline: 'Retorno de Inversión (ROI) proyectado del 12% anual.'
  },
  {
    id: 'prop-2',
    title: 'Residencia Cumbres Aura',
    type: 'Casa',
    location: 'Querétaro, Querétaro',
    price: 6800000, // $6.8M MXN
    images: [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80'
    ],
    status: 'Entrega Inmediata',
    area: 285,
    bedrooms: 3,
    bathrooms: 3.5,
    description: 'Residencia contemporánea con acabados de mármol, cocina de diseñador italiana y sistema de domótica integral. Ubicada en el fraccionamiento de mayor plusvalía.',
    tagline: 'Seguridad privada 24/7 y club deportivo familiar.'
  },
  {
    id: 'prop-3',
    title: 'Lotes Residenciales Aura Verde',
    type: 'Terreno',
    location: 'Mérida, Yucatán',
    price: 1850000, // $1.85M MXN
    images: [
      'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80'
    ],
    status: 'Preventa Exclusiva',
    area: 420,
    description: 'Terrenos premium urbanizados listos para construir. Cuentan con servicios subterráneos, casa club de lujo y rodeados de exuberante vegetación endémica.',
    tagline: 'Financiamiento directo de hasta 36 meses sin intereses.'
  }
];
