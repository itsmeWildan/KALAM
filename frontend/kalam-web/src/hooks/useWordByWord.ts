import { useQuery } from '@tanstack/react-query';

export interface QuranWord {
  id: number;
  position: number;
  char_type_name: 'word' | 'end' | 'pause';
  text: string;           // Teks Arab (Uthmani)
  text_uthmani_tajweed?: string;
  transliteration?: { text: string };
  translation?: { text: string; language_name: string };
  audio_url?: string | null;
}

export interface QuranVerseWBW {
  id: number;
  verse_number: number;
  verse_key: string;
  juz_number: number;
  page_number: number;
  words: QuranWord[];
}

async function fetchWordByWord(surahNumber: number): Promise<QuranVerseWBW[]> {
  const url =
    `https://api.qurancdn.com/api/qdc/verses/by_chapter/${surahNumber}` +
    `?words=true` +
    `&word_fields=text_uthmani,text_uthmani_tajweed,transliteration` +
    `&word_translation_language=id` +
    `&per_page=286` +
    `&page=1`;

  const res = await fetch(url);
  if (!res.ok) throw new Error(`Gagal memuat data per-kata: ${res.status}`);
  const json = await res.json();
  return (json.verses ?? []) as QuranVerseWBW[];
}

export function useWordByWord(surahNumber: number) {
  return useQuery<QuranVerseWBW[], Error>({
    queryKey: ['wbw', 'id-tajweed', surahNumber],
    queryFn: () => fetchWordByWord(surahNumber),
    staleTime: 24 * 60 * 60 * 1000, // cache 24 jam
    gcTime: 48 * 60 * 60 * 1000,
    retry: 2,
  });
}
