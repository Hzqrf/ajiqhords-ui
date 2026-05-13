import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Music, Search, Loader2, Eye, Key, Gauge, ChevronLeft, Mic2 } from 'lucide-react';
import './Artists.css';

export default function Artists() {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeArtist = searchParams.get('name');
  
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

  // Compute unique artists and their song count
  const artistMap = {};
  songs.forEach(song => {
    const artists = Array.isArray(song.artist) ? song.artist : [song.artist];
    artists.forEach(artist => {
      if (!artistMap[artist]) {
        artistMap[artist] = 0;
      }
      artistMap[artist]++;
    });
  });

  const artistsList = Object.keys(artistMap).map(name => ({
    name,
    count: artistMap[name]
  })).sort((a, b) => a.name.localeCompare(b.name));

  const filteredArtists = artistsList.filter(artist => 
    artist.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (activeArtist) {
    const artistSongs = songs.filter(song => {
      const artists = Array.isArray(song.artist) ? song.artist : [song.artist];
      return artists.includes(activeArtist);
    });

    return (
      <div className="artists-container">
        <Link to="/artists" className="back-btn" onClick={() => setSearchParams({})}>
          <ChevronLeft size={20} /> Back to Artists
        </Link>

        <section className="artist-view">
          <div className="genre-title-section">
            <div className="genre-icon-large">
              <Mic2 size={40} color="white" />
            </div>
            <div className="genre-info-text">
              <h2 className="gradient-text">{activeArtist}</h2>
              <p>{artistSongs.length} {artistSongs.length === 1 ? 'song' : 'songs'} available</p>
            </div>
          </div>

          <div className="songs-grid">
            {artistSongs.length > 0 ? (
              artistSongs.map(song => (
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
              <div className="no-songs">
                <h3>No songs found for this artist.</h3>
              </div>
            )}
          </div>
        </section>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="artists-container loading-state">
        <Loader2 className="animate-spin" size={48} color="var(--accent-primary)" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="artists-container error-state">
        <h2 className="gradient-text">Error</h2>
        <p>{error}</p>
        <button onClick={() => window.location.reload()} className="btn-primary">Retry</button>
      </div>
    );
  }

  return (
    <div className="artists-container">
      <header className="page-header glass-panel">
        <div className="header-content">
          <h1 className="gradient-text">Browse by Artist</h1>
          <p>{artistsList.length} artists in the library</p>
        </div>
        
        <div className="search-filter-bar">
          <div className="search-input-wrapper">
            <Search size={20} className="search-icon" />
            <input 
              type="text" 
              placeholder="Search artists..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="songs-search-input"
            />
          </div>
        </div>
      </header>

      <div className="artists-grid">
        {filteredArtists.length > 0 ? (
          filteredArtists.map(artist => (
            <div 
              key={artist.name} 
              className="artist-card glass-panel"
              onClick={() => setSearchParams({ name: artist.name })}
            >
              <div className="artist-icon-circle">
                <Mic2 size={28} color="var(--accent-primary)" />
              </div>
              <div className="artist-info">
                <h3>{artist.name}</h3>
                <p>{artist.count} {artist.count === 1 ? 'song' : 'songs'}</p>
              </div>
            </div>
          ))
        ) : (
          <div className="no-results">
            <p>No artists found matching "{searchQuery}"</p>
          </div>
        )}
      </div>
    </div>
  );
}
