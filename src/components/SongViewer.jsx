import React, { useState, useEffect, useRef } from 'react';
import { parseChords } from '../utils/chordParser';
import './SongViewer.css';
import { Settings, Play, Pause, ChevronUp, ChevronDown, Type, Loader2, Eye, Music2, Gauge, Key } from 'lucide-react';

export default function SongViewer({ songSlug }) {
  const [fontSize, setFontSize] = useState(16);
  const [isPlaying, setIsPlaying] = useState(false);
  const [scrollSpeed, setScrollSpeed] = useState(8);
  const [song, setSong] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const fetchedSlug = useRef(null);
  
  useEffect(() => {
    const fetchSong = async () => {
      try {
        setIsLoading(true);
        const response = await fetch(`http://localhost:8000/api/songs/${songSlug}`);
        if (!response.ok) throw new Error('Song not found');
        const data = await response.json();
        setSong(data);
      } catch (err) {
        console.error('Error fetching song:', err);
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };

    if (songSlug && fetchedSlug.current !== songSlug) {
      fetchSong();
      fetchedSlug.current = songSlug;
    }
  }, [songSlug]);

  useEffect(() => {
    let interval;
    if (isPlaying) {
      // mapping speed 1-10 to interval ms (lower is faster)
      const speedMap = { 1: 600, 2: 450, 3: 300, 4: 200, 5: 150, 6: 100, 7: 70, 8: 50, 9: 30, 10: 15 };
      interval = setInterval(() => {
        window.scrollBy(0, 1);
      }, speedMap[scrollSpeed]);
    }
    return () => clearInterval(interval);
  }, [isPlaying, scrollSpeed]);

  if (isLoading) {
    return (
      <div className="song-viewer-container glass-panel" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '400px' }}>
        <Loader2 className="animate-spin" size={48} color="var(--accent-primary)" />
      </div>
    );
  }

  if (error || !song) {
    return (
      <div className="song-viewer-container glass-panel" style={{ textAlign: 'center', padding: '4rem' }}>
        <h2 style={{ color: 'var(--accent-primary)' }}>Error</h2>
        <p>{error || 'Song not found'}</p>
      </div>
    );
  }

  // Parse the song lines
  const parsedLines = parseChords(song.content);

  return (
    <div className="song-viewer-container glass-panel">
      {/* TOOLBAR */}
      <div className="toolbar">
        <div className="toolbar-group">
          <button className="toolbar-btn" onClick={() => setFontSize(f => Math.max(12, f - 2))}>
            <Type size={16} /> <ChevronDown size={14} />
          </button>
          <span className="toolbar-text" style={{ minWidth: '40px', textAlign: 'center' }}>{fontSize}px</span>
          <button className="toolbar-btn" onClick={() => setFontSize(f => Math.min(32, f + 2))}>
            <Type size={16} /> <ChevronUp size={14} />
          </button>
        </div>
        
        <div className="toolbar-group">
          <button className="toolbar-btn" onClick={() => setScrollSpeed(s => Math.max(1, s - 1))} disabled={scrollSpeed === 1} style={{ opacity: scrollSpeed === 1 ? 0.5 : 1 }}>
            <ChevronDown size={14} />
          </button>
          <span className="toolbar-text" style={{ minWidth: '60px', textAlign: 'center' }}>Spd: {scrollSpeed}</span>
          <button className="toolbar-btn" onClick={() => setScrollSpeed(s => Math.min(10, s + 1))} disabled={scrollSpeed === 10} style={{ opacity: scrollSpeed === 10 ? 0.5 : 1 }}>
            <ChevronUp size={14} />
          </button>

          <button className="toolbar-btn btn-primary" onClick={() => setIsPlaying(!isPlaying)}>
            {isPlaying ? <Pause size={18} /> : <Play size={18} />}
            <span>{isPlaying ? 'Stop' : 'Auto Scroll'}</span>
          </button>
        </div>
      </div>

      {/* HEADER */}
      <div className="song-header">
        <h1 className="song-title gradient-text">{song.title}</h1>
        <div className="song-meta-header">
          <h2 className="song-artist">{Array.isArray(song.artist) ? song.artist.join(', ') : song.artist}</h2>
          
          <div className="song-badges">
            {song.genre && (
              <span className="meta-badge genre-badge">
                <Music2 size={14} /> {song.genre}
              </span>
            )}
            {song.original_key && (
              <span className="meta-badge key-badge">
                <Key size={14} /> Key: {song.original_key}
              </span>
            )}
            {song.difficulty && (
              <span className={`meta-badge difficulty-${song.difficulty.toLowerCase()}`}>
                <Gauge size={14} /> {song.difficulty}
              </span>
            )}
            {song.views !== undefined && (
              <span className="views-badge-large">
                <Eye size={18} /> {song.views} views
              </span>
            )}
          </div>
        </div>
      </div>

      {/* CONTENT */}
      <div className="song-content" style={{ fontSize: `${fontSize}px` }}>
        {parsedLines.map((lineSegments, lineIdx) => (
          <div key={lineIdx} className="lyric-line">
            {lineSegments.map((segment, segIdx) => (
              <span key={segIdx} className="lyric-segment">
                {segment.chord && <span className="chord">{segment.chord}</span>}
                <span className="text">{segment.text}</span>
              </span>
            ))}
            {/* If the line is completely empty, render a space to keep height */}
            {lineSegments.length === 1 && !lineSegments[0].chord && !lineSegments[0].text && (
              <span className="text">&nbsp;</span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
