import React from 'react';
import { Loader2, AlertCircle } from 'lucide-react';
import type { Ayah } from '../../core/domain/models/Quran';
import { useWordByWord } from '../../hooks/useWordByWord';
import type { QuranWord, QuranVerseWBW } from '../../hooks/useWordByWord';

interface LearningModeProps {
  surahNumber: number;
  surahNameArabic: string;
  surahNameLatin: string;
  juzNumber: number;
  pageNumber: number;
  ayahsOnPage: Ayah[];   // ayah dari backend (untuk filter halaman)
  bismillahVisible: boolean;
}

// Parser HTML tajwid dari Quran.com (<rule class="...">text</rule>)
const quranComTajweedColors: Record<string, string> = {
  ghunnah: '#c2410c', // Oranye/Merah
  ikhfa: '#c2410c',
  ikhfa_shafawi: '#c2410c',
  idgham_shafawi: '#c2410c',
  idgham_with_ghunnah: '#c2410c',
  idgham_without_ghunnah: '#9ca3af', // Gray (tidak mendengung)
  qalqalah: '#7c3aed', // Ungu
  iqlab: '#c2410c',
  madd_normal: '#0369a1', // Biru
  madd_munfasil: '#0369a1',
  madd_muttasil: '#0369a1',
  madd_lazim: '#0369a1',
  madd_vowel: '#0369a1',
  ham_wasl: '#9ca3af', // Abu-abu
  slnt: '#9ca3af', // Silent
  laam_shamsiyah: '#9ca3af',
  ikha: '#c2410c',
  ikha_shafawi: '#c2410c',
};

function parseQuranComTajweed(htmlString: string) {
  if (!htmlString) return '';
  // API mengembalikan format <rule class=nama_rule>text</rule> (tanpa tanda kutip pada class)
  return htmlString.replace(/<rule class="?([^">]+)"?>([^<]+)<\/rule>/g, (_match, rule, text) => {
    const color = quranComTajweedColors[rule] || 'inherit';
    return `<span style="color: ${color}; font-weight: inherit;">${text}</span>`;
  });
}

// Badge tanda waqf / jeda
function WaqfBadge({ label }: { label: string }) {
  const isJeda = label === 'jeda';
  return (
    <span style={{
      display: 'inline-block',
      fontSize: '0.55rem',
      fontWeight: '700',
      padding: '1px 5px',
      borderRadius: '3px',
      background: isJeda ? '#dc2626' : '#16a34a',
      color: 'white',
      letterSpacing: '0.05em',
      marginBottom: '2px',
      fontFamily: 'var(--font-sans)',
      textTransform: 'uppercase',
    }}>
      {isJeda ? 'JEDA' : 'TERUS'}
    </span>
  );
}

// Satu blok kata (Arab + Latin + Arti)
function WordBlock({ word }: { word: QuranWord }) {
  const latin = word.transliteration?.text ?? '';
  const arti  = word.translation?.text ?? '';
  
  const arabicHtml = word.text_uthmani_tajweed 
    ? parseQuranComTajweed(word.text_uthmani_tajweed)
    : word.text;

  return (
    <div style={{
      display: 'inline-flex',
      flexDirection: 'column',
      alignItems: 'center',
      padding: '0.5rem 0.6rem 0.4rem',
      margin: '0.25rem',
      borderRadius: '8px',
      background: 'rgba(4,120,87,0.03)',
      border: '1px solid rgba(4,120,87,0.08)',
      minWidth: '52px',
      maxWidth: '130px',
      cursor: 'default',
      transition: 'background 0.15s',
      verticalAlign: 'middle',
    }}
    onMouseEnter={e => (e.currentTarget.style.background = 'rgba(4,120,87,0.1)')}
    onMouseLeave={e => (e.currentTarget.style.background = 'rgba(4,120,87,0.03)')}
    >
      {/* Arab */}
      <span style={{
        fontFamily: "'Noto Naskh Arabic', 'KFGQPC Uthmanic Script HAFS', serif",
        fontSize: '1.85rem',
        lineHeight: 1.6,
        color: 'var(--mushaf-text, #1c1917)',
        direction: 'rtl',
        whiteSpace: 'nowrap',
      }}
      dangerouslySetInnerHTML={{ __html: arabicHtml }}
      />

      {/* Latin */}
      {latin && (
        <span style={{
          fontSize: '0.7rem',
          color: '#78716c',
          fontStyle: 'italic',
          lineHeight: 1.3,
          textAlign: 'center',
          whiteSpace: 'nowrap',
          maxWidth: '120px',
          overflow: 'hidden',
          textOverflow: 'ellipsis',
        }}>
          {latin}
        </span>
      )}

      {/* Arti Indonesia */}
      {arti && (
        <span style={{
          fontSize: '0.7rem',
          fontWeight: '700',
          color: '#047857',
          lineHeight: 1.3,
          textAlign: 'center',
          marginTop: '2px',
          maxWidth: '120px',
          wordBreak: 'break-word',
        }}>
          {arti}
        </span>
      )}
    </div>
  );
}

