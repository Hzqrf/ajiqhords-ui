import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import SongViewer from '../components/SongViewer';
import CommentSection from '../components/CommentSection';

export default function Song() {
  const { slug } = useParams();

  // In a real app we'd fetch song data by ID here. 
  // For now, SongViewer loads MOCK_SONG by default.

  return (
    <div>
      <div style={{ marginBottom: '1rem' }}>
        <Link to="/" style={{ 
          display: 'inline-flex', 
          alignItems: 'center', 
          gap: '0.5rem', 
          color: 'var(--text-secondary)',
          textDecoration: 'none',
          fontWeight: 500
        }}>
          <ArrowLeft size={16} /> Back to Chords
        </Link>
      </div>
      <SongViewer songSlug={slug} />
      <div style={{ marginTop: '2rem' }}>
        <CommentSection songId={slug} />
      </div>
    </div>
  );
}
