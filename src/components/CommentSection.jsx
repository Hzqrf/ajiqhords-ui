import React, { useState, useEffect } from 'react';
import { MessageSquare, Send, User } from 'lucide-react';
import './CommentSection.css';

export default function CommentSection({ songId }) {
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState('');
  const [name, setName] = useState('');

  useEffect(() => {
    // Load comments from localStorage
    const savedComments = localStorage.getItem(`comments_${songId}`);
    if (savedComments) {
      setComments(JSON.parse(savedComments));
    }
  }, [songId]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!newComment.trim() || !name.trim()) return;

    const commentData = {
      id: Date.now().toString(),
      name: name.trim(),
      text: newComment.trim(),
      date: new Date().toISOString()
    };

    const updatedComments = [...comments, commentData];
    setComments(updatedComments);
    localStorage.setItem(`comments_${songId}`, JSON.stringify(updatedComments));
    
    setNewComment('');
  };

  const formatDate = (isoString) => {
    const options = { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' };
    return new Date(isoString).toLocaleDateString(undefined, options);
  };

  return (
    <div className="comment-section glass-panel">
      <div className="comment-header">
        <MessageSquare size={20} color="var(--accent-primary)" />
        <h2>Comments ({comments.length})</h2>
      </div>

      <form onSubmit={handleSubmit} className="comment-form">
        <div className="input-group">
          <input
            type="text"
            placeholder="Your Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className="comment-input name-input"
          />
        </div>
        <div className="input-group">
          <textarea
            placeholder="Add a comment..."
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            required
            className="comment-input"
            rows="3"
          />
        </div>
        <button type="submit" className="submit-btn" disabled={!newComment.trim() || !name.trim()}>
          <Send size={16} /> Post Comment
        </button>
      </form>

      <div className="comments-list">
        {comments.length === 0 ? (
          <p className="no-comments">No comments yet. Be the first to share your thoughts!</p>
        ) : (
          comments.map((comment) => (
            <div key={comment.id} className="comment-card">
              <div className="comment-avatar">
                <User size={20} color="var(--text-secondary)" />
              </div>
              <div className="comment-content">
                <div className="comment-meta">
                  <span className="comment-author">{comment.name}</span>
                  <span className="comment-date">{formatDate(comment.date)}</span>
                </div>
                <p className="comment-text">{comment.text}</p>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
