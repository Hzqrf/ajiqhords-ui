import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock, Plus, Save, LogOut, Loader2, Music, CheckCircle2, Pencil, Trash2, X } from 'lucide-react';
import './Admin.css';

export default function Admin() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [successMessage, setSuccessMessage] = useState('Song published successfully!');
  
  // Management state
  const [songs, setSongs] = useState([]);
  const [isTableLoading, setIsTableLoading] = useState(false);
  const [editingId, setEditingId] = useState(null);
  
  const navigate = useNavigate();

  // Form state
  const [formData, setFormData] = useState({
    title: '',
    artist: '',
    playlist: '',
    original_key: '',
    difficulty: 'Medium',
    content: ''
  });

  useEffect(() => {
    const token = sessionStorage.getItem('admin_token');
    if (token === 'ajiq-secret-admin') {
      setIsAuthenticated(true);
      fetchSongs();
    }
  }, []);

  const fetchSongs = async () => {
    setIsTableLoading(true);
    try {
      const response = await fetch('http://localhost:8000/api/songs/?limit=100');
      if (response.ok) {
        const data = await response.json();
        setSongs(data);
      }
    } catch (err) {
      console.error('Error fetching songs:', err);
    } finally {
      setIsTableLoading(false);
    }
  };

  const handleLogin = (e) => {
    e.preventDefault();
    if (password === 'ajiq-secret-admin') {
      sessionStorage.setItem('admin_token', password);
      setIsAuthenticated(true);
      setError('');
      fetchSongs();
    } else {
      setError('Invalid admin password');
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem('admin_token');
    setIsAuthenticated(false);
    setSuccess(false);
    setEditingId(null);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      const artists = formData.artist.split(',').map(a => a.trim()).filter(a => a !== '');
      
      const url = editingId 
        ? `http://localhost:8000/api/songs/${editingId}`
        : 'http://localhost:8000/api/songs/';
      
      const method = editingId ? 'PUT' : 'POST';

      const response = await fetch(url, {
        method: method,
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${sessionStorage.getItem('admin_token')}`
        },
        body: JSON.stringify({
          ...formData,
          artist: artists
        })
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.detail || `Failed to ${editingId ? 'update' : 'add'} song`);
      }

      setSuccessMessage(editingId ? 'Song updated successfully!' : 'Song published successfully!');
      setSuccess(true);
      resetForm();
      fetchSongs();
      
      setTimeout(() => setSuccess(false), 5000);

    } catch (err) {
      console.error('Error saving song:', err);
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleEdit = async (songShort) => {
    setIsLoading(true);
    setError('');
    try {
      const response = await fetch(`http://localhost:8000/api/songs/${songShort.slug}`);
      if (!response.ok) throw new Error('Failed to fetch song details');
      
      const songDetails = await response.json();
      
      setFormData({
        title: songDetails.title,
        artist: Array.isArray(songDetails.artist) ? songDetails.artist.join(', ') : songDetails.artist,
        playlist: songDetails.playlist || '',
        original_key: songDetails.original_key || '',
        difficulty: songDetails.difficulty || 'Medium',
        content: songDetails.content
      });
      
      setEditingId(songShort.id);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async (id, title) => {
    if (!window.confirm(`Are you sure you want to delete "${title}"?`)) return;
    
    try {
      const response = await fetch(`http://localhost:8000/api/songs/${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${sessionStorage.getItem('admin_token')}`
        }
      });

      if (!response.ok) throw new Error('Failed to delete song');
      
      setSongs(prev => prev.filter(s => s.id !== id));
      if (editingId === id) resetForm();
      
    } catch (err) {
      setError(err.message);
    }
  };

  const resetForm = () => {
    setFormData({
      title: '',
      artist: '',
      playlist: '',
      original_key: '',
      difficulty: 'Medium',
      content: ''
    });
    setEditingId(null);
  };

  if (!isAuthenticated) {
    return (
      <div className="admin-container glass-panel">
        <div className="admin-header">
          <div className="icon-wrapper" style={{ display: 'flex', justifyContent: 'center', marginBottom: '1rem' }}>
            <Lock size={48} color="var(--accent-primary)" />
          </div>
          <h1 className="admin-title gradient-text">Admin Access</h1>
          <p className="admin-subtitle">Please enter your password to manage chords</p>
        </div>

        <div className="login-screen">
          <form className="login-form" onSubmit={handleLogin}>
            <input 
              type="password" 
              placeholder="Admin Password" 
              className="password-input"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoFocus
            />
            {error && <div className="error-message">{error}</div>}
            <button type="submit" className="login-btn">Login</button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-container glass-panel">
      <div className="admin-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', textAlign: 'left' }}>
        <div>
          <h1 className="admin-title gradient-text">{editingId ? 'Edit Song' : 'Add New Song'}</h1>
          <p className="admin-subtitle">{editingId ? `Updating details for "${formData.title}"` : 'Create a new entry in the premium database'}</p>
        </div>
        <button onClick={handleLogout} className="btn-logout" title="Logout">
          <LogOut size={18} />
        </button>
      </div>

      {success && (
        <div className="success-message">
          <CheckCircle2 size={32} color="#10b981" style={{ marginBottom: '0.5rem' }} />
          <h3>{successMessage}</h3>
        </div>
      )}

      {error && <div className="error-message" style={{ marginBottom: '2rem' }}>{error}</div>}

      <form className="song-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label className="form-label">Song Title</label>
          <input 
            type="text" 
            name="title"
            placeholder="e.g. It Will Rain" 
            className="form-input"
            value={formData.title}
            onChange={handleInputChange}
            required
          />
        </div>

        <div className="form-group">
          <label className="form-label">Artist(s)</label>
          <input 
            type="text" 
            name="artist"
            placeholder="e.g. Bruno Mars (use comma for multiple)" 
            className="form-input"
            value={formData.artist}
            onChange={handleInputChange}
            required
          />
        </div>

        <div className="form-group">
          <label className="form-label">Playlist / Genre</label>
          <input 
            type="text" 
            name="playlist"
            placeholder="e.g. Pop, Acoustic, etc." 
            className="form-input"
            value={formData.playlist}
            onChange={handleInputChange}
          />
        </div>

        <div className="form-group">
          <label className="form-label">Original Key</label>
          <input 
            type="text" 
            name="original_key"
            placeholder="e.g. C, G#m, etc." 
            className="form-input"
            value={formData.original_key}
            onChange={handleInputChange}
          />
        </div>

        <div className="form-group">
          <label className="form-label">Difficulty</label>
          <select 
            name="difficulty"
            className="form-select"
            value={formData.difficulty}
            onChange={handleInputChange}
          >
            <option value="Easy">Easy</option>
            <option value="Medium">Medium</option>
            <option value="Hard">Hard</option>
          </select>
        </div>

        <div className="form-group full-width">
          <label className="form-label">Chord Content (Markdown with brackets)</label>
          <textarea 
            name="content"
            placeholder="[C] If you ever [Em] leave me, baby..." 
            className="form-textarea"
            value={formData.content}
            onChange={handleInputChange}
            required
          />
        </div>

        <div className="form-actions">
          {editingId && (
            <button type="button" onClick={resetForm} className="btn-cancel">
              Cancel Edit
            </button>
          )}
          <button type="submit" className="btn-submit" disabled={isLoading}>
            {isLoading ? (
              <>
                <Loader2 size={20} className="animate-spin" />
                <span>Saving...</span>
              </>
            ) : (
              <>
                {editingId ? <Save size={20} /> : <Plus size={20} />}
                <span>{editingId ? 'Update Song' : 'Publish Song'}</span>
              </>
            )}
          </button>
        </div>
      </form>

      {/* MANAGEMENT TABLE */}
      <div className="management-section">
        <div className="section-header">
          <h2 className="gradient-text">Manage Library</h2>
          <span className="badge">{songs.length} Songs</span>
        </div>

        {isTableLoading ? (
          <div className="loading-table">
            <Loader2 className="animate-spin" size={32} />
            <p>Fetching your library...</p>
          </div>
        ) : (
          <div className="table-container">
            <table className="management-table">
              <thead>
                <tr>
                  <th>Title</th>
                  <th>Artist</th>
                  <th>Key</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {songs.map(song => (
                  <tr key={song.id}>
                    <td><strong>{song.title}</strong></td>
                    <td>{Array.isArray(song.artist) ? song.artist.join(', ') : song.artist}</td>
                    <td><span className="key-badge-small">{song.original_key || '-'}</span></td>
                    <td>
                      <div className="cell-actions">
                        <button onClick={() => handleEdit(song)} className="action-btn edit" title="Edit">
                          <Pencil size={14} />
                        </button>
                        <button onClick={() => handleDelete(song.id, song.title)} className="action-btn delete" title="Delete">
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
