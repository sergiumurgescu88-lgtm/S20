export interface WhyStudio20Pillar {
  id: string;
  index: string;
  title: string;
  description: string;
  detail: string;
}

export interface ModelTestimonial {
  id: string;
  name: string;
  age: number;
  location: string;
  tenure: string;
  quote: string;
}

export const WHY_STUDIO20_PILLARS: WhyStudio20Pillar[] = [
  {
    id: 'experience',
    index: '01.',
    title: '26 de ani experiență (din 2000)',
    description:
      'Peste două decenii de stabilitate într-o industrie în continuă schimbare. Construim cariere solide pe contracte 100% legale, plăți punctuale și transparență financiară completă.',
    detail: 'Rețea consolidată din anul 2000 · 5 sedii de lux',
  },
  {
    id: 'trainers',
    index: '02.',
    title: 'Traineri dedicați care îți cresc încasările',
    description:
      'Nu ești niciodată pe cont propriu. Echipa noastră de traineri, fotografi și stiliști lucrează alături de tine pas cu pas pentru a-ți crește constant veniturile și încrederea în cameră.',
    detail: 'Minim garantat 10.000 lei · Comision până la 70%',
  },
  {
    id: 'flexibility',
    index: '03.',
    title: 'Flexibilitate și respect – tu decizi, noi te ajutăm',
    description:
      'Îți alegi ritmul, turele și limitele personale fără presiune. Mediul nostru de lucru pune siguranța, discreția și respectul reciproc pe primul loc, în fiecare zi.',
    detail: 'Confidențialitate protejată · Program adaptat ție',
  },
];

export const STUDIO20_TESTIMONIALS: ModelTestimonial[] = [
  {
    id: 'lavinia',
    name: 'Lavinia',
    age: 25,
    location: 'București · Piața Unirii',
    tenure: 'Colaborare de 3 ani',
    quote:
      'Am intrat la Studio20 cu emoții, dar încă din prima săptămână trainerii m-au ajutat să îmi construiesc stilul și să mă simt în siguranță. Contractul legal, discreția și faptul că îmi pot gestiona propriul program mi-au adus stabilitatea financiară la care visam.',
  },
  {
    id: 'simona',
    name: 'Simona',
    age: 22,
    location: 'Cluj-Napoca · Andrei Mureșanu',
    tenure: 'Colaborare de 1 an și 8 luni',
    quote:
      'Cel mai mult apreciez respectul pe care îl simți din partea echipei și a conducerii. Nimeni nu îți impune nimic, ai parte de un spațiu impecabil în vila din Andrei Mureșanu, iar sprijinul tehnic și emoțional se vede direct în încasările mele lunare.',
  },
  {
    id: 'natalia',
    name: 'Natalia',
    age: 26,
    location: 'Pitești · Complex Fortuna',
    tenure: 'Colaborare de 4 ani',
    quote:
      'Diferența dintre un studio obișnuit și Studio20 se simte în seriozitate. Veniturile mele au crescut constant odată cu experiența și am ajuns rapid la comisionul maxim, totul cu acte în regulă și confidențialitate totală față de viața mea personală.',
  },
];
