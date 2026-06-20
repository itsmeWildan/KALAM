import React, { useState } from 'react';

const tajweedItems = [
  { color: '#ef4444', name: 'Idgham / Iqlab', desc: 'Dileburkan / Didengungkan' }, // Red
  { color: '#16a34a', name: 'Ghunnah / Ikhfa', desc: 'Dengung / Samar' }, // Green
  { color: '#2563eb', name: 'Qalqalah', desc: 'Memantul' }, // Blue
  { color: '#ca8a04', name: 'Madd', desc: 'Panjang 2-6 harakat' }, // Yellow/Gold
  { color: '#ea580c', name: 'Ikhfa Syafawi', desc: 'Samar di bibir' }, // Orange
  { color: '#9ca3af', name: 'Hamzatul Wasl', desc: 'Tidak dibaca' }, // Gray
];

const waqfItems = [
  { symbol: 'م', name: 'Waqaf Lazim', desc: 'Harus berhenti' },
  { symbol: 'لا', name: 'Waqaf Mamnu', desc: 'Dilarang berhenti' },
  { symbol: 'ج', name: 'Waqaf Jaiz', desc: 'Boleh berhenti, boleh lanjut' },
  { symbol: 'صلى', name: 'Al-Waslu Awla', desc: 'Lebih baik dilanjutkan' },
  { symbol: 'قلى', name: 'Al-Waqfu Awla', desc: 'Lebih baik berhenti' },
  { symbol: '∴ ∴', name: 'Mu\'anaqah', desc: 'Berhenti di salah satu titik tiga' },
];

export default function TajweedLegend() {
  const [activeTab, setActiveTab] = useState<'tajwid' | 'waqaf'>('waqaf');

  return (
    <div className="glass-card" style={{ padding: '0', marginBottom: '1.5rem', borderRadius: '1rem', overflow: 'hidden' }}>
      
      {/* Tabs Header */}
      <div style={{ display: 'flex', borderBottom: '1px solid var(--glass-border)', background: 'rgba(0,0,0,0.02)' }}>
        <button 
          onClick={() => setActiveTab('waqaf')}
          style={{ 
            flex: 1, padding: '1rem', border: 'none', background: 'transparent', cursor: 'pointer',
            fontWeight: '600', fontSize: '0.95rem',
            color: activeTab === 'waqaf' ? 'var(--accent-emerald)' : 'var(--text-secondary)',
            borderBottom: activeTab === 'waqaf' ? '2px solid var(--accent-emerald)' : '2px solid transparent',
            transition: 'all 0.2s'
          }}
        >
          Tanda Waqaf
        </button>
        <button 
          onClick={() => setActiveTab('tajwid')}
          style={{ 
            flex: 1, padding: '1rem', border: 'none', background: 'transparent', cursor: 'pointer',
            fontWeight: '600', fontSize: '0.95rem',
            color: activeTab === 'tajwid' ? 'var(--accent-emerald)' : 'var(--text-secondary)',
            borderBottom: activeTab === 'tajwid' ? '2px solid var(--accent-emerald)' : '2px solid transparent',
            transition: 'all 0.2s'
          }}
        >
          Warna Tajwid
        </button>
      </div>

      {/* Content Area */}
      <div style={{ padding: '1.25rem', height: '280px', overflowY: 'auto' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          
          {activeTab === 'tajwid' && tajweedItems.map((item, idx) => (
            <div key={`tajwid-${idx}`} className="animate-fade-in-up" style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem', animationDuration: '0.3s' }}>
              <div style={{ 
                width: '16px', height: '16px', borderRadius: '4px', 
                backgroundColor: item.color, flexShrink: 0, marginTop: '4px'
              }} />
              <div>
                <div style={{ fontWeight: '600', fontSize: '0.9rem', color: 'var(--text-primary)' }}>{item.name}</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{item.desc}</div>
              </div>
            </div>
          ))}

          {activeTab === 'waqaf' && waqfItems.map((item, idx) => (
            <div key={`waqaf-${idx}`} className="animate-fade-in-up" style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem', animationDuration: '0.3s' }}>
              <div style={{ 
                width: '32px', height: '32px', borderRadius: '8px', 
                background: 'var(--glass-bg)', border: '1px solid var(--glass-border)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontFamily: 'var(--font-arabic)', fontSize: '1.2rem', color: 'var(--accent-emerald)',
                flexShrink: 0
              }}>
                {item.symbol}
              </div>
              <div style={{ paddingTop: '2px' }}>
                <div style={{ fontWeight: '600', fontSize: '0.9rem', color: 'var(--text-primary)' }}>{item.name}</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{item.desc}</div>
              </div>
            </div>
          ))}

        </div>
      </div>
    </div>
  );
}
