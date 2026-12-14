export type MemberId = 'ruben' | 'kateryna' | 'riemer' | 'dineke' | 'falco' | 'linde';

export interface FamilyMemberConfig {
  id: MemberId;
  name: string;
}

export const FAMILY_MEMBERS: FamilyMemberConfig[] = [
  { id: 'ruben', name: 'Ruben' },
  { id: 'kateryna', name: 'Kateryna' },
  { id: 'riemer', name: 'Riemer' },
  { id: 'dineke', name: 'Dineke' },
  { id: 'falco', name: 'Falco' },
  { id: 'linde', name: 'Linde' },
];

export const GIFT_BUDGET = {
  min: 25,
  max: 50,
  currency: 'CHF',
  label: '25 – 50 CHF',
};
