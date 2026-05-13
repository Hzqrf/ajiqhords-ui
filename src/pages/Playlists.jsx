import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ChevronLeft, Music, Eye, Key, Gauge, Loader2, PlayCircle } from 'lucide-react';
import './Playlists.css';

// Import images
import animeImg from '../assets/anime_playlist.png';
import rayaImg from '../assets/raya_playlist.png';
import rockImg from '../assets/rock_playlist.png';

const PLAYLISTS = [
  {
    id: 'anime',
    title: 'Top Anime Songs',
    description: 'The best soundtracks from your favorite series.',
    image: animeImg,
    playlist: 'Anime',
    theme: 'playlist-anime'
  },
  {
    id: 'raya',
    title: 'Raya Specials',
    description: 'Festive songs for the Hari Raya mood.',
    image: rayaImg,
    playlist: 'Raya',
    theme: 'playlist-raya'
  },
  {
    id: 'rock-kapak',
    title: 'Rock Kapak Legends',
    description: 'Classic 80s & 90s Malaysian rock hits.',
    image: rockImg,
    playlist: 'Rock Kapak',
    theme: 'playlist-rock'
  },
  {
    id: 'pop',
    title: 'Modern Pop',
    description: 'Trending chart-toppers and radio hits.',
    image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&q=80&w=800',
    playlist: 'Pop',
    theme: 'playlist-pop'
  }
];

export default function Playlists() {
  const [searchParams, setSearchParams] = useSearchParams();
  const activePlaylist = searchParams.get('playlist');
  const [songs, setSongs] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (activePlaylist) {
      const fetchSongsByPlaylist = async () => {
        try {
          setIsLoading(true);
          const response = await fetch(`http://localhost:8000/api/songs/?playlist=${activePlaylist}`);
          if (!response.ok) throw new Error('Failed to fetch songs');
          const data = await response.json();
          setSongs(data);
        } catch (err) {
          console.error('Error fetching playlist songs:', err);
          setError(err.message);
        } finally {
          setIsLoading(false);
        }
      };
      fetchSongsByPlaylist();
    }
  }, [activePlaylist]);

  const currentPlaylist = PLAYLISTS.find(p => p.playlist === activePlaylist);

  if (activePlaylist && currentPlaylist) {
    return (
      <div className="playlists-container">
        <Link to="/playlists" className="back-btn" onClick={() => setSearchParams({})}>
          <ChevronLeft size={20} /> Back to Playlists
        </Link>

        <section className="playlist-view">
          <div className="genre-title-section">
            <div className="genre-icon-large">
              <PlayCircle size={40} color="white" />
            </div>
            <div className="genre-info-text">
              <h2 className="gradient-text">{currentPlaylist.title}</h2>
              <p>{currentPlaylist.description}</p>
            </div>
          </div>

          {isLoading ? (
            <div style={{ display: 'flex', justifyContent: 'center', padding: '4rem' }}>
              <Loader2 className="animate-spin" size={48} color="var(--accent-primary)" />
            </div>
          ) : error ? (
            <div className="no-songs">
              <h3>Error loading songs</h3>
              <p>{error}</p>
            </div>
          ) : songs.length > 0 ? (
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
          ) : (
            <div className="no-songs">
              <h3>No songs found in this collection yet.</h3>
              <p>We're constantly adding new chords! Check back later.</p>
            </div>
          )}
        </section>
      </div>
    );
  }

  return (
    <div className="playlists-container">
      <header className="playlists-header">
        <h1 className="gradient-text">Curated Collections</h1>
        <p>Hand-picked chords for every mood and occasion.</p>
      </header>

      <div className="playlists-grid">
        {PLAYLISTS.map(playlist => (
          <div 
            key={playlist.id} 
            className={`playlist-card ${playlist.theme}`}
            onClick={() => setSearchParams({ playlist: playlist.playlist })}
          >
            <img src={playlist.image} alt={playlist.title} className="playlist-image" />
            <div className="playlist-overlay">
              <h2>{playlist.title}</h2>
              <p>{playlist.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