// Nomor ayat dekoratif
function AyahNumber({ n }: { n: number }) {
  return (
    <span style={{
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      width: '38px',
      height: '38px',
      margin: '0 0.35rem',
      background: 'radial-gradient(circle, #fef3c7 60%, #fde68a 100%)',
      border: '2px solid #d97706',
      borderRadius: '50%',
      color: '#92400e',
      fontWeight: '800',
      fontSize: '0.75rem',
      fontFamily: 'var(--font-sans)',
      verticalAlign: 'middle',
      flexShrink: 0,
    }}>
      {n}
    </span>
  );
}

function LearningAyah({ verse, ayahNumber }: { verse: QuranVerseWBW; ayahNumber: number }) {
  return (
    <React.Fragment>
      {verse.words.map((word) => {
        if (word.char_type_name === 'end') return null; // skip marker akhir

        // Tanda waqf
        if (word.char_type_name === 'pause') {
          const txt = (word.text ?? '').trim();
          const isJeda = ['۞', 'ۖ', 'ۗ', 'ۘ', 'ۙ', 'ۚ', 'ۛ', 'ۜ', '۝'].includes(txt);
          return (
            <div key={word.id} style={{
              display: 'inline-flex', flexDirection: 'column',
              alignItems: 'center', margin: '0 0.2rem',
              verticalAlign: 'middle',
            }}>
              {isJeda !== false && <WaqfBadge label="jeda" />}
              <span style={{
                fontSize: '1.5rem', color: '#dc2626',
                fontFamily: "'Noto Naskh Arabic', serif",
              }}>
                {word.text}
              </span>
            </div>
          );
        }

        return <WordBlock key={word.id} word={word} />;
      })}
      
      {/* Nomor ayat ditaruh setelah kata terakhir (RTL = letaknya di sebelah kiri kata terakhir) */}
      <AyahNumber n={ayahNumber} />
    </React.Fragment>
  );
}

