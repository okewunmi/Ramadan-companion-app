/** Islamic occasions by Hijri month and day. Dates depend on moon sighting, so the app shows them as approximate. */
export interface Occasion {
  month: number;
  day: number;
  name: string;
}

export const OCCASIONS: Occasion[] = [
  { month: 1, day: 1, name: 'Islamic New Year' },
  { month: 1, day: 10, name: 'Day of Ashura' },
  { month: 7, day: 27, name: "Isra and Mi'raj (commonly observed)" },
  { month: 8, day: 15, name: "Mid-Sha'ban (commonly observed)" },
  { month: 9, day: 1, name: 'First day of Ramadan' },
  { month: 9, day: 27, name: 'Laylat al-Qadr (commonly sought on this night)' },
  { month: 10, day: 1, name: 'Eid al-Fitr' },
  { month: 12, day: 9, name: 'Day of Arafah' },
  { month: 12, day: 10, name: 'Eid al-Adha' },
];
