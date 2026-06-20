import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { apiClient } from '../../api/client';
import { BookMarked, Book, ArrowLeft } from 'lucide-react';

interface HadithBook {
  name: string;
  id: string;
  available: number;
}

interface Hadith {
  number: number;
  arab: string;
  id: string;
}

interface HadithCollection {
  name: string;
  id: string;
  available: number;
  requested: number;
  hadiths: Hadith[];
}

const fetchBooks = async (): Promise<HadithBook[]> => {
  const { data } = await apiClient.get('/hadith/books');
  return data;
};

const fetchHadiths = async (bookId: string): Promise<HadithCollection> => {
  const { data } = await apiClient.get(`/hadith/books/${bookId}?start=1&end=20`);
  return data;
};

export default function HadithList() {
  const [selectedBook, setSelectedBook] = useState<string | null>(null);

  const { data: books, isLoading: loadingBooks } = useQuery({
    queryKey: ['hadith-books'],
    queryFn: fetchBooks,
  });

  const { data: collection, isLoading: loadingHadiths } = useQuery({
    queryKey: ['hadiths', selectedBook],
    queryFn: () => fetchHadiths(selectedBook!),
    enabled: !!selectedBook,
  });

  if (loadingBooks) {
    return (
      <div className="container" style={{ paddingTop: '4rem', textAlign: 'center' }}>
        <div className="animate-pulse" style={{ color: 'var(--text-secondary)' }}>Memuat kumpulan hadist...</div>
      </div>
    );
  }

  return (
    <div className="container" style={{ paddingTop: '4rem', paddingBottom: '6rem' }}>
      
      {!selectedBook ? (
        <>
          <div style={{ textAlign: 'center', marginBottom: '4rem' }} className="animate-fade-in-up">
            <h1 style={{ fontSize: '2.5rem', fontWeight: '800', marginBottom: '1rem', letterSpacing: '-0.02em' }}>
              Kumpulan <span className="text-gradient">Hadist</span>
            </h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: '1.125rem', maxWidth: '600px', margin: '0 auto' }}>
              Pilih kitab referensi hadist yang diyakini keshahihannya.
            </p>
          </div>

          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', 
            gap: '1.5rem' 
          }}>
            {books?.map((book, index) => (
              <div 
                key={book.id} 
                className={`glass-card hover-card animate-fade-in-up delay-${(index % 3 + 1) * 100}`}
                onClick={() => setSelectedBook(book.id)}
                style={{ 
                  display: 'flex', alignItems: 'center', padding: '1.5rem', cursor: 'pointer',
                  border: '1px solid var(--glass-border)'
                }}
              >
                <div style={{ 
                  width: '50px', height: '50px', borderRadius: '12px',
                  background: 'rgba(16, 185, 129, 0.1)', color: 'var(--accent-emerald)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  marginRight: '1rem'
                }}>
                  <BookMarked size={24} />
                </div>
                <div style={{ flexGrow: 1 }}>
                  <h3 style={{ fontSize: '1.125rem', fontWeight: '600', color: 'var(--text-primary)', marginBottom: '0.25rem' }}>
                    HR. {book.name}
                  </h3>
                  <p style={{ fontSize: '0.875rem', color: 'var(--text-tertiary)' }}>
                    {book.available} Hadist
                  </p>
                </div>
              </div>
            ))}
          </div>
        </>
      ) : (
        <>
          <div className="animate-fade-in-up" style={{ marginBottom: '2rem' }}>
            <button 
              onClick={() => setSelectedBook(null)}
              style={{ 
                display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
                background: 'transparent', border: 'none', color: 'var(--text-secondary)',
                cursor: 'pointer', fontSize: '1rem', fontWeight: '500', padding: 0
              }}
            >
              <ArrowLeft size={20} /> Kembali ke Daftar Kitab
            </button>
            <div style={{ marginTop: '1.5rem' }}>
              <h1 style={{ fontSize: '2rem', fontWeight: '800', marginBottom: '0.5rem', color: 'var(--text-primary)' }}>
                HR. {collection?.name || books?.find(b => b.id === selectedBook)?.name}
              </h1>
              <p style={{ color: 'var(--text-secondary)' }}>
                Menampilkan 20 hadist pertama dari total {books?.find(b => b.id === selectedBook)?.available} hadist
              </p>
            </div>
          </div>

          {loadingHadiths ? (
            <div style={{ textAlign: 'center', padding: '3rem 0', color: 'var(--text-secondary)' }} className="animate-pulse">
              Memuat hadist...
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
              {collection?.hadiths.map((hadith, index) => (
                <div 
                  key={hadith.number}
                  className={`glass-card animate-fade-in-up delay-${(index % 3 + 1) * 100}`}
                  style={{ padding: '2rem' }}
                >
                  <div style={{ 
                    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                    marginBottom: '1.5rem', borderBottom: '1px solid var(--glass-border)', paddingBottom: '1rem'
                  }}>
                    <div style={{ 
                      display: 'flex', alignItems: 'center', gap: '0.5rem',
                      color: 'var(--accent-emerald)', fontWeight: '600'
                    }}>
                      <Book size={18} />
                      <span>Hadist No. {hadith.number}</span>
                    </div>
                  </div>

                  <div style={{ 
                    fontFamily: 'var(--font-arabic)', 
                    fontSize: '1.75rem', 
                    lineHeight: 2, 
                    textAlign: 'right', 
                    color: 'var(--text-primary)',
                    marginBottom: '1.5rem',
                    direction: 'rtl'
                  }}>
                    {hadith.arab}
                  </div>

                  <div style={{ color: 'var(--text-secondary)', fontSize: '1.05rem', lineHeight: 1.7 }}>
                    {hadith.id}
                  </div>
                </div>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}
