import React, { useState } from 'react';
import { BookOpen, Moon, HeartHandshake, Sparkles, ArrowRight, Send } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Home() {
  const navigate = useNavigate();
  const [aiQuery, setAiQuery] = useState('');

  const handleStartReading = () => {
    const lastSurah = localStorage.getItem('lastReadSurah') || '1';
    navigate(`/quran/${lastSurah}`);
  };

  const handleTanyaAI = () => {
    document.getElementById('ai-input')?.focus();
  };

  const handleAiSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!aiQuery.trim()) return;
    // Navigate ke halaman AI khusus dengan query
    navigate(`/ai?q=${encodeURIComponent(aiQuery.trim())}`);
  };



  return (
    <div className="container" style={{ paddingTop: '8rem', paddingBottom: '6rem' }}>
      
      {/* Hero Section */}
      <section className="animate-fade-in-up" style={{ textAlign: 'center', marginBottom: '8rem', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        
        {/* Floating Badge */}
        <div style={{ 
          display: 'inline-flex', 
          alignItems: 'center',
          gap: '0.5rem',
          padding: '0.5rem 1.25rem', 
          background: 'var(--glass-bg)', 
          border: '1px solid var(--glass-border)',
          color: 'var(--text-primary)', 
          borderRadius: '999px', 
          marginBottom: '2rem', 
          fontSize: '0.875rem', 
          fontWeight: '500',
          boxShadow: '0 4px 20px rgba(0,0,0,0.2)',
          backdropFilter: 'blur(10px)'
        }}>
          <Sparkles size={16} className="text-gold" style={{ color: 'var(--accent-gold)' }} />
          Kini dilengkapi dengan AI Companion
        </div>

        {/* Huge Hero Headline */}
        <h1 style={{ 
          fontSize: 'clamp(3rem, 6vw, 5rem)', 
          fontWeight: '800', 
          lineHeight: 1.1, 
          letterSpacing: '-0.03em',
          marginBottom: '1.5rem',
          maxWidth: '900px'
        }}>
          Temukan Kedamaian dalam <br />
          <span className="text-gradient">Setiap Ayat</span> dan <span className="text-gradient-gold">Doa</span>
        </h1>

        {/* Subtitle */}
        <p style={{ 
          fontSize: 'clamp(1.125rem, 2vw, 1.25rem)', 
          color: 'var(--text-secondary)', 
          maxWidth: '640px', 
          margin: '0 auto 3rem',
          lineHeight: 1.6
        }}>
          Platform belajar Islam generasi baru yang mengintegrasikan Al-Quran, Hadist, dan kumpulan Doa dengan kecerdasan buatan untuk bimbingan personal Anda.
        </p>

        {/* Action Buttons */}
        <div style={{ display: 'flex', gap: '1.25rem', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '2.5rem' }}>
          <button 
            onClick={handleStartReading}
            className="btn-primary" 
            style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}
          >
            Mulai Membaca <ArrowRight size={20} />
          </button>
          <button 
            className="btn-secondary"
            onClick={handleTanyaAI}
          >
            Tanya AI Kalam
          </button>
        </div>

        {/* AI Input Field */}
        <form 
          onSubmit={handleAiSubmit}
          className="glass-card animate-fade-in-up delay-100" 
          style={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: '1rem', 
            padding: '0.75rem 1rem 0.75rem 1.5rem', 
            borderRadius: '999px',
            width: '100%',
            maxWidth: '600px',
            margin: '0 auto'
          }}
        >
          <Sparkles size={24} style={{ color: 'var(--accent-teal)' }} />
          <input 
            id="ai-input"
            type="text" 
            value={aiQuery}
            onChange={(e) => setAiQuery(e.target.value)}
            placeholder="Lagi sedih nih... cariin ayat penyejuk hati dong" 
            style={{ 
              flex: 1, 
              background: 'transparent', 
              border: 'none', 
              color: 'var(--text-primary)', 
              fontSize: '1.125rem',
              outline: 'none',
              fontFamily: 'inherit'
            }} 
          />
          <button 
            type="submit"
            style={{ 
              background: 'var(--gradient-primary)', 
              border: 'none', 
              width: '48px', height: '48px', 
              borderRadius: '50%', 
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: 'white', cursor: 'pointer', transition: 'transform 0.2s', flexShrink: 0,
            }}
            onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
            onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
          >
            <Send size={20} style={{ marginLeft: '2px' }} />
          </button>
        </form>
      </section>

      {/* Features Grid */}
      <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2rem' }}>
        
        {/* Feature 1 */}
        <div className="glass-card animate-fade-in-up delay-100">
          <div style={{ 
            width: '56px', height: '56px', borderRadius: '16px', 
            background: 'linear-gradient(135deg, rgba(16,185,129,0.2) 0%, rgba(16,185,129,0.05) 100%)', 
            border: '1px solid rgba(16,185,129,0.2)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', 
            marginBottom: '2rem',
            boxShadow: '0 8px 16px rgba(16,185,129,0.1)'
          }}>
            <BookOpen size={28} style={{ color: 'var(--accent-emerald)' }} />
          </div>
          <h3 style={{ fontSize: '1.5rem', fontWeight: '700', marginBottom: '1rem', letterSpacing: '-0.02em' }}>Al-Quran & Tajwid</h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem', lineHeight: 1.6 }}>
            Baca Al-Quran dengan desain tipografi yang memanjakan mata. Dilengkapi terjemahan, audio tilawah, dan panduan tajwid interaktif.
          </p>
        </div>

        {/* Feature 2 */}
        <div className="glass-card animate-fade-in-up delay-200">
          <div style={{ 
            width: '56px', height: '56px', borderRadius: '16px', 
            background: 'linear-gradient(135deg, rgba(251,191,36,0.2) 0%, rgba(251,191,36,0.05) 100%)', 
            border: '1px solid rgba(251,191,36,0.2)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', 
            marginBottom: '2rem',
            boxShadow: '0 8px 16px rgba(251,191,36,0.1)'
          }}>
            <Moon size={28} style={{ color: 'var(--accent-gold)' }} />
          </div>
          <h3 style={{ fontSize: '1.5rem', fontWeight: '700', marginBottom: '1rem', letterSpacing: '-0.02em' }}>Kumpulan Hadist</h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem', lineHeight: 1.6 }}>
            Eksplorasi ribuan hadist dari berbagai perawi tepercaya. Pahami sanad, matan, dan syarah secara mendalam dan terstruktur.
          </p>
        </div>

        {/* Feature 3 */}
        <div className="glass-card animate-fade-in-up delay-300">
          <div style={{ 
            width: '56px', height: '56px', borderRadius: '16px', 
            background: 'linear-gradient(135deg, rgba(20,184,166,0.2) 0%, rgba(20,184,166,0.05) 100%)', 
            border: '1px solid rgba(20,184,166,0.2)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', 
            marginBottom: '2rem',
            boxShadow: '0 8px 16px rgba(20,184,166,0.1)'
          }}>
            <HeartHandshake size={28} style={{ color: 'var(--accent-teal)' }} />
          </div>
          <h3 style={{ fontSize: '1.5rem', fontWeight: '700', marginBottom: '1rem', letterSpacing: '-0.02em' }}>Doa Harian & AI</h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem', lineHeight: 1.6 }}>
            Temukan doa yang tepat untuk setiap momen kehidupan. Sampaikan keluh kesah Anda, dan AI Companion akan memberikan ayat penyejuk hati.
          </p>
        </div>

      </section>

    </div>
  );
}
