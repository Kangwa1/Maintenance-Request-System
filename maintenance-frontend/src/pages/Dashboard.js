import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import API from '../services/api';

function Dashboard() {
  const [reports, setReports] = useState([]);

  useEffect(() => { fetchReports(); }, []);

  const fetchReports = async () => {
    try {
      const res = await API.get('/reports/my-reports');
      setReports(res.data.slice(0, 5));
    } catch (err) { console.error(err); }
  };

  return (
    <div>
      <Header />
      <div style={{ textAlign: 'center', padding: '60px 20px', background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)', color: 'white' }}>
        <h1>Report Maintenance Issues</h1>
        <Link to="/new-report" style={{ display: 'inline-block', marginTop: '20px', padding: '12px 30px', background: '#e94560', color: 'white', textDecoration: 'none', borderRadius: '8px' }}>+ New Report</Link>
      </div>
      <div style={{ maxWidth: '1000px', margin: '40px auto', padding: '20px' }}>
        <h2>Your Recent Reports</h2>
        {reports.length === 0 ? <p>No reports yet. <Link to="/new-report">Create one</Link></p> : reports.map(r => (
          <div key={r.id} style={{ background: 'white', padding: '15px', margin: '10px 0', borderRadius: '8px' }}>
            <h3>{r.title}</h3>
            <p>{r.location} - {r.status}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Dashboard;
