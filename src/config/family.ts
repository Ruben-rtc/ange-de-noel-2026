export type MemberId = 'ruben' | 'kateryna' | 'riemer' | 'dineke' | 'falco' | 'linde';

export interface FamilyMemberConfig {
  id: MemberId;
  name: string;
  role: string;
  initials: string;
  auraGradient: string;
  accentHex: string;
  partnerId?: MemberId;
}

export const EVENT_ID = 'noel-2026';

export const FAMILY_MEMBERS: FamilyMemberConfig[] = [
  {
    id: 'ruben',
    name: 'Ruben',
    role: 'Organisateur',
    initials: 'R',
    auraGradient: 'from-[#60a5fa] via-[#a78bfa] to-[#fdba74]',
    accentHex: '#7dd3fc',
    partnerId: 'kateryna',
  },
  {
    id: 'kateryna',
    name: 'Kateryna',
    role: 'Fiancée',
    initials: 'K',
    auraGradient: 'from-[#f9a8d4] via-[#c084fc] to-[#7dd3fc]',
    accentHex: '#f9a8d4',
    partnerId: 'ruben',
  },
  {
    id: 'riemer',
    name: 'Riemer',
    role: 'Papa',
    initials: 'Ri',
    auraGradient: 'from-[#38bdf8] via-[#818cf8] to-[#5eead4]',
    accentHex: '#60a5fa',
    partnerId: 'dineke',
  },
  {
    id: 'dineke',
    name: 'Dineke',
    role: 'Maman',
    initials: 'D',
    auraGradient: 'from-[#fdba74] via-[#f472b6] to-[#a78bfa]',
    accentHex: '#fdba74',
    partnerId: 'riemer',
  },
  {
    id: 'falco',
    name: 'Falco',
    role: 'Frère',
    initials: 'F',
    auraGradient: 'from-[#5eead4] via-[#60a5fa] to-[#c084fc]',
    accentHex: '#5eead4',
  },
  {
    id: 'linde',
    name: 'Linde',
    role: 'Sœur',
    initials: 'L',
    auraGradient: 'from-[#c084fc] via-[#f9a8d4] to-[#fdba74]',
    accentHex: '#c084fc',
  },
];

// Les couples qui ne peuvent pas se tirer au sort entre eux
export const EXCLUDED_PAIRS: Array<[MemberId, MemberId]> = [
  ['ruben', 'kateryna'],
  ['riemer', 'dineke'],
];

export const GIFT_BUDGET = {
  min: 25,
  max: 50,
  currency: 'CHF',
  label: '25 – 50 CHF',
};

// Modifiez facilement les détails du souper ici avant de déployer !
export const DINNER_INVITATION = {
  title: 'Le Souper de Noël',
  subtitle: 'Une soirée hivernale sous les étoiles',
  dateLabel: 'Dimanche 27 Décembre 2026',
  shortDate: '27 DÉC. 2026',
  timeLabel: 'Dès 18h30',
  isoStart: '2026-12-27T18:30:00+01:00',
  isoEnd: '2026-12-28T00:00:00+01:00',
  locationTitle: 'Chez la famille',
  locationDetails: 'Suisse · Adresse envoyée dans le groupe WhatsApp',
  dressCode: "Chic hivernal & une touche d'argent ou de bleu nuit",
  timeline: [
    {
      time: '18h30',
      title: 'Accueil & Apéritif Givré',
      desc: 'Bulles, mise en bouche et douceurs d’hiver.',
    },
    {
      time: '19h45',
      title: 'Le Grand Souper de Noël',
      desc: 'Table aux bougies, partage et éclats de rire en famille.',
    },
    {
      time: '21h30',
      title: 'Révélation des Anges',
      desc: 'Chacun remet son cadeau (25–50 CHF) à son Ange secret.',
    },
  ],
};

// Code pour l'espace discret de l'organisateur (Ruben) en bas de page
export const ORGANIZER_PIN = '2026';

export const WISH_INSPIRATIONS = [
  'Un bon livre ou beau livre photo',
  'Bougie parfumée artisanale',
  'Chocolats fins suisses ou thé d’hiver',
  'Accessoire cosy (écharpe, chaussettes en laine)',
  'Bouteille de vin ou spiritueux découvert',
  'Jeu de société ou puzzle esthétique',
  'Soin bien-être / huile essentielle',
  'Gadget malin ou déco minimaliste',
];
