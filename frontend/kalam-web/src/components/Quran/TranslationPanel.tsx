import React from 'react';
import type { Ayah } from '../../core/domain/models/Quran';
import { PlayCircle } from 'lucide-react';

interface TranslationPanelProps {
  ayahs: Ayah[];
}

export default function TranslationPanel({ ayahs }: TranslationPanelProps) {
  return (
    <div className="glass-card" style={{ 
      height: '800px', // Match MushafPage roughly, or use flex-grow
      overflowY: 'auto',
      padding: '0',
      display: 'flex',
      flexDirection: 'column',
      borderRadius: '1rem'
    }}>
      <div style={{ 
        position: 'sticky', top: 0, background: 'var(--glass-bg)', 
        backdropFilter: 'blur(10px)', padding: '1rem 1.5rem', 
        borderBottom: '1px solid var(--glass-border)',
        fontWeight: '700', fontSize: '1.125rem', zIndex: 10,
        color: 'var(--text-primary)'
      }}>
        Terjemahan (Indonesia)
      </div>
      
      <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        {ayahs.map(ayah => (
          <div key={ayah.id} id={`trans-${ayah.number}`} style={{ paddingBottom: '1.5rem', borderBottom: '1px dashed var(--glass-border)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
              <span style={{ 
                background: 'var(--accent-emerald)', color: 'white', 
                padding: '0.1rem 0.6rem', borderRadius: '4px', fontSize: '0.8rem', fontWeight: 'bold' 
              }}>
                Ayat {ayah.number}
              </span>
              
              {ayah.audioUrl && (
                <button style={{ 
                  background: 'transparent', border: 'none', color: 'var(--accent-teal)', 
                  cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.25rem',
                  fontSize: '0.8rem', fontWeight: '600'
                }}>
                  <PlayCircle size={16} /> Audio
                </button>
              )}
            </div>
            
            <div style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.6 }}>
              {ayah.translationId}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
