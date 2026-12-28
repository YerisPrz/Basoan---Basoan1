export type ProductStatus = 'available' | 'unavailable' | 'pending' | 'discontinued';

export interface FrozenMushroom {
  id: string;
  name: string;
  commonName: string;
  description: string;
  use: string;
  image: string;
  status: ProductStatus;
}

// Catálogo inicial basado en las fichas compartidas por Basoan.
// El equipo debe confirmar la disponibilidad desde el panel privado.
export const frozenMushrooms: FrozenMushroom[] = [
  {
    id: 'mezcla-setas-boletus',
    name: 'Mezcla de setas con boletus',
    commonName: 'Congelados · Mezclas',
    description: 'Una referencia con distintas propuestas de cocina para incorporar a diferentes elaboraciones de tu carta.',
    use: 'Arroz de setas · Revuelto de setas · Guarnición para carnes. Solicita composición, presentación disponible y ficha técnica.',
    image: '/Basoan---Basoan1/mushrooms-mix.png',
    status: 'pending'
  },
  {
    id: 'boletus-troceado-extra',
    name: 'Boletus troceado · Calidad extra',
    commonName: 'Congelados · Boletus',
    description: 'El boletus como protagonista.',
    use: 'Boletus salteados con huevo · Risotto de boletus · Guarnición de boletus. Consulta especificaciones y presentaciones disponibles.',
    image: '/Basoan---Basoan1/boletus-troceado-extra.png',
    status: 'pending'
  },
  {
    id: 'boletus-troceado-estandar',
    name: 'Boletus troceado · Calidad estándar',
    commonName: 'Congelados · Boletus',
    description: 'Boletus para tus elaboraciones.',
    use: 'Croquetas de boletus · Crema de boletus · Salsa de boletus para pasta. Solicita la ficha técnica para valorar su adecuación a tu elaboración.',
    image: '',
    status: 'pending'
  },
  {
    id: 'boletus-entero',
    name: 'Boletus entero',
    commonName: 'Congelados · Boletus',
    description: 'Una presentación con protagonismo.',
    use: 'Boletus enteros a la plancha · Boletus enteros braseados · Al horno como guarnición de carnes. Consulta calidades, tamaños y disponibilidad.',
    image: '/Basoan---Basoan1/boletus-entero.png',
    status: 'pending'
  },
  {
    id: 'boletus-laminado',
    name: 'Boletus laminado',
    commonName: 'Congelados · Boletus',
    description: 'Boletus en presentación laminada para distintas elaboraciones de cocina profesional.',
    use: 'Boletus a la plancha · Tostas de boletus · Guarnición para carnes y huevos. Consulta presentación, características del corte y ficha técnica.',
    image: '',
    status: 'pending'
  },
  {
    id: 'trufa-congelada',
    name: 'Trufa congelada',
    commonName: 'Congelados · Trufa',
    description: 'Un ingrediente para dar identidad a tu carta.',
    use: 'Pasta con trufa · Huevos con trufa · Puré de patata con trufa. Consulta especie comercializada, presentación y recomendaciones de uso.',
    image: '',
    status: 'pending'
  },
  {
    id: 'boletus-deshidratado',
    name: 'Boletus deshidratado',
    commonName: 'Deshidratados',
    description: 'Sabor y aroma concentrados para enriquecer fondos, salsas, arroces y guisos.',
    use: 'Fondos y salsas · Arroces · Guisos. Rehidratar antes de utilizar y cocinar según la preparación.',
    image: '',
    status: 'pending'
  },
  {
    id: 'hongos-en-aceite',
    name: 'Hongos en aceite',
    commonName: 'Conservas',
    description: 'Una opción práctica para incorporar a tapas, guarniciones y otras elaboraciones.',
    use: 'Tapas · Guarniciones · Otras elaboraciones. Consulta las especificaciones de esta referencia y sus presentaciones.',
    image: '',
    status: 'pending'
  },
  {
    id: 'aceite-de-trufa',
    name: 'Aceite de trufa',
    commonName: 'Gourmet',
    description: 'Un toque aromático para terminar platos de pasta, arroces, huevos y cremas.',
    use: 'Pasta · Arroces · Huevos · Cremas. Consulta las especificaciones y presentaciones disponibles.',
    image: '',
    status: 'pending'
  },
  {
    id: 'mousse-de-boletus',
    name: 'Mousse de boletus',
    commonName: 'Gourmet',
    description: 'Una propuesta para presentar sobre tostas y canapés o acompañar aperitivos.',
    use: 'Tostas · Canapés · Aperitivos. Consulta las especificaciones de esta referencia y sus presentaciones disponibles.',
    image: '',
    status: 'pending'
  }
];
