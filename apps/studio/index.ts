export interface StudioLocation {
  id: 'bucuresti-unirii' | 'cluj-andrei-muresanu' | 'pitesti-fortuna' | 'la' | 'bogota';
  name: string;
  city: string;
  country: string;
  addressLabel: string;
  exactAddress: string;
  capacityLabel: string;
  highlights: string[];
  imageUrl: string | null;
  formOptionValue?:
    | 'București — Piața Unirii'
    | 'Cluj-Napoca — Andrei Mureșanu'
    | 'Pitești — Complex Fortuna';
}

export const ROMANIA_LOCATIONS: StudioLocation[] = [
  {
    id: 'bucuresti-unirii',
    name: 'București Unirii',
    city: 'București',
    country: 'România',
    addressLabel: 'Piața Unirii · Sitraco Business Center',
    exactAddress: 'Piața Unirii, Sitraco Business Center (700mp, 20 spații de lux)',
    capacityLabel: '700mp · 20 spații de lux',
    highlights: [
      'Suprafață totală de 700mp dedicată confortului absolut',
      '20 de spații tematice de lux cu izolare fonică profesională',
      'Suport tehnic, foto-video și traineri dedicați 24/7',
    ],
    imageUrl: '/src/assets/images/location_bucuresti_unirii_1797080492620.jpg',
    formOptionValue: 'București — Piața Unirii',
  },
  {
    id: 'cluj-andrei-muresanu',
    name: 'Cluj Andrei Mureșanu',
    city: 'Cluj-Napoca',
    country: 'România',
    addressLabel: 'Cartier Andrei Mureșanu · Vilă Privată',
    exactAddress: 'Cartier Andrei Mureșanu, Strada Lunetei 15',
    capacityLabel: 'Vilă exclusivistă · Acces discret',
    highlights: [
      'Situat într-unul dintre cele mai selecte cartiere din Cluj-Napoca',
      'Camere de lux amenajate după standarde internaționale',
      'Training personalizat de conversație și dezvoltare personală',
    ],
    imageUrl: '/src/assets/images/location_cluj_muresanu_1797080492757.jpg',
    formOptionValue: 'Cluj-Napoca — Andrei Mureșanu',
  },
  {
    id: 'pitesti-fortuna',
    name: 'Pitești Complex Fortuna',
    city: 'Pitești',
    country: 'România',
    addressLabel: 'Complex Fortuna · Bld. I.C. Brătianu nr. 3',
    exactAddress: 'Complex Fortuna, Bld. I.C. Brătianu nr. 3',
    capacityLabel: 'Sediu ultracentral · Suite moderne',
    highlights: [
      'Poziționare ultracentrală cu acces discret și securizat',
      'Minim garantat 10.000 lei și comision de până la 70%',
      'Asistență juridică, contabilă și program flexibil în 3 ture',
    ],
    imageUrl: '/src/assets/images/hero_studio20_penthouse_1797080492485.jpg',
    formOptionValue: 'Pitești — Complex Fortuna',
  },
];

export const INTERNATIONAL_LOCATIONS: StudioLocation[] = [
  {
    id: 'la',
    name: 'LA',
    city: 'Los Angeles',
    country: 'Statele Unite',
    addressLabel: 'West Hollywood · Hub Internațional',
    exactAddress: 'Los Angeles · Hub Internațional',
    capacityLabel: 'Proiecte internaționale și relocare',
    highlights: [
      'Mobilitate internațională pentru modele de top',
      'Parteneriate directe cu branduri globale',
      'Management coordonat la standard global',
    ],
    imageUrl: '/src/assets/images/location_international_hubs_1797080493298.jpg',
  },
  {
    id: 'bogota',
    name: 'Bogotá',
    city: 'Bogotá',
    country: 'Columbia',
    addressLabel: 'Zona T · Centru Regional',
    exactAddress: 'Bogotá · Centru Regional',
    capacityLabel: 'Hub operațional America Latină',
    highlights: [
      'Standard tehnic identic cu sediile din România',
      'Comision progresiv de până la 70%',
      'Schimb de experiență între echipele globale',
    ],
    imageUrl: '/src/assets/images/location_international_hubs_1797080493298.jpg',
  },
];

export const STUDIO20_LOCATIONS: StudioLocation[] = [
  ...ROMANIA_LOCATIONS,
  ...INTERNATIONAL_LOCATIONS,
];
