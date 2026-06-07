import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

function Header() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  const isMaintenance = user?.role === 'maintenance';

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <div style={{ backgroundColor: '#1a1a2e', color: 'white', padding: '15px 30px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        <Link to="/dashboard" style={{ textDecoration: 'none', color: 'white', fontSize: '20px', fontWeight: 'bold' }}>🔧 Maintenance Reports</Link>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
        <Link to="/dashboard" style={{ color: 'white', textDecoration: 'none' }}>Dashboard</Link>
        <Link to="/new-report" style={{ color: 'white', textDecoration: 'none' }}>New Report</Link>
        <Link to="/my-reports" style={{ color: 'white', textDecoration: 'none' }}>My Reports</Link>
        <button onClick={handleLogout} style={{ padding: '6px 16px', backgroundColor: '#e94560', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer' }}>Logout</button>
      </div>
    </div>
  );
}

export default Header;
