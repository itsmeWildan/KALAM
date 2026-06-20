import { useQuery } from '@tanstack/react-query';
import { apiClient } from '../../api/client';
import type { SurahListItem } from '../../core/domain/models/Quran';
import { BookOpen, Search } from 'lucide-react';
import { Link } from 'react-router-dom';

const fetchSurahs = async (): Promise<SurahListItem[]> => {
  const { data } = await apiClient.get('/quran/surahs');
  return data;
};

export default function SurahList() {
  const { data: surahs, isLoading, error } = useQuery({
    queryKey: ['surahs'],
    queryFn: fetchSurahs,
  });

  if (isLoading) {
    return (
      <div className="container" style={{ paddingTop: '8rem', textAlign: 'center' }}>
        <div className="animate-fade-in-up" style={{ color: 'var(--accent-emerald)' }}>
          Memuat data Al-Quran...
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container" style={{ paddingTop: '8rem', textAlign: 'center', color: '#ef4444' }}>
        Gagal memuat data Al-Quran. Pastikan Backend berjalan.
      </div>
    );
  }

  return (
    <div className="container" style={{ paddingTop: '8rem', paddingBottom: '6rem' }}>
      <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
        <h1 style={{ fontSize: '3rem', fontWeight: '800', marginBottom: '1rem', letterSpacing: '-0.02em' }}>
          Daftar <span className="text-gradient">Surah</span>
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1.125rem', maxWidth: '600px', margin: '0 auto' }}>
          Jelajahi 114 Surah dalam Al-Quran dengan terjemahan dan audio tilawah.
        </p>
      </div>

      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', 
        gap: '1.5rem' 
      }}>
        {surahs?.map((surah, index) => (
          <Link 
            to={`/quran/${surah.number}`} 
            key={surah.id} 
            className="glass-card animate-fade-in-up"
            style={{ 
              textDecoration: 'none', 
              display: 'flex', 
              alignItems: 'center', 
              gap: '1.5rem',
              padding: '1.5rem',
              animationDelay: `${Math.min(index * 0.05, 0.5)}s`
            }}
          >
            <div style={{ 
              width: '48px', height: '48px', 
              borderRadius: '12px', 
              background: 'rgba(16,185,129,0.1)', 
              color: 'var(--accent-emerald)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontWeight: '700', fontSize: '1.125rem'
            }}>
              {surah.number}
            </div>
            
            <div style={{ flex: 1 }}>
              <h3 style={{ fontSize: '1.125rem', fontWeight: '700', color: 'var(--text-primary)', marginBottom: '0.25rem' }}>
                {surah.nameLatin}
              </h3>
              <p style={{ color: 'var(--text-tertiary)', fontSize: '0.875rem' }}>
                {surah.nameTranslation} • {surah.ayahCount} Ayat
              </p>
            </div>

            <div style={{ 
              fontFamily: 'var(--font-arabic)', 
              fontSize: '1.5rem', 
              color: 'var(--accent-emerald)',
              fontWeight: '700'
            }}>
              {surah.nameArabic}
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
