export interface SupportChannel {
  id: string;
  label: string;
  availability: string;
  description: string;
}

export const CONFIDENTIAL_SUPPORT_CHANNELS: SupportChannel[] = [
  {
    id: 'interviu-discret',
    label: 'Programare Interviu Confidențial',
    availability: 'Zilnic, 09:00 – 22:00',
    description: 'Discuție 1-la-1 cu echipa de management în sediul ales sau online.',
  },
  {
    id: 'suport-tehnic',
    label: 'Asistență Tehnică și Legală',
    availability: '24/7 în toate cele 5 sedii',
    description: 'Suport continuu pentru configurare, plăți și protecția datelor.',
  },
];
