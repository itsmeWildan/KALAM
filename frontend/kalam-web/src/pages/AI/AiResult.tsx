import React, { useEffect, useRef, useState } from 'react';
import { useSearchParams, useNavigate, Link } from 'react-router-dom';
import { Sparkles, Loader2, BookOpen, ArrowLeft, Send, ChevronRight, Bot, User } from 'lucide-react';
import { apiClient } from '../../api/client';

interface Recommendation {
  type: 'surah' | 'hadith' | 'doa';
  referenceId: number;
  title: string;
  preview: string;
  relevanceScore: number;
}

interface AiMessage {
  role: 'user' | 'ai';
  content: string;
  recommendations?: Recommendation[];
}

interface Ayah {
  id: number;
  number: number;
  numberInQuran: number;
  textArabic: string;
  textLatin: string;
  translationId: string;
  pageNumber: number;
  juzNumber: number;
}

interface SurahData {
  id: number;
  number: number;
  nameArabic: string;
  nameLatin: string;
  nameTranslation: string;
  revelationType: string;
  ayahCount: number;
  ayahs: Ayah[];
}

export default function AiResult() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const initialQuery = searchParams.get('q') || '';

  const [messages, setMessages] = useState<AiMessage[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [conversationId, setConversationId] = useState<string | null>(null);
  const [surahData, setSurahData] = useState<SurahData | null>(null);
  const [surahLoading, setSurahLoading] = useState(false);
  const [showAllAyahs, setShowAllAyahs] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const guestId = React.useMemo(() => {
    const stored = localStorage.getItem('kalam_guest_id');
    if (stored) return stored;
    const id = crypto.randomUUID();
    localStorage.setItem('kalam_guest_id', id);
    return id;
  }, []);

  const sendMessage = async (text: string) => {
    if (!text.trim() || isLoading) return;

    setMessages(prev => [...prev, { role: 'user', content: text }]);
    setInput('');
    setIsLoading(true);
    setSurahData(null);

    try {
      const response = await apiClient.post('/ai/chat', {
        message: text,
        conversationId,
        userId: guestId,
      });

      const data = response.data;
      if (!conversationId) setConversationId(data.conversationId);

      const aiMsg: AiMessage = {
        role: 'ai',
        content: data.assistantMessage,
        recommendations: data.recommendations,
      };
      setMessages(prev => [...prev, aiMsg]);

      // Auto-fetch surah jika ada rekomendasi surah
      const surahRec = data.recommendations?.find((r: Recommendation) => r.type === 'surah' && r.referenceId > 0);
      if (surahRec) {
        fetchSurah(surahRec.referenceId);
      }
    } catch {
      setMessages(prev => [...prev, {
        role: 'ai',
        content: '⚠️ Maaf, terjadi kesalahan koneksi. Pastikan server backend berjalan.',
      }]);
    } finally {
      setIsLoading(false);
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  };

  const fetchSurah = async (surahNumber: number) => {
    setSurahLoading(true);
    setShowAllAyahs(false);
    try {
      const response = await apiClient.get(`/quran/surahs/${surahNumber}`);
      setSurahData(response.data);
    } catch {
      console.error('Gagal memuat surah');
    } finally {
      setSurahLoading(false);
    }
  };

  // Kirim initial query dari home page
  useEffect(() => {
    if (initialQuery) {
      sendMessage(initialQuery);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, surahData]);

  const displayedAyahs = surahData
    ? (showAllAyahs ? surahData.ayahs : surahData.ayahs.slice(0, 5))
    : [];

  return (
    <div style={{ minHeight: '100vh', paddingTop: '5rem', paddingBottom: '4rem' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '0 1.5rem' }}>

        {/* Back button */}
        <div style={{ marginBottom: '1.5rem' }}>
          <button
            onClick={() => navigate('/')}
            style={{
              display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
              color: 'var(--text-secondary)', background: 'none', border: 'none',
              cursor: 'pointer', fontSize: '0.9rem', padding: '0.5rem 0',
            }}
          >
            <ArrowLeft size={16} /> Kembali ke Beranda
          </button>
        </div>

        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '2rem' }}>
          <div style={{
            width: '44px', height: '44px', borderRadius: '12px',
            background: 'var(--gradient-primary)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <Sparkles size={22} color="white" />
          </div>
          <div>
            <h1 style={{ fontSize: '1.5rem', fontWeight: '700', color: 'var(--text-primary)', margin: 0 }}>
              Kalam AI
            </h1>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', margin: 0 }}>
              Asisten Islam Anda — Powered by Llama 3.3 70B
            </p>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: surahData ? '1fr 1fr' : '1fr', gap: '2rem', alignItems: 'start' }}>

          {/* LEFT: Chat Panel */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>

            {/* Messages */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              {messages.map((msg, idx) => (
                <div key={idx} style={{
                  display: 'flex', gap: '0.75rem',
                  flexDirection: msg.role === 'user' ? 'row-reverse' : 'row',
                  alignItems: 'flex-start',
                }}>
                  {/* Avatar */}
                  <div style={{
                    width: '36px', height: '36px', borderRadius: '50%', flexShrink: 0,
                    background: msg.role === 'user' ? 'var(--accent-emerald)' : 'var(--gradient-primary)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>
                    {msg.role === 'user' ? <User size={16} color="white" /> : <Bot size={16} color="white" />}
                  </div>

                  <div style={{ maxWidth: '85%' }}>
                    {/* Bubble */}
                    <div className="glass-card" style={{
                      padding: '1rem 1.25rem',
                      borderRadius: msg.role === 'user' ? '1rem 0 1rem 1rem' : '0 1rem 1rem 1rem',
                      background: msg.role === 'user' ? 'var(--accent-emerald)' : undefined,
                      color: msg.role === 'user' ? 'white' : 'var(--text-primary)',
                      border: msg.role === 'user' ? 'none' : undefined,
                      fontSize: '0.925rem', lineHeight: 1.7,
                      whiteSpace: 'pre-wrap',
                    }}>
                      {msg.content}
                    </div>

                    {/* Recommendation chips */}
                    {msg.recommendations && msg.recommendations.length > 0 && (
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginTop: '0.75rem' }}>
                        {msg.recommendations.map((rec, ri) => (
                          <button
                            key={ri}
                            onClick={() => rec.type === 'surah' && rec.referenceId > 0 && fetchSurah(rec.referenceId)}
                            style={{
                              display: 'flex', alignItems: 'center', gap: '0.4rem',
                              padding: '0.4rem 0.875rem',
                              background: 'var(--glass-bg)',
                              border: '1px solid var(--accent-emerald)',
                              borderRadius: '999px',
                              color: 'var(--accent-emerald)',
                              fontSize: '0.8rem', fontWeight: '600',
                              cursor: 'pointer', transition: 'all 0.2s',
                            }}
                          >
                            <BookOpen size={13} />
                            {rec.type === 'surah' ? `Baca ${rec.title}` : rec.title}
                            <ChevronRight size={12} />
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}

              {isLoading && (
                <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
                  <div style={{
                    width: '36px', height: '36px', borderRadius: '50%',
                    background: 'var(--gradient-primary)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                  }}>
                    <Loader2 size={16} color="white" className="animate-spin" />
                  </div>
                  <div className="glass-card" style={{
                    padding: '0.875rem 1.25rem', borderRadius: '0 1rem 1rem 1rem',
                    color: 'var(--text-secondary)', fontSize: '0.9rem',
                    display: 'flex', alignItems: 'center', gap: '0.5rem',
                  }}>
                    <Loader2 size={14} className="animate-spin" /> Sedang berpikir...
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <form
              onSubmit={e => { e.preventDefault(); sendMessage(input); }}
              className="glass-card"
              style={{
                display: 'flex', alignItems: 'center', gap: '0.75rem',
                padding: '0.75rem 0.75rem 0.75rem 1.25rem',
                borderRadius: '999px', marginTop: '0.5rem',
              }}
            >
              <Sparkles size={18} style={{ color: 'var(--accent-teal)', flexShrink: 0 }} />
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={e => setInput(e.target.value)}
                placeholder="Tanya lagi... misal: ada doa lain yang bisa dibaca?"
                disabled={isLoading}
                style={{
                  flex: 1, background: 'transparent', border: 'none',
                  color: 'var(--text-primary)', fontSize: '0.95rem',
                  outline: 'none', fontFamily: 'inherit',
                }}
              />
              <button
                type="submit"
                disabled={isLoading || !input.trim()}
                style={{
                  background: input.trim() && !isLoading ? 'var(--gradient-primary)' : 'var(--glass-border)',
                  border: 'none', width: '40px', height: '40px', borderRadius: '50%',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: 'white', cursor: isLoading || !input.trim() ? 'not-allowed' : 'pointer',
                  transition: 'all 0.2s', flexShrink: 0,
                }}
              >
                <Send size={16} />
              </button>
            </form>
          </div>

          {/* RIGHT: Surah Display */}
          {(surahLoading || surahData) && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>

              {surahLoading ? (
                <div className="glass-card" style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-secondary)' }}>
                  <Loader2 size={32} className="animate-spin" style={{ margin: '0 auto 1rem' }} />
                  <p>Memuat surah...</p>
                </div>
              ) : surahData && (
                <>
                  {/* Surah Header */}
                  <div className="glass-card" style={{
                    padding: '1.5rem', textAlign: 'center',
                    background: 'linear-gradient(135deg, rgba(4,120,87,0.1) 0%, rgba(16,185,129,0.05) 100%)',
                    border: '1px solid rgba(4,120,87,0.2)',
                  }}>
                    <div style={{ fontSize: '2rem', marginBottom: '0.5rem', color: 'var(--accent-emerald)' }}>☪️</div>
                    <h2 style={{
                      fontSize: '2.5rem', fontFamily: "'Noto Naskh Arabic', serif",
                      color: 'var(--text-primary)', margin: '0 0 0.5rem',
                    }}>
                      {surahData.nameArabic}
                    </h2>
                    <h3 style={{ fontSize: '1.25rem', fontWeight: '700', color: 'var(--text-primary)', margin: '0 0 0.25rem' }}>
                      {surahData.nameLatin}
                    </h3>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', margin: '0 0 1rem' }}>
                      {surahData.nameTranslation} • {surahData.ayahCount} Ayat • {surahData.revelationType === 'Makkiyah' ? 'Makkiyah' : 'Madaniyah'}
                    </p>
                    <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                      <Link
                        to={`/quran/${surahData.number}`}
                        style={{
                          display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
                          padding: '0.6rem 1.25rem',
                          background: 'var(--gradient-primary)',
                          color: 'white', borderRadius: '999px',
                          textDecoration: 'none', fontSize: '0.875rem', fontWeight: '600',
                        }}
                      >
                        <BookOpen size={15} /> Baca Lengkap di Mushaf
                      </Link>
                    </div>
                  </div>

                  {/* Ayahs */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                    {displayedAyahs.map((ayah) => (
                      <div key={ayah.id} className="glass-card" style={{ padding: '1.25rem' }}>
                        {/* Ayah number badge */}
                        <div style={{
                          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                          marginBottom: '0.75rem',
                        }}>
                          <span style={{
                            width: '28px', height: '28px', borderRadius: '50%',
                            background: 'var(--accent-emerald)', color: 'white',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            fontSize: '0.75rem', fontWeight: '700',
                          }}>
                            {ayah.number}
                          </span>
                          <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                            QS. {surahData.nameLatin}: {ayah.number}
                          </span>
                        </div>

                        {/* Arabic text */}
                        <p style={{
                          fontSize: '1.6rem', fontFamily: "'Noto Naskh Arabic', serif",
                          textAlign: 'right', direction: 'rtl',
                          lineHeight: 2, color: 'var(--text-primary)',
                          margin: '0 0 0.75rem',
                        }}>
                          {ayah.textArabic}
                        </p>

                        {/* Latin */}
                        <p style={{
                          fontSize: '0.85rem', color: 'var(--text-secondary)',
                          fontStyle: 'italic', margin: '0 0 0.5rem', lineHeight: 1.6,
                        }}>
                          {ayah.textLatin}
                        </p>

                        {/* Translation */}
                        <p style={{
                          fontSize: '0.9rem', color: 'var(--text-primary)',
                          lineHeight: 1.7, margin: 0,
                          padding: '0.75rem', borderRadius: '0.5rem',
                          background: 'rgba(4,120,87,0.05)',
                          borderLeft: '3px solid var(--accent-emerald)',
                        }}>
                          {ayah.translationId}
                        </p>
                      </div>
                    ))}

                    {/* Show more / less */}
                    {surahData.ayahs.length > 5 && (
                      <button
                        onClick={() => setShowAllAyahs(v => !v)}
                        style={{
                          width: '100%', padding: '0.875rem',
                          background: 'var(--glass-bg)', border: '1px solid var(--glass-border)',
                          borderRadius: '0.875rem', color: 'var(--accent-emerald)',
                          fontWeight: '600', fontSize: '0.875rem', cursor: 'pointer',
                          transition: 'all 0.2s',
                        }}
                      >
                        {showAllAyahs
                          ? 'Tampilkan lebih sedikit ↑'
                          : `Tampilkan semua ${surahData.ayahCount} ayat ↓`}
                      </button>
                    )}

                    <Link
                      to={`/quran/${surahData.number}`}
                      style={{
                        textAlign: 'center', display: 'block',
                        padding: '0.875rem',
                        background: 'var(--gradient-primary)',
                        color: 'white', borderRadius: '0.875rem',
                        textDecoration: 'none', fontWeight: '600', fontSize: '0.875rem',
                      }}
                    >
                      📖 Baca & Dengarkan di Halaman Mushaf
                    </Link>
                  </div>
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
