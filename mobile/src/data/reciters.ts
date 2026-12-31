/** Verse-by-verse editions from api.alquran.cloud. Keep ids in sync with api/src/routes/settings.ts */
export const RECITERS = [
  { value: 'ar.alafasy', label: 'Mishary Alafasy' },
  { value: 'ar.husary', label: 'Al-Husary' },
  { value: 'ar.minshawi', label: 'Al-Minshawi' },
  { value: 'ar.minshawimujawwad', label: 'Al-Minshawi (Mujawwad)' },
  { value: 'ar.sudais', label: 'Al-Sudais' },
  { value: 'ar.shuraim', label: 'Al-Shuraim' },
  { value: 'ar.abdulbasit', label: 'Abdul Basit' },
  { value: 'ar.abdulbasitmujawwad', label: 'Abdul Basit (Mujawwad)' },
  { value: 'ar.ajamy', label: 'Al-Ajamy' },
  { value: 'ar.muhammadayoub', label: 'Muhammad Ayyoub' },
  { value: 'ar.hudhaify', label: 'Al-Hudhaify' },
  { value: 'ar.muhammadjibreel', label: 'Muhammad Jibreel' },
  { value: 'ar.parhizgar', label: 'Parhizgar (Muallim)' },
] as const;

export type ReciterId = (typeof RECITERS)[number]['value'];
