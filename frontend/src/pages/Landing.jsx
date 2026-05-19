import React from 'react';
import { Link } from 'react-router-dom';

const Landing = () => {
  return (
    <div className="container" style={{ paddingTop: '4rem', textAlign: 'center' }}>
      <h1 style={{ fontSize: '3rem', marginBottom: '1rem', color: 'var(--primary-color)' }}>
        AI Smart Complaint Management System
      </h1>
      <p style={{ fontSize: '1.25rem', color: 'var(--text-muted)', maxWidth: '600px', margin: '0 auto 2rem' }}>
        Report municipal issues quickly. Our AI system analyzes your complaint, detects the priority, and routes it to the correct department automatically.
      </p>
      
      <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', marginBottom: '4rem' }}>
        <Link to="/signup" className="btn btn-primary" style={{ fontSize: '1.125rem', padding: '0.75rem 2rem' }}>
          Get Started
        </Link>
        <Link to="/login" className="btn btn-outline" style={{ fontSize: '1.125rem', padding: '0.75rem 2rem' }}>
          Login
        </Link>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem', textAlign: 'left' }}>
        <div className="card">
          <h3 style={{ marginBottom: '0.5rem' }}>AI Powered Analysis</h3>
          <p className="text-muted">Automatically detect the urgency of issues and route them to the appropriate department.</p>
        </div>
        <div className="card">
          <h3 style={{ marginBottom: '0.5rem' }}>Real-time Tracking</h3>
          <p className="text-muted">Monitor the status of your complaints in real-time from your personal dashboard.</p>
        </div>
        <div className="card">
          <h3 style={{ marginBottom: '0.5rem' }}>Secure & Reliable</h3>
          <p className="text-muted">Built with robust security to ensure your data and complaints are handled safely.</p>
        </div>
      </div>
    </div>
  );
};

export default Landing;
