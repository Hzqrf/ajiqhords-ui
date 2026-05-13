import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { TrendingUp, Clock, Music, Loader2, Eye, Key, Gauge } from 'lucide-react';
import './Home.css';

export default function Home() {
  const [activeTab, setActiveTab] = useState('week');
  const [songs, setSongs] = useState([]);
  const [topSongs, setTopSongs] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isLoadingTop, setIsLoadingTop] = useState(false);
  const [error, setError] = useState(null);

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

  useEffect(() => {
    const fetchTopSongs = async () => {
      try {
        setIsLoadingTop(true);
        const response = await fetch(`http://localhost:8000/api/songs/top?period=${activeTab}&limit=5`);
        if (!response.ok) throw new Error('Failed to fetch top songs');
        const data = await response.json();
        setTopSongs(data);
      } catch (err) {
        console.error('Error fetching top songs:', err);
      } finally {
        setIsLoadingTop(false);
      }
    };

    fetchTopSongs();
  }, [activeTab]);

  if (isLoading) {
    return (
      <div className="home-container" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '50vh' }}>
        <Loader2 className="animate-spin" size={48} color="var(--accent-primary)" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="home-container" style={{ textAlign: 'center', padding: '2rem' }}>
        <h2 style={{ color: 'var(--accent-primary)' }}>Error</h2>
        <p>{error}</p>
        <button onClick={() => window.location.reload()} className="tab-btn active" style={{ marginTop: '1rem', padding: '0.5rem 1rem' }}>
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="home-container">
      <section className="hero-section glass-panel">
        <h1 className="hero-title gradient-text">Play the right chords.</h1>
        <p className="hero-subtitle">The premium database for guitarists and musicians.</p>
      </section>

      <div className="home-content">
        <aside className="top-charts-sidebar">
          <div className="section-header">
            <TrendingUp size={20} color="var(--accent-primary)" />
            <h2>Top Chords</h2>
          </div>
          
          <div className="tabs">
            <button className={`tab-btn ${activeTab === 'week' ? 'active' : ''}`} onClick={() => setActiveTab('week')}>Week</button>
            <button className={`tab-btn ${activeTab === 'month' ? 'active' : ''}`} onClick={() => setActiveTab('month')}>Month</button>
            <button className={`tab-btn ${activeTab === 'year' ? 'active' : ''}`} onClick={() => setActiveTab('year')}>Year</button>
            <button className={`tab-btn ${activeTab === 'all' ? 'active' : ''}`} onClick={() => setActiveTab('all')}>All</button>
          </div>

          <div className="song-list top-songs-list">
            {isLoadingTop ? (
              <div style={{ display: 'flex', justifyContent: 'center', padding: '2rem' }}>
                <Loader2 className="animate-spin" size={24} color="var(--accent-primary)" />
              </div>
            ) : topSongs.length > 0 ? (
              topSongs.map((song, idx) => (
                <Link to={`/song/${song.slug}`} key={song.id} className="song-card glass-panel">
                  <span className="rank">#{idx + 1}</span>
                  <div className="song-info">
                    <h3>{song.title}</h3>
                    <p>{Array.isArray(song.artist) ? song.artist.join(', ') : song.artist}</p>
                    {song.views !== undefined && (
                      <span className="views-count">
                        <Eye size={12} /> {song.views} views
                      </span>
                    )}
                  </div>
                </Link>
              ))
            ) : (
              <p style={{ textAlign: 'center', color: 'var(--text-secondary)', padding: '1rem' }}>No data available</p>
            )}
          </div>
        </aside>

        <main className="recent-chords">
          <div className="section-header">
            <Clock size={20} color="var(--accent-primary)" />
            <h2>Recently Added & All Chords</h2>
          </div>
          <div className="song-grid">
            {songs.map(song => (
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
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}
