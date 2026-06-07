import React, { useEffect, useState } from 'react';
import Header from '../components/Header';
import API from '../services/api';

function MyReports() {
  const [reports, setReports] = useState([]);

  useEffect(() => { fetchReports(); }, []);

  const fetchReports = async () => {
    try {
      const res = await API.get('/reports/my-reports');
      setReports(res.data);
    } catch (err) { console.error(err); }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete?')) {
      await API.delete(`/reports/${id}`);
      fetchReports();
    }
  };

  return (
    <div>
      <Header />
      <div style={{ maxWidth: '1000px', margin: '40px auto', padding: '20px' }}>
        <h2>My Reports</h2>
        {reports.map(r => (
          <div key={r.id} style={{ background: 'white', padding: '20px', margin: '15px 0', borderRadius: '8px' }}>
            <h3>{r.title}</h3>
            <p>Location: {r.location}</p>
            <p>Status: {r.status}</p>
            <button onClick={() => handleDelete(r.id)} style={{ background: '#dc3545', color: 'white', border: 'none', padding: '8px 16px', borderRadius: '6px', cursor: 'pointer' }}>Delete</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default MyReports;
