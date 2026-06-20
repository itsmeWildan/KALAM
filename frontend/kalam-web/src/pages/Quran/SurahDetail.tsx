import React, { useEffect, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { apiClient } from '../../api/client';
import type { SurahDetail } from '../../core/domain/models/Quran';
import { useParams, Link, useNavigate, useLocation } from 'react-router-dom';
import { ArrowLeft, ChevronLeft, ChevronRight, BookOpen, GraduationCap } from 'lucide-react';
import MushafPage from '../../components/Quran/MushafPage';
import LearningMode from '../../components/Quran/LearningMode';
import TranslationPanel from '../../components/Quran/TranslationPanel';
import TajweedLegend from '../../components/Quran/TajweedLegend';
import TanyaAIKalam from '../../components/AI/TanyaAIKalam';

const fetchSurahDetail = async (id: number): Promise<SurahDetail> => {
  const { data } = await apiClient.get(`/quran/surahs/${id}`);
  return data;
};

export default function SurahDetailView() {
  const { id } = useParams<{ id: string }>();
  const surahNumber = parseInt(id || '1', 10);
  
  const [currentPage, setCurrentPage] = useState<number | null>(null);
  const [isLearningMode, setIsLearningMode] = useState<boolean>(() => {
    return localStorage.getItem('kalam_reading_mode') === 'learn';
  });
  const navigate = useNavigate();
  const location = useLocation();

  const toggleMode = () => {
    setIsLearningMode(prev => {
      const next = !prev;
      localStorage.setItem('kalam_reading_mode', next ? 'learn' : 'mushaf');
      return next;
    });
  };

  useEffect(() => {
    if (id) {
      localStorage.setItem('lastReadSurah', id);
      setCurrentPage(null); // Reset page on surah change
    }
  }, [id]);

  const { data: surah, isLoading, error } = useQuery({
    queryKey: ['surah', surahNumber],
    queryFn: () => fetchSurahDetail(surahNumber),
  });

  // Initialize currentPage when surah data loads
  useEffect(() => {
    if (surah && surah.ayahs.length > 0 && currentPage === null) {
      const pages = Array.from(new Set(surah.ayahs.map(a => a.pageNumber))).sort((a, b) => a - b);
      if ((location.state as any)?.goToLastPage) {
        setCurrentPage(pages[pages.length - 1]);
        // Clear state to avoid sticking
        window.history.replaceState({}, document.title);
      } else {
        setCurrentPage(pages[0]);
      }
    }
  }, [surah, currentPage, location.state]);

  if (isLoading) {
    return (
      <div className="container" style={{ paddingTop: '4rem', textAlign: 'center' }}>
        <div className="animate-pulse" style={{ color: 'var(--text-secondary)' }}>Memuat Mushaf...</div>
      </div>
    );
  }

  if (error || !surah) {
    return (
      <div className="container" style={{ paddingTop: '4rem', textAlign: 'center', color: '#ef4444' }}>
        Gagal memuat surah. Pastikan nomor surah benar.
      </div>
    );
  }

  // Get distinct pages in this surah
  const pages = Array.from(new Set(surah.ayahs.map(a => a.pageNumber))).sort((a, b) => a - b);
  const displayPage = currentPage || pages[0];
  
  // Filter ayahs for the current page
  const ayahsOnPage = surah.ayahs.filter(a => a.pageNumber === displayPage);
  
  // Determine if bismillah should be shown (first page of surah, except for Fatiha and Tawbah)
  const isFirstAyahOnPage = ayahsOnPage.some(a => a.number === 1);
  const bismillahVisible = isFirstAyahOnPage && surah.number !== 1 && surah.number !== 9;

  const handlePrevPage = () => {
    const currentIndex = pages.indexOf(displayPage);
    if (currentIndex > 0) {
      setCurrentPage(pages[currentIndex - 1]);
    } else if (surah.number > 1) {
      navigate(`/quran/${surah.number - 1}`, { state: { goToLastPage: true } });
    }
  };

  const handleNextPage = () => {
    const currentIndex = pages.indexOf(displayPage);
    if (currentIndex < pages.length - 1) {
      setCurrentPage(pages[currentIndex + 1]);
    } else if (surah.number < 114) {
      navigate(`/quran/${surah.number + 1}`);
    }
  };

  return (
    <div style={{ padding: '2rem 1.5rem', paddingBottom: '6rem', maxWidth: '1600px', margin: '0 auto' }}>
      
      {/* Top Bar */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
        <Link to="/quran" style={{ 
          display: 'inline-flex', alignItems: 'center', gap: '0.5rem', 
          color: 'var(--text-secondary)', textDecoration: 'none', fontWeight: '500' 
        }}>
          <ArrowLeft size={20} /> Kembali ke Daftar Surah
        </Link>

        <div style={{ textAlign: 'center' }}>
          <h1 style={{ fontSize: '1.5rem', fontWeight: '700', color: 'var(--text-primary)', margin: 0 }}>{surah.nameLatin}</h1>
          <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
            {surah.nameTranslation} • {surah.ayahCount} Ayat
          </div>
        </div>

        {/* Mode Toggle */}
        <div style={{
          display: 'flex', background: 'var(--glass-bg)',
          border: '1px solid var(--glass-border)', borderRadius: '999px', padding: '4px',
        }}>
          <button
            onClick={() => { if (isLearningMode) toggleMode(); }}
            style={{
              display: 'flex', alignItems: 'center', gap: '0.4rem',
              padding: '0.45rem 1rem', borderRadius: '999px', border: 'none',
              background: !isLearningMode ? 'var(--gradient-primary)' : 'transparent',
              color: !isLearningMode ? 'white' : 'var(--text-secondary)',
              fontWeight: '600', fontSize: '0.82rem', cursor: 'pointer',
              transition: 'all 0.2s',
            }}
          >
            <BookOpen size={14} /> Mushaf
          </button>
          <button
            onClick={() => { if (!isLearningMode) toggleMode(); }}
            style={{
              display: 'flex', alignItems: 'center', gap: '0.4rem',
              padding: '0.45rem 1rem', borderRadius: '999px', border: 'none',
              background: isLearningMode ? 'var(--gradient-primary)' : 'transparent',
              color: isLearningMode ? 'white' : 'var(--text-secondary)',
              fontWeight: '600', fontSize: '0.82rem', cursor: 'pointer',
              transition: 'all 0.2s',
            }}
          >
            <GraduationCap size={14} /> Belajar
          </button>
        </div>
      </div>

      {/* Info banner mode belajar */}
      {isLearningMode && (
        <div style={{
          background: 'linear-gradient(135deg, rgba(4,120,87,0.08) 0%, rgba(16,185,129,0.04) 100%)',
          border: '1px solid rgba(4,120,87,0.2)',
          borderRadius: '12px', padding: '0.75rem 1.25rem',
          marginBottom: '1.5rem', fontSize: '0.85rem',
          color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '0.75rem',
        }}>
          <span style={{ fontSize: '1.25rem' }}>📖</span>
          <span>
            <strong style={{ color: 'var(--accent-emerald)' }}>Mode Belajar aktif</strong> — Setiap kata Arab ditampilkan bersama transliterasi Latin dan artinya.
            Hover kata untuk highlight. Klik <strong>Mushaf</strong> untuk tampilan Al-Quran standar.
          </span>
        </div>
      )}

      {/* 3-Column Layout */}
      <div className="quran-grid">
        
        {/* Left Column: Translation (Red Box context) */}
        <div className="animate-fade-in-up delay-100">
          <TranslationPanel ayahs={ayahsOnPage} />
        </div>

        {/* Center Column: Mushaf Layout with Pagination Controls */}
        <div className="animate-fade-in-up" style={{ zIndex: 10, display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          
          {/* Pagination Top */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <button 
              onClick={handlePrevPage}
              disabled={pages.indexOf(displayPage) === 0 && surah.number === 1}
              style={{
                display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.5rem 1rem',
                background: 'var(--glass-bg)', border: '1px solid var(--glass-border)',
                borderRadius: '999px', color: 'var(--text-primary)', cursor: 'pointer',
                opacity: (pages.indexOf(displayPage) === 0 && surah.number === 1) ? 0.5 : 1
              }}
            >
              <ChevronLeft size={16} /> Sebelumnya
            </button>
            <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', fontWeight: '500' }}>
              Halaman {displayPage} dari {pages[pages.length - 1]}
            </div>
            <button 
              onClick={handleNextPage}
              disabled={pages.indexOf(displayPage) === pages.length - 1 && surah.number === 114}
              style={{
                display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.5rem 1rem',
                background: 'var(--glass-bg)', border: '1px solid var(--glass-border)',
                borderRadius: '999px', color: 'var(--text-primary)', cursor: 'pointer',
                opacity: (pages.indexOf(displayPage) === pages.length - 1 && surah.number === 114) ? 0.5 : 1
              }}
            >
              Selanjutnya <ChevronRight size={16} />
            </button>
          </div>

          {isLearningMode ? (
            <LearningMode
              surahNumber={surah.number}
              surahNameArabic={surah.nameArabic}
              surahNameLatin={surah.nameLatin}
              juzNumber={ayahsOnPage[0]?.juzNumber || surah.juzStart || 1}
              pageNumber={displayPage}
              ayahsOnPage={ayahsOnPage}
              bismillahVisible={bismillahVisible}
            />
          ) : (
            <MushafPage
              surahNameArabic={surah.nameArabic}
              surahNumber={surah.number}
              juzNumber={ayahsOnPage[0]?.juzNumber || surah.juzStart || 1}
              pageNumber={displayPage}
              ayahs={ayahsOnPage}
              bismillahVisible={bismillahVisible}
            />
          )}
        </div>

        {/* Right Column: Legend (Blue) & AI (Yellow) */}
        <div className="animate-fade-in-up delay-200" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          
          {/* Blue Box Equivalent */}
          <TajweedLegend />
          
          {/* Yellow Box Equivalent */}
          <TanyaAIKalam
            surahName={`${surah.nameLatin} (${surah.nameArabic})`}
            contextAyah={ayahsOnPage[0]?.textArabic}
          />
          
        </div>

      </div>
    </div>
  );
}
