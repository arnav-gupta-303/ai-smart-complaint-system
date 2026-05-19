import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

const ComplaintForm = () => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'Water Supply',
    location: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const res = await api.post('/complaints', formData);
      if (res.data.success) {
        navigate('/complaints');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Error submitting complaint');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mt-4" style={{ display: 'flex', justifyContent: 'center' }}>
      <div className="card" style={{ width: '100%', maxWidth: '600px' }}>
        <h2 className="mb-4">Register New Complaint</h2>
        {error && <div style={{ color: 'white', backgroundColor: 'var(--danger-color)', padding: '0.5rem', borderRadius: '4px', marginBottom: '1rem' }}>{error}</div>}
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Complaint Title</label>
            <input 
              type="text" 
              name="title"
              className="form-control" 
              value={formData.title} 
              onChange={handleChange} 
              required 
            />
          </div>
          
          <div className="form-group">
            <label>Category</label>
            <select 
              name="category"
              className="form-control" 
              value={formData.category} 
              onChange={handleChange} 
              required
            >
              <option value="Water Supply">Water Supply</option>
              <option value="Electricity">Electricity</option>
              <option value="Garbage">Garbage</option>
              <option value="Road Damage">Road Damage</option>
              <option value="Internet">Internet</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div className="form-group">
            <label>Location</label>
            <input 
              type="text" 
              name="location"
              className="form-control" 
              value={formData.location} 
              onChange={handleChange} 
              placeholder="E.g., Ghaziabad, Sector 62"
              required 
            />
          </div>

          <div className="form-group">
            <label>Description</label>
            <textarea 
              name="description"
              className="form-control" 
              rows="5"
              value={formData.description} 
              onChange={handleChange} 
              required 
            ></textarea>
            <small className="text-muted">Please provide as much detail as possible. Our AI will analyze this.</small>
          </div>

          <button type="submit" className="btn btn-primary" disabled={loading} style={{ width: '100%', marginTop: '1rem' }}>
            {loading ? 'Submitting & Analyzing (AI)...' : 'Submit Complaint'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default ComplaintForm;