export default function LearningMode({
  surahNumber,
  surahNameArabic,
  surahNameLatin,
  juzNumber,
  pageNumber,
  ayahsOnPage,
  bismillahVisible,
}: LearningModeProps) {
  const { data: allVerses, isLoading, isError } = useWordByWord(surahNumber);

  // Filter hanya ayat yang ada di halaman ini
  const pageAyahNumbers = new Set(ayahsOnPage.map(a => a.number));
  const versesOnPage = (allVerses ?? []).filter(v => pageAyahNumbers.has(v.verse_number));

  return (
    <div style={{
      background: 'var(--mushaf-bg)',
      borderRadius: '16px',
      boxShadow: '0 20px 45px rgba(2,44,34,0.15), inset 0 0 30px rgba(4,120,87,0.04)',
      padding: '2rem',
      minHeight: '800px',
      position: 'relative',
      border: '3px solid transparent',
      borderImage: 'linear-gradient(135deg, #d97706, #047857, #d97706) 1',
    }}>
      {/* Inner decorative border */}
      <div style={{
        position: 'absolute', inset: '8px', pointerEvents: 'none',
        border: '1px solid rgba(217,119,6,0.3)', borderRadius: '10px',
      }} />

      {/* Header */}
      <div style={{
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        borderBottom: '2px solid var(--mushaf-border)', paddingBottom: '0.75rem', marginBottom: '1.5rem',
      }}>
        <div style={{
          background: 'var(--mushaf-badge-bg)', padding: '0.3rem 1rem', borderRadius: '999px',
          border: '1px solid var(--mushaf-border)', color: 'var(--mushaf-badge-text)',
          fontWeight: '700', fontSize: '0.85rem',
        }}>
          JUZ {juzNumber}
        </div>

        <div style={{ textAlign: 'center' }}>
          <div style={{ fontFamily: "'Noto Naskh Arabic', serif", fontSize: '1.6rem', color: 'var(--mushaf-badge-text)', fontWeight: 'bold' }}>
            سورة {surahNameArabic}
          </div>
          <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', marginTop: '-2px' }}>
            📖 Mode Belajar — Per Kata
          </div>
        </div>

        <div style={{
          background: 'var(--mushaf-badge-bg)', padding: '0.3rem 1rem', borderRadius: '999px',
          border: '1px solid var(--mushaf-border)', color: 'var(--mushaf-badge-text)',
          fontWeight: '700', fontSize: '0.85rem',
        }}>
          {pageNumber}
        </div>
      </div>

      {/* Bismillah */}
      {bismillahVisible && (
        <div style={{
          textAlign: 'center',
          fontFamily: "'Noto Naskh Arabic', serif",
          fontSize: '2.25rem',
          color: 'var(--mushaf-text)',
          marginBottom: '2rem',
          lineHeight: 2,
        }}>
          بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ
        </div>
      )}

      {/* Loading State */}
      {isLoading && (
        <div style={{ textAlign: 'center', padding: '4rem 2rem', color: 'var(--text-secondary)' }}>
          <Loader2 size={36} className="animate-spin" style={{ margin: '0 auto 1rem', color: '#047857' }} />
          <p style={{ fontWeight: '600' }}>Memuat data per kata...</p>
          <p style={{ fontSize: '0.8rem', marginTop: '0.5rem' }}>Mengambil dari Quran.com API</p>
        </div>
      )}

      {/* Error State */}
      {isError && (
        <div style={{ textAlign: 'center', padding: '3rem 2rem', color: '#dc2626' }}>
          <AlertCircle size={32} style={{ margin: '0 auto 1rem' }} />
          <p style={{ fontWeight: '600' }}>Gagal memuat data per kata</p>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '0.5rem' }}>
            Periksa koneksi internet Anda dan muat ulang halaman
          </p>
        </div>
      )}

      {/* Verses */}
      {!isLoading && !isError && (
        <div style={{ 
          padding: '0.5rem',
          direction: 'rtl',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'center',
          columnGap: '0.2rem',
          rowGap: '1.5rem',
          lineHeight: '2.5'
        }}>
          {versesOnPage.length === 0 && (
            <p style={{ textAlign: 'center', color: 'var(--text-secondary)', padding: '2rem', width: '100%' }}>
              Data per kata untuk halaman ini tidak tersedia.
            </p>
          )}

          {versesOnPage.map((verse) => (
            <LearningAyah
              key={verse.id}
              verse={verse}
              ayahNumber={verse.verse_number}
            />
          ))}
        </div>
      )}

      {/* Legend Tajwid Colors */}
      {!isLoading && !isError && versesOnPage.length > 0 && (
        <div style={{
          marginTop: '1.5rem', paddingTop: '1rem',
          borderTop: '1px dashed rgba(4,120,87,0.2)',
          display: 'flex', flexWrap: 'wrap', gap: '0.75rem',
          justifyContent: 'center',
        }}>
          {[
            { color: '#047857', label: 'Lam Jalalah' },
            { color: '#c2410c', label: 'Ghunnah / Ikhfa' },
            { color: '#0369a1', label: 'Mad (Panjang)' },
            { color: '#7c3aed', label: 'Qalqalah' },
          ].map(item => (
            <div key={item.label} style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.72rem', color: 'var(--text-secondary)' }}>
              <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: item.color, flexShrink: 0 }} />
              {item.label}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
