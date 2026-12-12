export interface LeadershipProfile {
  name: string;
  role: string;
  experienceSince: number;
  quote: string;
  portraitUrl: string;
  guarantees: string[];
}

export const STUDIO20_LEADERSHIP: LeadershipProfile = {
  name: 'Manager Robert Vanderty',
  role: 'General Manager · Studio20',
  experienceSince: 2000,
  quote:
    'Din anul 2000 construim cariere bazate pe transparență financiară, contracte 100% legale și discreție absolută. Succesul unui model începe cu respectul și siguranța mediului de lucru.',
  portraitUrl: '/assets/aistudio/robert_9740a18f.png',
  guarantees: [
    'Contract legal semnat transparent înainte de prima tură',
    'Minim garantat 10.000 de lei și comision de până la 70%',
    'Confidențialitate protejată prin blocare geografică și acord NDA',
  ],
};
