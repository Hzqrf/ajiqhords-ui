import React, { useState, useEffect } from 'react';
import { parseChords } from '../utils/chordParser';
import './SongViewer.css';
import { Settings, Play, Pause, ChevronUp, ChevronDown, Type } from 'lucide-react';

const MOCK_SONG = {
  title: "It Will Rain",
  artist: "Bruno Mars",
  key: "C",
  content: `[C]If you ever leave me, baby
Leave some morphological [Em]water at my door
[C]Cause it would take a whole lot of medication
To realize what we [Em]used to have, we don't have it anymore

[F]There's no religion that could save me
No matter how [Em]long my knees are on the floor (Ooh)
[Dm]So keep in mind all the sacrifices I'm makin'
[G]To keep you by my side
[G]To keep you from walkin' out the door

Chorus:
Cause there'll be no [F]sunlight
[G]If I lose [C]you, baby
There'll be no [F]clear skies
[G]If I lose [C]you, baby
Just like the [F]clouds
My [G]eyes will do the [E7]same, if you walk a[Am]way
[Am]Everyday it will [Dm]rain
[G]Rain, [C]ra-a-a-ain`
};

export default function SongViewer() {
  const [fontSize, setFontSize] = useState(16);
  const [isPlaying, setIsPlaying] = useState(false);
  const [scrollSpeed, setScrollSpeed] = useState(3);
  
  // Parse the song lines
  const parsedLines = parseChords(MOCK_SONG.content);

  useEffect(() => {
    let interval;
    if (isPlaying) {
      // mapping speed 1-5 to interval ms (lower is faster)
      const speedMap = { 1: 100, 2: 70, 3: 50, 4: 30, 5: 15 };
      interval = setInterval(() => {
        window.scrollBy(0, 1);
      }, speedMap[scrollSpeed]);
    }
    return () => clearInterval(interval);
  }, [isPlaying, scrollSpeed]);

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
          <button className="toolbar-btn" onClick={() => setScrollSpeed(s => Math.min(5, s + 1))} disabled={scrollSpeed === 5} style={{ opacity: scrollSpeed === 5 ? 0.5 : 1 }}>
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
        <h1 className="song-title gradient-text">{MOCK_SONG.title}</h1>
        <h2 className="song-artist">{MOCK_SONG.artist}</h2>
        <div className="song-meta">
          <span className="badge">Key: {MOCK_SONG.key}</span>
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
