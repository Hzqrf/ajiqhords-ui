import React, { useState } from 'react';
import { Send, Music, User, MessageSquare, CheckCircle2, Loader2 } from 'lucide-react';
import './Request.css';

export default function Request() {
  const [formData, setFormData] = useState({
    title: '',
    artist: '',
    notes: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    try {
      const response = await fetch('http://localhost:8000/api/requests/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.detail || 'Failed to submit request');
      }
      
      setIsSubmitted(true);
      setFormData({ title: '', artist: '', notes: '' });
    } catch (err) {
      console.error('Error submitting request:', err);
      setError(err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSubmitted) {
    return (
      <div className="request-container">
        <div className="success-panel glass-panel">
          <CheckCircle2 size={64} color="var(--accent-primary)" />
          <h1 className="gradient-text">Request Submitted!</h1>
          <p>Thank you for your contribution. We'll review your request and add the chords as soon as possible.</p>
          <button className="btn-primary" onClick={() => setIsSubmitted(false)}>
            Request Another Song
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="request-container">
      <div className="request-header">
        <h1 className="gradient-text">Request a Song</h1>
        <p>Can't find what you're looking for? Let us know and we'll add it for you.</p>
      </div>

      <form className="request-form glass-panel" onSubmit={handleSubmit}>
        <div className="input-group">
          <label htmlFor="title">
            <Music size={18} />
            <span>Song Title</span>
          </label>
          <input
            type="text"
            id="title"
            name="title"
            placeholder="e.g. Bohemian Rhapsody"
            value={formData.title}
            onChange={handleChange}
            required
          />
        </div>

        <div className="input-group">
          <label htmlFor="artist">
            <User size={18} />
            <span>Artist Name</span>
          </label>
          <input
            type="text"
            id="artist"
            name="artist"
            placeholder="e.g. Queen"
            value={formData.artist}
            onChange={handleChange}
            required
          />
        </div>

        <div className="input-group">
          <label htmlFor="notes">
            <MessageSquare size={18} />
            <span>Additional Notes (Optional)</span>
          </label>
          <textarea
            id="notes"
            name="notes"
            placeholder="Link to video, specific version, or any other details..."
            value={formData.notes}
            onChange={handleChange}
            rows={4}
          />
        </div>

        {error && <p className="error-message">{error}</p>}

        <button type="submit" className="btn-primary submit-btn" disabled={isSubmitting}>
          {isSubmitting ? (
            <>
              <Loader2 className="animate-spin" size={20} />
              <span>Submitting...</span>
            </>
          ) : (
            <>
              <Send size={20} />
              <span>Send Request</span>
            </>
          )}
        </button>
      </form>
    </div>
  );
}
