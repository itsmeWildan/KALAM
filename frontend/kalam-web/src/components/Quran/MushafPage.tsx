import React from 'react';
import TajweedText from '../../components/ui/TajweedText';
import type { Ayah } from '../../core/domain/models/Quran';

interface MushafPageProps {
  surahNameArabic: string;
  surahNumber: number;
  juzNumber: number;
  pageNumber: number;
  ayahs: Ayah[];
  bismillahVisible: boolean;
}

export default function MushafPage({ surahNameArabic, surahNumber, juzNumber, pageNumber, ayahs, bismillahVisible }: MushafPageProps) {
  // Dalam standar Mushaf, halaman genap ada di Kiri (Left Page), halaman ganjil ada di Kanan (Right Page).
  // Saat buku terbuka, halaman kanan (ganjil) jilid/spine-nya ada di sisi kiri.
  // Halaman kiri (genap) jilid/spine-nya ada di sisi kanan.
  const isLeftPage = pageNumber % 2 === 0;

  // Ornate Islamic repeating border design (Gold, Emerald, Teal, Red floral chain)
  const borderSvg = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120' viewBox='0 0 120 120'%3E%3Cpath d='M0,0 L120,0 L120,120 L0,120 Z M40,40 L40,80 L80,80 L80,40 Z' fill='%23f4eccd'/%3E%3Crect x='3' y='3' width='114' height='114' fill='none' stroke='%23d97706' stroke-width='1.5'/%3E%3Crect x='6' y='6' width='108' height='108' fill='none' stroke='%23d97706' stroke-width='0.75'/%3E%3Crect x='37' y='37' width='46' height='46' fill='none' stroke='%23d97706' stroke-width='1.5'/%3E%3Crect x='34' y='34' width='52' height='52' fill='none' stroke='%23d97706' stroke-width='0.75'/%3E%3Cg fill='%23047857' stroke='%23b48a30' stroke-width='1'%3E%3Cpolygon points='20,10 23,17 30,20 23,23 20,30 17,23 10,20 17,17'/%3E%3Cpolygon points='20,10 23,17 30,20 23,23 20,30 17,23 10,20 17,17' transform='rotate(45 20 20)'/%3E%3Ccircle cx='20' cy='20' r='3' fill='%23b91c1c' stroke='none'/%3E%3Cpolygon points='60,10 63,17 70,20 63,23 60,30 57,23 50,20 57,17'/%3E%3Cpolygon points='60,10 63,17 70,20 63,23 60,30 57,23 50,20 57,17' transform='rotate(45 60 20)'/%3E%3Ccircle cx='60' cy='20' r='3' fill='%230284c7' stroke='none'/%3E%3Cpolygon points='100,10 103,17 110,20 103,23 100,30 97,23 90,20 97,17'/%3E%3Cpolygon points='100,10 103,17 110,20 103,23 100,30 97,23 90,20 97,17' transform='rotate(45 100 20)'/%3E%3Ccircle cx='100' cy='20' r='3' fill='%23b91c1c' stroke='none'/%3E%3Cpolygon points='20,50 23,57 30,60 23,63 20,70 17,63 10,60 17,57'/%3E%3Cpolygon points='20,50 23,57 30,60 23,63 20,70 17,63 10,60 17,57' transform='rotate(45 20 60)'/%3E%3Ccircle cx='20' cy='60' r='3' fill='%230284c7' stroke='none'/%3E%3Cpolygon points='100,50 103,57 110,60 103,63 100,70 97,63 90,60 97,57'/%3E%3Cpolygon points='100,50 103,57 110,60 103,63 100,70 97,63 90,60 97,57' transform='rotate(45 100 60)'/%3E%3Ccircle cx='100' cy='60' r='3' fill='%230284c7' stroke='none'/%3E%3Cpolygon points='20,90 23,97 30,100 23,103 20,110 17,103 10,100 17,97'/%3E%3Cpolygon points='20,90 23,97 30,100 23,103 20,110 17,103 10,100 17,97' transform='rotate(45 20 100)'/%3E%3Ccircle cx='20' cy='100' r='3' fill='%23b91c1c' stroke='none'/%3E%3Cpolygon points='60,90 63,97 70,100 63,103 60,110 57,103 50,100 57,97'/%3E%3Cpolygon points='60,90 63,97 70,100 63,103 60,110 57,103 50,100 57,97' transform='rotate(45 60 100)'/%3E%3Ccircle cx='60' cy='100' r='3' fill='%230284c7' stroke='none'/%3E%3Cpolygon points='100,90 103,97 110,100 103,103 100,110 97,103 90,100 97,97'/%3E%3Cpolygon points='100,90 103,97 110,100 103,103 100,110 97,103 90,100 97,97' transform='rotate(45 100 100)'/%3E%3Ccircle cx='100' cy='100' r='3' fill='%23b91c1c' stroke='none'/%3E%3C/g%3E%3Cpath d='M28,20 Q40,12 52,20 M68,20 Q80,12 92,20 M28,100 Q40,92 52,100 M68,100 Q80,92 92,100 M20,28 Q12,40 20,52 M20,68 Q12,80 20,92 M100,28 Q92,40 100,52 M100,68 Q92,80 100,92' fill='none' stroke='%23047857' stroke-width='1'/%3E%3Cpath d='M28,20 Q40,28 52,20 M68,20 Q80,28 92,20 M28,100 Q40,108 52,100 M68,100 Q80,108 92,100 M20,28 Q28,40 20,52 M20,68 Q28,80 20,92 M100,28 Q108,40 100,52 M100,68 Q108,80 100,92' fill='none' stroke='%23d97706' stroke-width='0.75' stroke-dasharray='1,2'/%3E%3Cg fill='none' stroke-width='0'%3E%3Ccircle cx='40' cy='20' r='2' fill='%230284c7'/%3E%3Ccircle cx='80' cy='20' r='2' fill='%23b91c1c'/%3E%3Ccircle cx='40' cy='100' r='2' fill='%230284c7'/%3E%3Ccircle cx='80' cy='100' r='2' fill='%23b91c1c'/%3E%3Ccircle cx='20' cy='40' r='2' fill='%230284c7'/%3E%3Ccircle cx='20' cy='80' r='2' fill='%23b91c1c'/%3E%3Ccircle cx='100' cy='40' r='2' fill='%230284c7'/%3E%3Ccircle cx='100' cy='80' r='2' fill='%23b91c1c'/%3E%3C/g%3E%3C/svg%3E`;

  return (
    <div style={{ 
      background: 'var(--mushaf-bg)',
      transition: 'all 0.3s',
      borderStyle: 'solid',
      borderColor: 'transparent',
      borderWidth: isLeftPage ? '28px 8px 28px 28px' : '28px 28px 28px 8px',
      borderImageSource: `url("${borderSvg}")`,
      borderImageSlice: 40,
      borderImageWidth: isLeftPage ? '28px 0px 28px 28px' : '28px 28px 28px 0px',
      borderImageRepeat: 'repeat',
      borderRadius: '16px',
      boxShadow: '0 20px 45px rgba(2, 44, 34, 0.2), inset 0 0 30px rgba(4, 120, 87, 0.05)',
      paddingTop: '2rem',
      paddingBottom: '2rem',
      paddingLeft: isLeftPage ? '1.5rem' : '2.5rem',
      paddingRight: isLeftPage ? '2.5rem' : '1.5rem',
      position: 'relative',
      minHeight: '800px',
      display: 'flex',
      flexDirection: 'column'
    }}>
      {/* Ornate Frame Inner Line */}
      <div style={{
        position: 'absolute', top: '8px', bottom: '8px',
        left: '8px', right: '8px',
        border: '2px solid var(--mushaf-border)', opacity: 0.45, pointerEvents: 'none'
      }}></div>
      
      {/* Header (Surah Name, Juz) */}
      <div style={{ 
        display: 'flex', justifyContent: 'space-between', alignItems: 'center', 
        borderBottom: '2px solid var(--mushaf-border)', paddingBottom: '0.5rem', marginBottom: '1.5rem' 
      }}>
        <div style={{ 
          background: 'var(--mushaf-badge-bg)', padding: '0.25rem 1rem', borderRadius: '999px', 
          border: '1px solid var(--mushaf-border)', color: 'var(--mushaf-badge-text)', fontWeight: '700', fontSize: '0.9rem' 
        }}>
          JUZ {juzNumber}
        </div>
        <div style={{ 
          fontFamily: 'var(--font-arabic)', fontSize: '1.5rem', color: 'var(--mushaf-badge-text)', fontWeight: 'bold' 
        }}>
          سورة {surahNameArabic}
        </div>
        <div style={{ 
          background: 'var(--mushaf-badge-bg)', padding: '0.25rem 1rem', borderRadius: '999px', 
          border: '1px solid var(--mushaf-border)', color: 'var(--mushaf-badge-text)', fontWeight: '700', fontSize: '0.9rem' 
        }}>
          {pageNumber}
        </div>
      </div>

      {/* Bismillah */}
      {bismillahVisible && (
        <div style={{ 
          textAlign: 'center', fontFamily: 'var(--font-arabic)', fontSize: '2.5rem', 
          color: 'var(--mushaf-text)', marginBottom: '2rem', marginTop: '1rem'
        }}>
          بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ
        </div>
      )}

      {/* Ayahs Container (Continuous Flow) */}
      <div style={{ 
        direction: 'rtl',
        textAlign: 'justify',
        lineHeight: 2.2,
        padding: '0 0.5rem',
        flex: 1
      }}>
        {ayahs.map((ayah) => {
          const isFatihahBismillah = surahNumber === 1 && ayah.number === 1;
          
          const ayahContent = (
            <React.Fragment>
              <span style={{ 
                fontSize: '2.75rem', 
                color: 'var(--mushaf-text)', 
                lineHeight: '2.5',
                textDecoration: 'underline',
                textDecorationColor: 'var(--mushaf-line)', 
                textUnderlineOffset: '18px', 
                textDecorationThickness: '1px',
                textDecorationSkipInk: 'none' 
              }}>
                <TajweedText text={ayah.textTajweed || ayah.textArabic} />
              </span>
              <span style={{ 
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 0.5rem',
                width: '40px',
                height: '40px',
                background: 'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 512 512\'%3E%3Cpath fill=\'%23d97706\' d=\'M256 0c141.4 0 256 114.6 256 256S397.4 512 256 512 0 397.4 0 256 114.6 0 256 0zm0 464c114.9 0 208-93.1 208-208S370.9 48 256 48 48 141.1 48 256s93.1 208 208 208z\'/%3E%3C/svg%3E") no-repeat center',
                backgroundSize: 'contain',
                color: '#d97706',
                fontSize: '1rem',
                fontFamily: 'var(--font-sans)',
                fontWeight: '700',
                verticalAlign: 'middle',
                paddingTop: '2px'
              }}>
                {ayah.number}
              </span>
            </React.Fragment>
          );

          if (isFatihahBismillah) {
            return (
              <div key={ayah.id} style={{ textAlign: 'center', marginBottom: '2rem', marginTop: '1rem', direction: 'rtl' }}>
                {ayahContent}
              </div>
            );
          }

          return (
            <React.Fragment key={ayah.id}>
              {ayahContent}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
}
