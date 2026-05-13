import React, { useState, useEffect, useRef } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useNavigate } from 'react-router-dom';
import Home from './pages/Home';
import Song from './pages/Song';
import Request from './pages/Request';
import AllSongs from './pages/AllSongs';
import Playlists from './pages/Playlists';
import Artists from './pages/Artists';
import Contact from './pages/Contact';
import Admin from './pages/Admin';
import { Search, Music, Loader2 } from 'lucide-react';
import './App.css'; 

function Header() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [isDropdownVisible, setIsDropdownVisible] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const dropdownRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownVisible(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    const fetchResults = async () => {
      if (query.trim().length < 2) {
        setResults([]);
        setIsDropdownVisible(false);
        return;
      }

      setIsLoading(true);
      setIsDropdownVisible(true);
      try {
        const response = await fetch(`http://localhost:8000/api/songs/?search=${encodeURIComponent(query)}&limit=5`);
        const data = await response.json();
        setResults(data);
      } catch (error) {
        console.error('Error fetching search results:', error);
      } finally {
        setIsLoading(false);
      }
    };

    const debounceTimer = setTimeout(fetchResults, 300);
    return () => clearTimeout(debounceTimer);
  }, [query]);

  const handleResultClick = (slug) => {
    navigate(`/song/${slug}`);
    setQuery('');
    setIsDropdownVisible(false);
  };

  return (
    <header className="main-header glass-panel">
      <Link to="/" className="logo-link">
        <Music color="var(--accent-primary)" />
        <span className="gradient-text">ajiqhords</span>
      </Link>

      {/* NAVIGATION TABS */}
      <nav className="main-nav">
        <Link to="/" className="nav-link">Home</Link>
        <Link to="/songs" className="nav-link">All Songs</Link>
        <Link to="/artists" className="nav-link">Artists</Link>
        <Link to="/playlists" className="nav-link">Playlists</Link>
        <Link to="/request" className="nav-link">Request</Link>
        <Link to="/support" className="nav-link">Support</Link>
        <Link to="/contact" className="nav-link">Contact Us</Link>
      </nav>
      
      <div className="search-bar-container" ref={dropdownRef}>
        <div className="search-bar">
          <Search size={18} color="var(--text-secondary)" style={{ marginRight: '0.5rem' }} />
          <input 
            type="text" 
            placeholder="Search artists or songs..." 
            className="search-input"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={() => query.length >= 2 && setIsDropdownVisible(true)}
          />
          {isLoading && <Loader2 size={16} className="animate-spin" color="var(--accent-primary)" />}
        </div>

        {isDropdownVisible && (
          <div className="search-dropdown glass-panel">
            {results.length > 0 ? (
              results.map((song) => (
                <div 
                  key={song.id} 
                  className="search-result-item"
                  onClick={() => handleResultClick(song.slug)}
                >
                  <div className="result-info">
                    <span className="result-title">{song.title}</span>
                    <span className="result-artist">{song.artist}</span>
                  </div>
                </div>
              ))
            ) : !isLoading ? (
              <div className="no-results-message">No songs found</div>
            ) : null}
          </div>
        )}
      </div>
    </header>
  );
}

function App() {
  return (
    <Router>
      <div className="app-container">
        <Header />

        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/songs" element={<AllSongs />} />
            <Route path="/artists" element={<Artists />} />
            <Route path="/song/:slug" element={<Song />} />
            <Route path="/playlists" element={<Playlists />} />
            <Route path="/request" element={<Request />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/admin" element={<Admin />} />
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
