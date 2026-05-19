import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import { Pie } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';

ChartJS.register(ArcElement, Tooltip, Legend);

const Dashboard = () => {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);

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

  if (loading) return <div className="container mt-4 text-center">Loading dashboard...</div>;

  const pendingCount = complaints.filter(c => c.status === 'Pending').length;
  const resolvedCount = complaints.filter(c => c.status === 'Resolved').length;
  const highPriorityCount = complaints.filter(c => c.aiPriority === 'High' || c.aiPriority === 'Critical').length;

  const chartData = {
    labels: ['Pending', 'Resolved', 'In Progress', 'Rejected'],
    datasets: [
      {
        data: [
          pendingCount,
          resolvedCount,
          complaints.filter(c => c.status === 'In Progress').length,
          complaints.filter(c => c.status === 'Rejected').length,
        ],
        backgroundColor: [
          '#f59e0b', // warning
          '#10b981', // success
          '#3b82f6', // info
          '#ef4444', // danger
        ],
        borderWidth: 1,
      },
    ],
  };

  return (
    <div className="container mt-4">
      <div className="flex justify-between items-center mb-4">
        <h2>My Dashboard</h2>
        <Link to="/complaints/new" className="btn btn-primary">+ New Complaint</Link>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginBottom: '2rem' }}>
        <div className="card text-center">
          <h3 style={{ fontSize: '2rem', color: 'var(--primary-color)' }}>{complaints.length}</h3>
          <p className="text-muted">Total Complaints</p>
        </div>
        <div className="card text-center">
          <h3 style={{ fontSize: '2rem', color: 'var(--warning-color)' }}>{pendingCount}</h3>
          <p className="text-muted">Pending</p>
        </div>
        <div className="card text-center">
          <h3 style={{ fontSize: '2rem', color: 'var(--success-color)' }}>{resolvedCount}</h3>
          <p className="text-muted">Resolved</p>
        </div>
        <div className="card text-center">
          <h3 style={{ fontSize: '2rem', color: 'var(--danger-color)' }}>{highPriorityCount}</h3>
          <p className="text-muted">High Priority</p>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '2rem' }}>
        <div className="card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <h3 className="mb-4">Status Overview</h3>
          <div style={{ width: '250px' }}>
            {complaints.length > 0 ? <Pie data={chartData} /> : <p className="text-muted">No data</p>}
          </div>
        </div>

        <div className="card">
          <div className="flex justify-between items-center mb-4">
            <h3>Recent Complaints</h3>
            <Link to="/complaints" className="btn btn-outline" style={{ fontSize: '0.875rem' }}>View All</Link>
          </div>
          {complaints.length === 0 ? (
            <p className="text-muted">You haven't filed any complaints yet.</p>
          ) : (
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid var(--border-color)' }}>
                    <th style={{ padding: '0.75rem' }}>Title</th>
                    <th style={{ padding: '0.75rem' }}>Category</th>
                    <th style={{ padding: '0.75rem' }}>Status</th>
                    <th style={{ padding: '0.75rem' }}>Priority</th>
                  </tr>
                </thead>
                <tbody>
                  {complaints.slice(0, 5).map(c => (
                    <tr key={c._id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                      <td style={{ padding: '0.75rem' }}><Link to={`/complaints/${c._id}`}>{c.title}</Link></td>
                      <td style={{ padding: '0.75rem' }}>{c.category}</td>
                      <td style={{ padding: '0.75rem' }}>
                        <span style={{ 
                          padding: '0.25rem 0.5rem', 
                          borderRadius: '999px', 
                          fontSize: '0.75rem',
                          backgroundColor: c.status === 'Pending' ? '#fef3c7' : c.status === 'Resolved' ? '#d1fae5' : '#e0e7ff',
                          color: c.status === 'Pending' ? '#b45309' : c.status === 'Resolved' ? '#047857' : '#3730a3'
                        }}>
                          {c.status}
                        </span>
                      </td>
                      <td style={{ padding: '0.75rem' }}>{c.aiPriority}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
