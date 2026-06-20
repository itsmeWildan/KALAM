import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home/Home';
import SurahList from './pages/Quran/SurahList';
import SurahDetailView from './pages/Quran/SurahDetail';
import DuaList from './pages/Dua/DuaList';
import HadithList from './pages/Hadith/HadithList';
import AiResult from './pages/AI/AiResult';
import { useTheme } from './core/contexts/ThemeContext';
import { Sun, Moon } from 'lucide-react';

function App() {
  const { theme, toggleTheme } = useTheme();
  return (
    <BrowserRouter>
      {/* Ambient Background Orbs & Islamic Pattern */}
      <div className="ambient-bg">
        <div className="islamic-pattern"></div>
        <div className="ambient-orb ambient-orb-1"></div>
        <div className="ambient-orb ambient-orb-2"></div>
      </div>

      <div className="app-layout" style={{ position: 'relative', zIndex: 1 }}>
        {/* Modern Navbar */}
        <header style={{ 
          position: 'sticky', 
          top: 0, 
          zIndex: 50, 
          background: 'var(--glass-bg)', 
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          borderBottom: '1px solid var(--glass-border)' 
        }}>
          <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: '5rem' }}>
            <Link to="/" style={{ display: 'flex', alignItems: 'center', textDecoration: 'none' }}>
              <img src="/kalam-logo.jpg" alt="Kalam Logo" className="kalam-logo" />
            </Link>
            <nav style={{ display: 'flex', gap: '2rem', fontWeight: '500', alignItems: 'center' }}>
              <Link to="/" style={{ color: 'var(--text-primary)', textDecoration: 'none', transition: 'color 0.2s' }}>Beranda</Link>
              <Link to="/quran" style={{ color: 'var(--text-secondary)', textDecoration: 'none', transition: 'color 0.2s' }}>Daftar Surah</Link>
              <Link to="/hadith" style={{ color: 'var(--text-secondary)', textDecoration: 'none', transition: 'color 0.2s' }}>Hadist</Link>
              <Link to="/dua" style={{ color: 'var(--text-secondary)', textDecoration: 'none', transition: 'color 0.2s' }}>Doa</Link>
              
              <button onClick={toggleTheme} style={{
                background: 'transparent', border: 'none', cursor: 'pointer',
                color: 'var(--text-secondary)', display: 'flex', alignItems: 'center',
                padding: '0.5rem', borderRadius: '50%', transition: 'background 0.2s'
              }} className="hover:bg-glass">
                {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
              </button>
            </nav>
          </div>
        </header>

        <main style={{ flexGrow: 1 }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/quran" element={<SurahList />} />
            <Route path="/quran/:id" element={<SurahDetailView />} />
            <Route path="/dua" element={<DuaList />} />
            <Route path="/hadith" element={<HadithList />} />
            <Route path="/ai" element={<AiResult />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
