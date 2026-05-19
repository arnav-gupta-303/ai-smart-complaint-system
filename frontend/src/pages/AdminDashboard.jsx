import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { Bar } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js';
import { Link } from 'react-router-dom';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const AdminDashboard = () => {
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

  if (loading) return <div className="container mt-4 text-center">Loading Admin Dashboard...</div>;

  const categories = ['Water Supply', 'Electricity', 'Garbage', 'Road Damage', 'Internet', 'Other'];
  const categoryCounts = categories.map(cat => complaints.filter(c => c.category === cat).length);

  const barChartData = {
    labels: categories,
    datasets: [
      {
        label: 'Number of Complaints',
        data: categoryCounts,
        backgroundColor: 'rgba(79, 70, 229, 0.6)',
        borderColor: 'rgba(79, 70, 229, 1)',
        borderWidth: 1,
      },
    ],
  };

  const barChartOptions = {
    responsive: true,
    plugins: {
      legend: { position: 'top' },
      title: { display: true, text: 'Complaints by Category' },
    },
  };

  return (
    <div className="container mt-4">
      <h2>Admin Dashboard</h2>
      <p className="text-muted mb-4">System-wide overview of all complaints</p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginBottom: '2rem' }}>
        <div className="card text-center" style={{ borderLeft: '4px solid var(--info-color)' }}>
          <h3 style={{ fontSize: '2rem' }}>{complaints.length}</h3>
          <p className="text-muted">Total System Complaints</p>
        </div>
        <div className="card text-center" style={{ borderLeft: '4px solid var(--danger-color)' }}>
          <h3 style={{ fontSize: '2rem' }}>{complaints.filter(c => c.aiPriority === 'Critical').length}</h3>
          <p className="text-muted">Critical Priority</p>
        </div>
        <div className="card text-center" style={{ borderLeft: '4px solid var(--warning-color)' }}>
          <h3 style={{ fontSize: '2rem' }}>{complaints.filter(c => c.status === 'Pending').length}</h3>
          <p className="text-muted">Pending Review</p>
        </div>
        <div className="card text-center" style={{ borderLeft: '4px solid var(--success-color)' }}>
          <h3 style={{ fontSize: '2rem' }}>{complaints.filter(c => c.status === 'Resolved').length}</h3>
          <p className="text-muted">Successfully Resolved</p>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', marginBottom: '2rem' }}>
        <div className="card">
          <Bar data={barChartData} options={barChartOptions} />
        </div>
        <div className="card">
          <div className="flex justify-between items-center mb-4">
            <h3>Recent Critical Complaints</h3>
            <Link to="/complaints" className="btn btn-outline" style={{ fontSize: '0.875rem' }}>Manage All</Link>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {complaints.filter(c => c.aiPriority === 'Critical' || c.aiPriority === 'High').slice(0, 5).map(c => (
              <div key={c._id} style={{ padding: '0.75rem', border: '1px solid var(--border-color)', borderRadius: '0.25rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <h4 style={{ margin: 0, fontSize: '1rem' }}><Link to={`/complaints/${c._id}`}>{c.title}</Link></h4>
                  <p className="text-muted" style={{ margin: 0, fontSize: '0.875rem' }}>{c.location} • {new Date(c.createdAt).toLocaleDateString()}</p>
                </div>
                <span style={{ backgroundColor: '#fee2e2', color: '#991b1b', padding: '0.25rem 0.5rem', borderRadius: '0.25rem', fontSize: '0.75rem', fontWeight: 'bold' }}>
                  {c.aiPriority}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
