import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import Song from './pages/Song';
import Request from './pages/Request';
import AllSongs from './pages/AllSongs';
import { Search, Music } from 'lucide-react';
import './App.css'; 

function App() {
  return (
    <Router>
      <div className="app-container">
        <header className="main-header glass-panel">
          <Link to="/" className="logo-link">
            <Music color="var(--accent-primary)" />
            <span className="gradient-text">ajiqhords</span>
          </Link>

          {/* NAVIGATION TABS */}
          <nav className="main-nav">
            <Link to="/" className="nav-link">Home</Link>
            <Link to="/songs" className="nav-link">All Songs</Link>
            <Link to="/genres" className="nav-link">Genres</Link>
            <Link to="/request" className="nav-link">Request</Link>
            <Link to="/support" className="nav-link">Support</Link>
          </nav>
          
          <div className="search-bar">
            <Search size={18} color="var(--text-secondary)" style={{ marginRight: '0.5rem' }} />
            <input 
              type="text" 
              placeholder="Search artists or songs..." 
              className="search-input"
            />
          </div>
        </header>

        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/songs" element={<AllSongs />} />
            <Route path="/song/:id" element={<Song />} />
            <Route path="/request" element={<Request />} />
            <Route path="*" element={
              <div style={{textAlign: 'center', padding: '5rem'}}>
                <h2 style={{ fontSize: '2rem', marginBottom: '1rem' }}>Coming Soon</h2>
                <p style={{ color: 'var(--text-secondary)' }}>This section is currently under construction.</p>
              </div>
            } />
          </Routes>
        </main>

        <footer className="main-footer">
          © {new Date().getFullYear()} Ajiqhords. Built for musicians.
        </footer>
      </div>
    </Router>
  );
}

export default App;
