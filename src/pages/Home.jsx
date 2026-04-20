import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { TrendingUp, Clock, Music } from 'lucide-react';
import './Home.css';

const MOCK_TOP_SONGS = {
  week: [
    { id: '1', title: 'It Will Rain', artist: 'Bruno Mars', key: 'C' },
    { id: '2', title: 'Die With A Smile', artist: 'Lady Gaga & Bruno Mars', key: 'A' },
    { id: '3', title: 'Yellow', artist: 'Coldplay', key: 'B' },
  ],
  month: [
    { id: '4', title: 'Perfect', artist: 'Ed Sheeran', key: 'G' },
    { id: '1', title: 'It Will Rain', artist: 'Bruno Mars', key: 'C' },
    { id: '5', title: 'All Of Me', artist: 'John Legend', key: 'Fm' },
    { id: '3', title: 'Yellow', artist: 'Coldplay', key: 'B' },
    { id: '6', title: 'To The Bone', artist: 'Pamungkas', key: 'E' },
  ],
  year: [
    { id: '4', title: 'Perfect', artist: 'Ed Sheeran', key: 'G' },
    { id: '7', title: 'Hallelujah', artist: 'Leonard Cohen', key: 'C' },
    { id: '8', title: 'Creep', artist: 'Radiohead', key: 'G' },
    { id: '5', title: 'All Of Me', artist: 'John Legend', key: 'Fm' },
    { id: '1', title: 'It Will Rain', artist: 'Bruno Mars', key: 'C' },
  ]
};

const MOCK_RECENT_SONGS = [
  { id: '9', title: 'Shape of You', artist: 'Ed Sheeran', key: 'C#m' },
  { id: '10', title: 'Someone Like You', artist: 'Adele', key: 'A' },
  { id: '1', title: 'It Will Rain', artist: 'Bruno Mars', key: 'C' },
  { id: '2', title: 'Die With A Smile', artist: 'Lady Gaga & Bruno Mars', key: 'A' },
  { id: '11', title: 'Riptide', artist: 'Vance Joy', key: 'Am' },
  { id: '12', title: 'Let It Be', artist: 'The Beatles', key: 'C' },
];

export default function Home() {
  const [activeTab, setActiveTab] = useState('week');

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
          </div>

          <div className="song-list top-songs-list">
            {MOCK_TOP_SONGS[activeTab].map((song, idx) => (
              <Link to={`/song/${song.id}`} key={song.id} className="song-card glass-panel">
                <span className="rank">#{idx + 1}</span>
                <div className="song-info">
                  <h3>{song.title}</h3>
                  <p>{song.artist}</p>
                </div>
                <span className="key-badge">{song.key}</span>
              </Link>
            ))}
          </div>
        </aside>

        <main className="recent-chords">
          <div className="section-header">
            <Clock size={20} color="var(--accent-primary)" />
            <h2>Recently Added & All Chords</h2>
          </div>
          <div className="song-grid">
            {MOCK_RECENT_SONGS.map(song => (
              <Link to={`/song/${song.id}`} key={song.id} className="song-card glass-panel">
                <div className="song-icon">
                  <Music size={24} color="var(--text-secondary)" />
                </div>
                <div className="song-info">
                  <h3>{song.title}</h3>
                  <p>{song.artist}</p>
                </div>
                <span className="key-badge">{song.key}</span>
              </Link>
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}
