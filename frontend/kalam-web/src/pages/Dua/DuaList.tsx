import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { apiClient } from '../../api/client';
import { BookOpen } from 'lucide-react';

interface DuaDto {
  id: number;
  categoryId: number;
  title: string;
  arabic: string;
  latin: string;
  translation: string;
  source?: string;
  benefits?: string;
}

const fetchDuas = async (): Promise<DuaDto[]> => {
  const { data } = await apiClient.get('/dua');
  return data;
};

export default function DuaList() {
  const { data: duas, isLoading, error } = useQuery({
    queryKey: ['duas'],
    queryFn: fetchDuas,
  });

  if (isLoading) {
    return (
      <div className="container" style={{ paddingTop: '4rem', textAlign: 'center' }}>
        <div className="animate-pulse" style={{ color: 'var(--text-secondary)' }}>Memuat kumpulan doa...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container" style={{ paddingTop: '4rem', textAlign: 'center', color: '#ef4444' }}>
        Gagal memuat kumpulan doa. Silakan coba lagi.
      </div>
    );
  }

  return (
    <div className="container" style={{ paddingTop: '4rem', paddingBottom: '6rem' }}>
      <div style={{ textAlign: 'center', marginBottom: '4rem' }} className="animate-fade-in-up">
        <h1 style={{ fontSize: '2.5rem', fontWeight: '800', marginBottom: '1rem', letterSpacing: '-0.02em' }}>
          Doa <span className="text-gradient">Harian</span>
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1.125rem', maxWidth: '600px', margin: '0 auto' }}>
          Kumpulan doa sehari-hari bersumber dari Al-Quran dan Hadist yang sahih.
        </p>
      </div>

      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', 
        gap: '1.5rem' 
      }}>
        {duas?.map((dua, index) => (
          <div 
            key={dua.id} 
            className={`glass-card animate-fade-in-up delay-${(index % 3 + 1) * 100}`}
            style={{ display: 'flex', flexDirection: 'column', padding: '2rem' }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
              <div style={{ 
                width: '40px', height: '40px', borderRadius: '12px',
                background: 'rgba(16, 185, 129, 0.1)', color: 'var(--accent-emerald)',
                display: 'flex', alignItems: 'center', justifyContent: 'center'
              }}>
                <BookOpen size={20} />
              </div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: '600', color: 'var(--text-primary)' }}>
                {dua.title}
              </h3>
            </div>

            <div style={{ 
              fontFamily: 'var(--font-arabic)', 
              fontSize: '1.75rem', 
              lineHeight: 2, 
              textAlign: 'right', 
              color: 'var(--text-primary)',
              marginBottom: '1rem',
              direction: 'rtl'
            }}>
              {dua.arabic}
            </div>

            <div style={{ color: 'var(--text-secondary)', fontSize: '1rem', fontStyle: 'italic', marginBottom: '1rem', lineHeight: 1.6 }}>
              {dua.latin}
            </div>

            <div style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.6, flexGrow: 1 }}>
              {dua.translation}
            </div>

            {dua.source && (
              <div style={{ 
                marginTop: '1.5rem', paddingTop: '1rem', borderTop: '1px solid var(--glass-border)',
                fontSize: '0.875rem', color: 'var(--text-tertiary)', fontWeight: '500'
              }}>
                Sumber: {dua.source}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
