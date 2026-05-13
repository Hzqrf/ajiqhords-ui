import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Music, Search, Loader2, Eye, SlidersHorizontal, Key, Gauge } from 'lucide-react';
import './AllSongs.css';

export default function AllSongs() {
  const [songs, setSongs] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const fetchSongs = async () => {
      try {
        setIsLoading(true);
        const response = await fetch('http://localhost:8000/api/songs/');
        if (!response.ok) throw new Error('Failed to fetch songs');
        const data = await response.json();
        setSongs(data);
      } catch (err) {
        console.error('Error fetching songs:', err);
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };

    fetchSongs();
  }, []);

  const filteredSongs = songs.filter(song => {
    const query = searchQuery.toLowerCase();
    const artistStr = Array.isArray(song.artist) ? song.artist.join(' ') : song.artist;
    return song.title.toLowerCase().includes(query) || 
           artistStr.toLowerCase().includes(query);
  });

  if (isLoading) {
    return (
      <div className="all-songs-container loading-state">
        <Loader2 className="animate-spin" size={48} color="var(--accent-primary)" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="all-songs-container error-state">
        <h2 className="gradient-text">Error</h2>
        <p>{error}</p>
        <button onClick={() => window.location.reload()} className="btn-primary">Retry</button>
      </div>
    );
  }

  return (
    <div className="all-songs-container">
      <header className="page-header glass-panel">
        <div className="header-content">
          <h1 className="gradient-text">All Songs</h1>
          <p>{songs.length} chords available in the library</p>
        </div>
        
        <div className="search-filter-bar">
          <div className="search-input-wrapper">
            <Search size={20} className="search-icon" />
            <input 
              type="text" 
              placeholder="Filter by title or artist..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="songs-search-input"
            />
          </div>
          <button className="filter-btn">
            <SlidersHorizontal size={20} />
            <span>Filters</span>
          </button>
        </div>
      </header>

      <div className="songs-grid">
        {filteredSongs.length > 0 ? (
          filteredSongs.map(song => (
            <Link to={`/song/${song.slug}`} key={song.id} className="song-card glass-panel">
              <div className="song-icon">
                <Music size={24} color="var(--text-secondary)" />
              </div>
              <div className="song-info">
                <h3>{song.title}</h3>
                <div className="song-meta">
                  <p>{Array.isArray(song.artist) ? song.artist.join(', ') : song.artist}</p>
                  <div className="card-badges">
                    {song.original_key && (
                      <span className="meta-badge key-badge">
                        <Key size={12} /> {song.original_key}
                      </span>
                    )}
                    {song.difficulty && (
                      <span className={`meta-badge difficulty-${song.difficulty.toLowerCase()}`}>
                        <Gauge size={12} /> {song.difficulty}
                      </span>
                    )}
                    {song.views !== undefined && (
                      <span className="views-badge">
                        <Eye size={12} /> {song.views}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </Link>
          ))
        ) : (
          <div className="no-results">
            <p>No songs found matching "{searchQuery}"</p>
          </div>
        )}
      </div>
    </div>
  );
}
