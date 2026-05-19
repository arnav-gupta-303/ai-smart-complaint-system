import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';

const ComplaintList = () => {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');

  useEffect(() => {
    fetchComplaints();
  }, []);

  const fetchComplaints = async () => {
    try {
      const res = await api.get('/complaints');
      setComplaints(res.data.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await api.get(`/complaints/search?location=${searchTerm}`);
      setComplaints(res.data.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleFilter = async (e) => {
    const value = e.target.value;
    setCategoryFilter(value);
    setLoading(true);
    try {
      let url = '/complaints';
      if (value) {
        url = `/complaints/filter?category=${value}`;
      }
      const res = await api.get(url);
      setComplaints(res.data.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const clearFilters = () => {
    setSearchTerm('');
    setCategoryFilter('');
    setLoading(true);
    fetchComplaints();
  };

  return (
    <div className="container mt-4">
      <div className="flex justify-between items-center mb-4">
        <h2>Complaints List</h2>
        <Link to="/complaints/new" className="btn btn-primary">+ New Complaint</Link>
      </div>

      <div className="card mb-4" style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'flex-end' }}>
        <form onSubmit={handleSearch} style={{ display: 'flex', gap: '0.5rem', flex: '1', minWidth: '250px' }}>
          <div className="form-group" style={{ marginBottom: 0, flex: '1' }}>
            <label style={{ fontSize: '0.875rem' }}>Search by Location</label>
            <input 
              type="text" 
              className="form-control" 
              placeholder="e.g. Ghaziabad" 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <button type="submit" className="btn btn-primary" style={{ height: 'max-content', alignSelf: 'flex-end' }}>Search</button>
        </form>

        <div className="form-group" style={{ marginBottom: 0, flex: '1', minWidth: '200px' }}>
          <label style={{ fontSize: '0.875rem' }}>Filter by Category</label>
          <select className="form-control" value={categoryFilter} onChange={handleFilter}>
            <option value="">All Categories</option>
            <option value="Water Supply">Water Supply</option>
            <option value="Electricity">Electricity</option>
            <option value="Garbage">Garbage</option>
            <option value="Road Damage">Road Damage</option>
            <option value="Internet">Internet</option>
            <option value="Other">Other</option>
          </select>
        </div>

        <button onClick={clearFilters} className="btn btn-outline" style={{ height: 'max-content' }}>Clear</button>
      </div>

      {loading ? (
        <div className="text-center">Loading...</div>
      ) : (
        <div className="card" style={{ padding: '0', overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--border-color)', backgroundColor: 'var(--bg-color)' }}>
                <th style={{ padding: '1rem' }}>Title</th>
                <th style={{ padding: '1rem' }}>Category</th>
                <th style={{ padding: '1rem' }}>Location</th>
                <th style={{ padding: '1rem' }}>Status</th>
                <th style={{ padding: '1rem' }}>Priority</th>
                <th style={{ padding: '1rem' }}>Date</th>
                <th style={{ padding: '1rem' }}>Action</th>
              </tr>
            </thead>
            <tbody>
              {complaints.length === 0 ? (
                <tr>
                  <td colSpan="7" className="text-center" style={{ padding: '2rem' }}>No complaints found.</td>
                </tr>
              ) : (
                complaints.map(c => (
                  <tr key={c._id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                    <td style={{ padding: '1rem' }}>{c.title}</td>
                    <td style={{ padding: '1rem' }}>{c.category}</td>
                    <td style={{ padding: '1rem' }}>{c.location}</td>
                    <td style={{ padding: '1rem' }}>
                      <span style={{ 
                        padding: '0.25rem 0.5rem', 
                        borderRadius: '999px', 
                        fontSize: '0.75rem',
                        backgroundColor: c.status === 'Pending' ? '#fef3c7' : c.status === 'Resolved' ? '#d1fae5' : c.status === 'Rejected' ? '#fee2e2' : '#e0e7ff',
                        color: c.status === 'Pending' ? '#b45309' : c.status === 'Resolved' ? '#047857' : c.status === 'Rejected' ? '#991b1b' : '#3730a3'
                      }}>
                        {c.status}
                      </span>
                    </td>
                    <td style={{ padding: '1rem' }}>{c.aiPriority}</td>
                    <td style={{ padding: '1rem' }}>{new Date(c.createdAt).toLocaleDateString()}</td>
                    <td style={{ padding: '1rem' }}>
                      <Link to={`/complaints/${c._id}`} className="btn btn-outline" style={{ padding: '0.25rem 0.5rem', fontSize: '0.875rem' }}>View</Link>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default ComplaintList;
