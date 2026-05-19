import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';
import { AuthContext } from '../context/AuthContext';
import { AlertTriangle, MapPin, Tag, Calendar, User, Info, Building } from 'lucide-react';

const ComplaintDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);
  const [complaint, setComplaint] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [status, setStatus] = useState('');
  const [updating, setUpdating] = useState(false);

  useEffect(() => {
    fetchComplaint();
  }, [id]);

  const fetchComplaint = async () => {
    try {
      const res = await api.get(`/complaints/${id}`);
      setComplaint(res.data.data);
      setStatus(res.data.data.status);
    } catch (err) {
      setError('Failed to load complaint details.');
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (e) => {
    const newStatus = e.target.value;
    setStatus(newStatus);
    setUpdating(true);
    try {
      await api.put(`/complaints/${id}`, { status: newStatus });
      setComplaint({ ...complaint, status: newStatus });
    } catch (err) {
      alert('Failed to update status');
    } finally {
      setUpdating(false);
    }
  };

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this complaint?')) {
      try {
        await api.delete(`/complaints/${id}`);
        navigate('/complaints');
      } catch (err) {
        alert('Failed to delete complaint');
      }
    }
  };

  if (loading) return <div className="container mt-4 text-center">Loading...</div>;
  if (error) return <div className="container mt-4 text-center text-danger">{error}</div>;
  if (!complaint) return null;

  return (
    <div className="container mt-4">
      <div className="flex justify-between items-center mb-4">
        <h2>Complaint Details</h2>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          {(user.role === 'admin' || user._id === complaint.user?._id) && (
            <button onClick={handleDelete} className="btn btn-danger">Delete</button>
          )}
          <button onClick={() => navigate(-1)} className="btn btn-outline">Back</button>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem' }}>
        <div>
          <div className="card">
            <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: 'var(--primary-color)' }}>{complaint.title}</h3>
            
            <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', color: 'var(--text-muted)' }}>
                <User size={16} /> {complaint.name}
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', color: 'var(--text-muted)' }}>
                <Calendar size={16} /> {new Date(complaint.createdAt).toLocaleString()}
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', color: 'var(--text-muted)' }}>
                <MapPin size={16} /> {complaint.location}
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', color: 'var(--text-muted)' }}>
                <Tag size={16} /> {complaint.category}
              </span>
            </div>

            <div style={{ marginBottom: '1.5rem' }}>
              <h4 style={{ marginBottom: '0.5rem' }}>Description</h4>
              <p style={{ whiteSpace: 'pre-wrap', backgroundColor: 'var(--bg-color)', padding: '1rem', borderRadius: '0.5rem' }}>
                {complaint.description}
              </p>
            </div>

            {user.role === 'admin' && (
              <div style={{ padding: '1rem', borderTop: '1px solid var(--border-color)', marginTop: '1rem' }}>
                <h4 style={{ marginBottom: '0.5rem' }}>Update Status</h4>
                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                  <select className="form-control" value={status} onChange={handleStatusChange} disabled={updating} style={{ width: '200px' }}>
                    <option value="Pending">Pending</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Resolved">Resolved</option>
                    <option value="Rejected">Rejected</option>
                  </select>
                  {updating && <span className="text-muted">Updating...</span>}
                </div>
              </div>
            )}
          </div>
        </div>

        <div>
          <div className="card" style={{ border: '2px solid var(--primary-color)', backgroundColor: '#f5f3ff' }}>
            <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem', color: 'var(--primary-color)' }}>
              <AlertTriangle size={20} /> AI Analysis
            </h3>
            
            <div style={{ marginBottom: '1rem' }}>
              <h4 style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginBottom: '0.25rem' }}>Priority Level</h4>
              <span style={{ 
                padding: '0.25rem 0.75rem', 
                borderRadius: '999px', 
                fontWeight: 'bold',
                backgroundColor: complaint.aiPriority === 'Critical' ? '#fee2e2' : complaint.aiPriority === 'High' ? '#fef3c7' : '#e0e7ff',
                color: complaint.aiPriority === 'Critical' ? '#991b1b' : complaint.aiPriority === 'High' ? '#92400e' : '#3730a3'
              }}>
                {complaint.aiPriority}
              </span>
            </div>

            <div style={{ marginBottom: '1rem' }}>
              <h4 style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginBottom: '0.25rem', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                <Building size={14} /> Recommended Department
              </h4>
              <p style={{ fontWeight: '500' }}>{complaint.aiDepartment}</p>
            </div>

            <div style={{ marginBottom: '1rem' }}>
              <h4 style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginBottom: '0.25rem', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                <Info size={14} /> AI Summary
              </h4>
              <p style={{ fontSize: '0.875rem' }}>{complaint.aiSummary}</p>
            </div>

            <div>
              <h4 style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginBottom: '0.25rem' }}>Auto Response Draft</h4>
              <p style={{ fontSize: '0.875rem', fontStyle: 'italic', backgroundColor: 'white', padding: '0.75rem', borderRadius: '0.25rem', border: '1px dashed var(--primary-color)' }}>
                "{complaint.aiResponse}"
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ComplaintDetail;
