import React, { useState, useRef, useEffect } from 'react';
import { Send, Sparkles, Loader2, Bot, User, RefreshCw } from 'lucide-react';
import { apiClient } from '../../api/client';

interface Message {
  role: 'user' | 'ai';
  content: string;
  timestamp: Date;
}

interface AiChatProps {
  contextAyah?: string; // Teks ayat yang sedang dibaca (opsional, untuk konteks)
  surahName?: string;
}

export default function TanyaAIKalam({ contextAyah, surahName }: AiChatProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'ai',
      content: `Assalamu'alaikum warahmatullahi wabarakatuh! 🤲\n\nSaya **Kalam AI**, asisten Islam yang siap membantu Anda memahami Al-Qur'an, Hadits, dan kehidupan Islam sehari-hari.\n\n${surahName ? `Saya siap membantu memahami **${surahName}** yang sedang Anda baca. ` : ''}Ada yang ingin ditanyakan?`,
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [conversationId, setConversationId] = useState<string | null>(null);
  const [guestId] = useState<string>(() => {
    // Ambil atau buat guest ID yang persisten di localStorage
    const stored = localStorage.getItem('kalam_guest_id');
    if (stored) return stored;
    const newId = crypto.randomUUID();
    localStorage.setItem('kalam_guest_id', newId);
    return newId;
  });

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMsg = input.trim();
    setInput('');
    setIsLoading(true);

    // Tambahkan pesan user ke UI langsung
    setMessages(prev => [...prev, {
      role: 'user',
      content: userMsg,
      timestamp: new Date(),
    }]);

    try {
      // Tambahkan konteks ayat ke pesan pertama jika tersedia
      const messageWithContext = contextAyah && !conversationId
        ? `[Konteks - Sedang membaca ${surahName || 'Al-Qur\'an'}]: "${contextAyah}"\n\nPertanyaan: ${userMsg}`
        : userMsg;

      const response = await apiClient.post('/ai/chat', {
        message: messageWithContext,
        conversationId: conversationId || null,
        userId: guestId,
      });

      const data = response.data;

      // Simpan conversationId untuk multi-turn context
      if (!conversationId && data.conversationId) {
        setConversationId(data.conversationId);
      }

      setMessages(prev => [...prev, {
        role: 'ai',
        content: data.assistantMessage,
        timestamp: new Date(),
      }]);
    } catch (error: any) {
      const errMsg = error?.response?.data?.error
        || 'Maaf, terjadi kesalahan koneksi. Periksa koneksi internet Anda dan coba lagi.';
      setMessages(prev => [...prev, {
        role: 'ai',
        content: `⚠️ ${errMsg}`,
        timestamp: new Date(),
      }]);
    } finally {
      setIsLoading(false);
      inputRef.current?.focus();
    }
  };

  const handleReset = () => {
    setConversationId(null);
    setMessages([{
      role: 'ai',
      content: `Assalamu'alaikum! 🤲 Percakapan baru telah dimulai. Ada yang ingin ditanyakan seputar Al-Qur'an atau Islam?`,
      timestamp: new Date(),
    }]);
  };

  const formatContent = (content: string) => {
    // Render bold (**text**) sederhana
    return content.split('\n').map((line, i) => {
      const parts = line.split(/\*\*(.*?)\*\*/g);
      return (
        <React.Fragment key={i}>
          {parts.map((part, j) =>
            j % 2 === 1 ? <strong key={j}>{part}</strong> : part
          )}
          {i < content.split('\n').length - 1 && <br />}
        </React.Fragment>
      );
    });
  };

  return (
    <div
      className="glass-card"
      style={{
        display: 'flex',
        flexDirection: 'column',
        height: '420px',
        padding: '0',
        borderRadius: '1rem',
        overflow: 'hidden',
      }}
    >
      {/* Header */}
      <div
        style={{
          padding: '0.875rem 1rem',
          background: 'var(--gradient-primary)',
          color: 'white',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: '600' }}>
          <Sparkles size={18} />
          <span>Tanya AI Kalam</span>
          {conversationId && (
            <span style={{
              fontSize: '0.65rem', background: 'rgba(255,255,255,0.2)',
              padding: '2px 6px', borderRadius: '999px', fontWeight: 400
            }}>
              Kontekstual
            </span>
          )}
        </div>
        <button
          onClick={handleReset}
          title="Mulai percakapan baru"
          style={{
            background: 'rgba(255,255,255,0.15)',
            border: 'none',
            color: 'white',
            width: '28px',
            height: '28px',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
          }}
        >
          <RefreshCw size={13} />
        </button>
      </div>

      {/* Messages Area */}
      <div
        style={{
          flex: 1,
          overflowY: 'auto',
          padding: '1rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '0.75rem',
          background: 'rgba(0,0,0,0.015)',
        }}
      >
        {messages.map((m, idx) => (
          <div
            key={idx}
            style={{
              display: 'flex',
              alignItems: 'flex-start',
              gap: '0.5rem',
              flexDirection: m.role === 'user' ? 'row-reverse' : 'row',
            }}
          >
            {/* Avatar */}
            <div
              style={{
                width: '28px',
                height: '28px',
                borderRadius: '50%',
                background: m.role === 'user' ? 'var(--accent-emerald)' : 'var(--gradient-primary)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
                fontSize: '0.75rem',
              }}
            >
              {m.role === 'user'
                ? <User size={14} color="white" />
                : <Bot size={14} color="white" />
              }
            </div>

            {/* Bubble */}
            <div
              style={{
                maxWidth: '82%',
                padding: '0.625rem 0.875rem',
                borderRadius: '1rem',
                borderBottomRightRadius: m.role === 'user' ? 0 : '1rem',
                borderBottomLeftRadius: m.role === 'ai' ? 0 : '1rem',
                background: m.role === 'user'
                  ? 'var(--accent-emerald)'
                  : 'var(--glass-bg)',
                color: m.role === 'user' ? 'white' : 'var(--text-primary)',
                boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
                border: m.role === 'ai' ? '1px solid var(--glass-border)' : 'none',
                fontSize: '0.875rem',
                lineHeight: 1.6,
                whiteSpace: 'pre-wrap',
              }}
            >
              {formatContent(m.content)}
            </div>
          </div>
        ))}

        {/* Loading indicator */}
        {isLoading && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <div
              style={{
                width: '28px',
                height: '28px',
                borderRadius: '50%',
                background: 'var(--gradient-primary)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Bot size={14} color="white" />
            </div>
            <div
              style={{
                padding: '0.625rem 0.875rem',
                borderRadius: '1rem',
                borderBottomLeftRadius: 0,
                background: 'var(--glass-bg)',
                border: '1px solid var(--glass-border)',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                color: 'var(--text-secondary)',
                fontSize: '0.8rem',
              }}
            >
              <Loader2 size={14} className="animate-spin" />
              <span>Sedang berpikir...</span>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <form
        onSubmit={handleSubmit}
        style={{
          padding: '0.75rem 1rem',
          borderTop: '1px solid var(--glass-border)',
          display: 'flex',
          gap: '0.5rem',
          background: 'var(--glass-bg)',
          alignItems: 'center',
        }}
      >
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Tanya tafsir, hadits, atau seputar Islam..."
          disabled={isLoading}
          style={{
            flex: 1,
            padding: '0.5rem 1rem',
            borderRadius: '999px',
            border: '1px solid var(--glass-border)',
            background: 'rgba(255,255,255,0.5)',
            color: 'var(--text-primary)',
            outline: 'none',
            fontSize: '0.875rem',
            opacity: isLoading ? 0.6 : 1,
          }}
        />
        <button
          type="submit"
          disabled={isLoading || !input.trim()}
          style={{
            background: input.trim() && !isLoading ? 'var(--accent-emerald)' : 'var(--glass-border)',
            border: 'none',
            color: 'white',
            width: '36px',
            height: '36px',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: isLoading || !input.trim() ? 'not-allowed' : 'pointer',
            transition: 'background 0.2s',
            flexShrink: 0,
          }}
        >
          <Send size={15} />
        </button>
      </form>
    </div>
  );
}
