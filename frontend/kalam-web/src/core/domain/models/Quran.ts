export interface SurahListItem {
  id: number;
  number: number;
  nameArabic: string;
  nameLatin: string;
  nameTranslation: string;
  revelationType: string;
  ayahCount: number;
  juzStart: number;
}

export interface Ayah {
  id: number;
  number: number;
  numberInQuran: number;
  juzNumber: number;
  pageNumber: number;
  textArabic: string;
  textLatin: string;
  textTajweed?: string;
  translationId: string;
  audioUrl?: string;
}

export interface SurahDetail extends SurahListItem {
  ayahs: Ayah[];
}
