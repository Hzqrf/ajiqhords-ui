import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import Song from './pages/Song';
import { Search, Music } from 'lucide-react';
import './App.css'; // Will be removed or replaced but we'll use inline layout

function App() {
  return (
    <Router>
      <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        <header className="glass-panel" style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center', 
          padding: '1rem 2rem', 
          margin: '1rem',
          position: 'sticky',
          top: '1rem',
          zIndex: 100
        }}>
          <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 'bold', fontSize: '1.5rem', textDecoration: 'none' }}>
            <Music color="var(--accent-primary)" />
            <span className="gradient-text">ajiqhords</span>
          </Link>

          {/* NAVIGATION TABS */}
          <nav style={{ display: 'flex', gap: '2rem', fontWeight: '500', fontSize: '1rem' }}>
            <Link to="/" style={{ color: 'var(--text-primary)', textDecoration: 'none' }}>Home</Link>
            <Link to="/songs" style={{ color: 'var(--text-secondary)', textDecoration: 'none' }}>All Songs</Link>
            <Link to="/genres" style={{ color: 'var(--text-secondary)', textDecoration: 'none' }}>Genres</Link>
            <Link to="/support" style={{ color: 'var(--text-secondary)', textDecoration: 'none' }}>Support</Link>
          </nav>
          
          <div style={{ 
            display: 'flex', 
            alignItems: 'center', 
            background: 'rgba(0,0,0,0.2)', 
            padding: '0.5rem 1rem', 
            borderRadius: '99px',
            border: '1px solid rgba(255,255,255,0.1)'
          }}>
            <Search size={18} color="var(--text-secondary)" style={{ marginRight: '0.5rem' }} />
            <input 
              type="text" 
              placeholder="Search artists or songs..." 
              style={{
                background: 'transparent',
                border: 'none',
                color: 'var(--text-primary)',
                outline: 'none',
                width: '200px',
                fontFamily: 'inherit'
              }}
            />
          </div>
        </header>

        <main style={{ flex: 1, padding: '0 2rem' }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/song/:id" element={<Song />} />
            <Route path="*" element={
              <div style={{textAlign: 'center', padding: '5rem'}}>
                <h2 style={{ fontSize: '2rem', marginBottom: '1rem' }}>Coming Soon</h2>
                <p style={{ color: 'var(--text-secondary)' }}>This section is currently under construction.</p>
              </div>
            } />
          </Routes>
        </main>

        <footer style={{
          textAlign: 'center',
          padding: '2rem',
          color: 'var(--text-secondary)',
          fontSize: '0.875rem'
        }}>
          © {new Date().getFullYear()} Ajiqhords. Built for musicians.
        </footer>
      </div>
    </Router>
  );
}

export default App;
