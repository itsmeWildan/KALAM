import React from 'react';

const tajweedColors: Record<string, string> = {
  n: '#16a34a', // Ghunnah (Green)
  m: '#16a34a', // Ikhfa (Green)
  p: '#2563eb', // Qalqalah (Blue)
  l: '#ef4444', // Idgham (Red)
  h: '#9ca3af', // Hamzatul Wasl (Gray - silent)
  c: '#ea580c', // Ikhfa Syafawi (Orange)
  s: '#ea580c', // Idgham Syafawi (Orange)
  f: '#ca8a04', // Madd (Yellow/Gold)
  a: '#ef4444', // Iqlab (Red)
  d: '#16a34a', // Idgham bighunnah
  w: '#9ca3af', // Idgham mutajanisayn
};

export default function TajweedText({ text }: { text: string }) {
  if (!text) return null;

  // Format dari api.alquran.cloud: [rule:id[text] atau [rule[text]
  // Contoh: [h:1[ٱ]للَّهِ [h:2[ٱ][l[ل]رَّحْمَ[n[ـٰ]نِ
  
  const parseTajweed = (input: string) => {
    // Regex mencari pola [rule[text] atau [rule:id[text]
    const regex = /\[([a-z]+)(?::\d+)?\[([^\]]+)\]/g;
    
    // 1. Parsing Tajweed rules
    let htmlText = input.replace(regex, (_match, rule, innerText) => {
      const color = tajweedColors[rule] || 'inherit';
      return `<span style="color: ${color}; font-weight: inherit;">${innerText}</span>`;
    });

    // 2. Memperjelas dan mewarnai tanda Waqaf (berhenti)
    // Range \u06D6-\u06DB mencakup ۖ ۗ ۘ ۙ ۚ ۛ
    const waqfRegex = /([\u06D6-\u06DB])/g;
    htmlText = htmlText.replace(waqfRegex, '<span style="color: var(--accent-emerald); font-size: 1.25em; font-weight: 800; padding: 0 2px;">$1</span>');

    return htmlText;
  };

  return (
    <span 
      style={{ fontFamily: 'var(--font-arabic)' }}
      dangerouslySetInnerHTML={{ __html: parseTajweed(text) }} 
    />
  );
}
