import React, { useState, useEffect } from 'react';

function App() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [user, setUser] = useState(null);
  const [reports, setReports] = useState([]);
  const [page, setPage] = useState('login');
  const [formData, setFormData] = useState({ title: '', description: '', location: '', category: 'plumbing', priority: 'medium' });
  const [photo, setPhoto] = useState(null);
  const [regError, setRegError] = useState('');
  const [loginError, setLoginError] = useState('');

  const API_URL = 'http://localhost:5000/api';

  useEffect(() => {
    if (token) {
      const u = localStorage.getItem('user');
      if (u) setUser(JSON.parse(u));
      fetchReports();
    }
  }, [token]);

  const fetchReports = async () => {
    try {
      const res = await fetch(`${API_URL}/reports/my-reports`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (res.ok) {
        const data = await res.json();
        setReports(data);
      }
    } catch (err) {
      console.log('Fetch error:', err);
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoginError('');
    try {
      const res = await fetch(`${API_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      const data = await res.json();
      if (data.token) {
        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify(data.user));
        setToken(data.token);
        setUser(data.user);
        setPage('dashboard');
      } else {
        setLoginError(data.error || 'Login failed');
      }
    } catch (err) {
      setLoginError('Cannot connect to server');
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setRegError('');
    try {
      const res = await fetch(`${API_URL}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ full_name: fullName, email, password })
      });
      const data = await res.json();
      if (data.token) {
        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify(data.user));
        setToken(data.token);
        setUser(data.user);
        setPage('dashboard');
      } else {
        setRegError(data.error || 'Registration failed');
      }
    } catch (err) {
      setRegError('Cannot connect to server');
    }
  };

  const handleSubmitReport = async (e) => {
    e.preventDefault();
    const fd = new FormData();
    fd.append('title', formData.title);
    fd.append('description', formData.description);
    fd.append('location', formData.location);
    fd.append('category', formData.category);
    fd.append('priority', formData.priority);
    if (photo) fd.append('photo', photo);

    try {
      await fetch(`${API_URL}/reports`, {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${token}` },
        body: fd
      });
      await fetchReports();
      setPage('myreports');
    } catch (err) {
      alert('Failed to submit');
    }
  };

  const handleDelete = async (id) => {
    await fetch(`${API_URL}/reports/${id}`, {
      method: 'DELETE',
      headers: { 'Authorization': `Bearer ${token}` }
    });
    await fetchReports();
  };

  const handleLogout = () => {
    localStorage.clear();
    setToken(null);
    setUser(null);
    setPage('login');
    setEmail('');
    setPassword('');
  };

  // Login Page
  if (page === 'login') {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
        <div style={{ background: 'white', padding: '40px', borderRadius: '20px', width: '450px', textAlign: 'center', boxShadow: '0 20px 60px rgba(0,0,0,0.3)' }}>
          <div style={{ fontSize: '60px', marginBottom: '10px' }}>🔧</div>
          <h1 style={{ color: '#333', marginBottom: '5px', fontSize: '28px' }}>Campus Maintenance</h1>
          <p style={{ color: '#666', marginBottom: '30px' }}>Report & Track Issues</p>
          
          {loginError && <p style={{ color: '#dc3545', marginBottom: '15px', fontSize: '14px' }}>{loginError}</p>}
          
          <form onSubmit={handleLogin}>
            <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} style={{ width: '100%', padding: '14px', margin: '10px 0', border: '1px solid #ddd', borderRadius: '10px', fontSize: '16px' }} required />
            <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} style={{ width: '100%', padding: '14px', margin: '10px 0', border: '1px solid #ddd', borderRadius: '10px', fontSize: '16px' }} required />
            <button type="submit" style={{ width: '100%', padding: '14px', marginTop: '20px', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: 'white', border: 'none', borderRadius: '10px', cursor: 'pointer', fontSize: '16px', fontWeight: 'bold' }}>Login</button>
          </form>
          
          <hr style={{ margin: '30px 0', border: 'none', borderTop: '1px solid #eee' }} />
          
          <p style={{ marginBottom: '15px', color: '#666' }}>New user? Create an account</p>
          <button onClick={() => { setPage('register'); setRegError(''); setLoginError(''); }} style={{ width: '100%', padding: '14px', background: 'transparent', border: '2px solid #667eea', color: '#667eea', borderRadius: '10px', cursor: 'pointer', fontSize: '16px', fontWeight: 'bold' }}>Register New Account</button>
        </div>
      </div>
    );
  }

  // Register Page
  if (page === 'register') {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
        <div style={{ background: 'white', padding: '40px', borderRadius: '20px', width: '450px', textAlign: 'center', boxShadow: '0 20px 60px rgba(0,0,0,0.3)' }}>
          <div style={{ fontSize: '60px', marginBottom: '10px' }}>🔧</div>
          <h1 style={{ color: '#333', marginBottom: '5px', fontSize: '28px' }}>Create Account</h1>
          <p style={{ color: '#666', marginBottom: '30px' }}>Join Campus Maintenance</p>
          
          {regError && <p style={{ color: '#dc3545', marginBottom: '15px', fontSize: '14px' }}>{regError}</p>}
          
          <form onSubmit={handleRegister}>
            <input type="text" placeholder="Full Name" value={fullName} onChange={(e) => setFullName(e.target.value)} style={{ width: '100%', padding: '14px', margin: '10px 0', border: '1px solid #ddd', borderRadius: '10px', fontSize: '16px' }} required />
            <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} style={{ width: '100%', padding: '14px', margin: '10px 0', border: '1px solid #ddd', borderRadius: '10px', fontSize: '16px' }} required />
            <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} style={{ width: '100%', padding: '14px', margin: '10px 0', border: '1px solid #ddd', borderRadius: '10px', fontSize: '16px' }} required />
            <button type="submit" style={{ width: '100%', padding: '14px', marginTop: '20px', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: 'white', border: 'none', borderRadius: '10px', cursor: 'pointer', fontSize: '16px', fontWeight: 'bold' }}>Register</button>
          </form>
          
          <hr style={{ margin: '30px 0', border: 'none', borderTop: '1px solid #eee' }} />
          
          <button onClick={() => { setPage('login'); setEmail(''); setPassword(''); setFullName(''); }} style={{ width: '100%', padding: '14px', background: 'transparent', border: '2px solid #667eea', color: '#667eea', borderRadius: '10px', cursor: 'pointer', fontSize: '16px', fontWeight: 'bold' }}>Back to Login</button>
        </div>
      </div>
    );
  }

  // Main App (Dashboard, New Report, My Reports)
  return (
    <div style={{ minHeight: '100vh', background: '#f5f7fa' }}>
      {/* Header */}
      <div style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: 'white', padding: '15px 40px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span style={{ fontSize: '28px' }}>🔧</span>
          <div>
            <h2 style={{ margin: 0, fontSize: '20px' }}>Campus Maintenance</h2>
            <p style={{ margin: 0, fontSize: '11px', opacity: 0.8 }}>Report & Track Issues</p>
          </div>
        </div>
        <div style={{ display: 'flex', gap: '25px', alignItems: 'center', flexWrap: 'wrap' }}>
          <button onClick={() => setPage('dashboard')} style={{ background: 'none', border: 'none', color: 'white', cursor: 'pointer', fontSize: '14px', fontWeight: '500', padding: '8px 0' }}>Dashboard</button>
          <button onClick={() => setPage('newreport')} style={{ background: 'none', border: 'none', color: 'white', cursor: 'pointer', fontSize: '14px', fontWeight: '500', padding: '8px 0' }}>New Report</button>
          <button onClick={() => setPage('myreports')} style={{ background: 'none', border: 'none', color: 'white', cursor: 'pointer', fontSize: '14px', fontWeight: '500', padding: '8px 0' }}>My Reports</button>
          <div style={{ display: 'flex', alignItems: 'center', gap: '15px', paddingLeft: '20px', borderLeft: '1px solid rgba(255,255,255,0.3)' }}>
            <span style={{ fontSize: '14px' }}>👤 {user?.full_name?.split(' ')[0] || 'User'}</span>
            <button onClick={handleLogout} style={{ background: 'rgba(255,255,255,0.2)', border: 'none', color: 'white', padding: '6px 16px', borderRadius: '20px', cursor: 'pointer', fontSize: '13px' }}>Logout</button>
          </div>
        </div>
      </div>

      {/* Hero Section for Dashboard */}
      {page === 'dashboard' && (
        <div style={{ textAlign: 'center', padding: '80px 20px', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: 'white' }}>
          <h1 style={{ fontSize: '42px', marginBottom: '15px' }}>Maintenance But Found</h1>
          <p style={{ fontSize: '18px', opacity: 0.9, marginBottom: '30px' }}>Report broken equipment • Track repair status • Keep campus safe</p>
          <button onClick={() => setPage('newreport')} style={{ padding: '14px 40px', background: 'white', color: '#667eea', border: 'none', borderRadius: '50px', cursor: 'pointer', fontSize: '16px', fontWeight: 'bold' }}>+ Report Issue</button>
        </div>
      )}

      {/* Dashboard Content */}
      {page === 'dashboard' && (
        <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '40px 20px' }}>
          <h2 style={{ fontSize: '24px', marginBottom: '20px', color: '#333', borderLeft: '4px solid #667eea', paddingLeft: '15px' }}>Recent Reports</h2>
          {reports.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '60px', background: 'white', borderRadius: '12px' }}>
              <p>No reports yet. <button onClick={() => setPage('newreport')} style={{ background: 'none', border: 'none', color: '#667eea', cursor: 'pointer' }}>Create your first report</button></p>
            </div>
          ) : (
            <div style={{ display: 'grid', gap: '20px' }}>
              {reports.slice(0, 5).map(r => (
                <div key={r.id} style={{ background: 'white', padding: '20px', borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', marginBottom: '10px' }}>
                    <h3 style={{ margin: 0, color: '#333' }}>{r.title}</h3>
                    <span style={{ padding: '4px 12px', borderRadius: '20px', fontSize: '12px', fontWeight: 'bold', background: r.status === 'pending' ? '#ffc107' : r.status === 'in_progress' ? '#17a2b8' : '#28a745', color: 'white' }}>{r.status}</span>
                  </div>
                  <p style={{ margin: '5px 0', color: '#666' }}><strong>📍 Location:</strong> {r.location}</p>
                  <p style={{ margin: '5px 0', color: '#666' }}><strong>📅 Reported:</strong> {new Date(r.created_at).toLocaleDateString()}</p>
                </div>
              ))}
            </div>
          )}
          {reports.length > 0 && (
            <div style={{ textAlign: 'center', marginTop: '30px' }}>
              <button onClick={() => setPage('myreports')} style={{ background: 'none', border: 'none', color: '#667eea', cursor: 'pointer', fontSize: '14px' }}>View all reports →</button>
            </div>
          )}
        </div>
      )}

      {/* New Report Form */}
      {page === 'newreport' && (
        <div style={{ maxWidth: '650px', margin: '40px auto', padding: '20px' }}>
          <div style={{ background: 'white', padding: '35px', borderRadius: '16px', boxShadow: '0 10px 40px rgba(0,0,0,0.1)' }}>
            <h2 style={{ marginBottom: '25px', color: '#333' }}>Report Maintenance Issue</h2>
            <form onSubmit={handleSubmitReport}>
              <input placeholder="Issue Title" onChange={(e) => setFormData({ ...formData, title: e.target.value })} style={{ width: '100%', padding: '12px', margin: '10px 0', border: '1px solid #ddd', borderRadius: '10px', fontSize: '15px' }} required />
              <textarea placeholder="Detailed Description" onChange={(e) => setFormData({ ...formData, description: e.target.value })} style={{ width: '100%', padding: '12px', margin: '10px 0', border: '1px solid #ddd', borderRadius: '10px', minHeight: '100px', fontSize: '15px' }} required />
              <input placeholder="Location (e.g., Room 201, Main Building)" onChange={(e) => setFormData({ ...formData, location: e.target.value })} style={{ width: '100%', padding: '12px', margin: '10px 0', border: '1px solid #ddd', borderRadius: '10px', fontSize: '15px' }} required />
              <select onChange={(e) => setFormData({ ...formData, category: e.target.value })} style={{ width: '100%', padding: '12px', margin: '10px 0', border: '1px solid #ddd', borderRadius: '10px', fontSize: '15px' }}>
                <option value="plumbing">🔧 Plumbing (Leaks, Toilets)</option>
                <option value="electrical">⚡ Electrical (Lights, Outlets)</option>
                <option value="furniture">🪑 Furniture (Chairs, Desks)</option>
                <option value="ac">❄️ AC / Ventilation</option>
                <option value="cleaning">🧹 Cleaning / Waste</option>
                <option value="other">📌 Other</option>
              </select>
              <select onChange={(e) => setFormData({ ...formData, priority: e.target.value })} style={{ width: '100%', padding: '12px', margin: '10px 0', border: '1px solid #ddd', borderRadius: '10px', fontSize: '15px' }}>
                <option value="low">🟢 Low - Not urgent</option>
                <option value="medium">🟡 Medium - Needs attention</option>
                <option value="high">🟠 High - Important</option>
                <option value="urgent">🔴 Urgent - Emergency!</option>
              </select>
              <input type="file" accept="image/*" onChange={(e) => setPhoto(e.target.files[0])} style={{ margin: '10px 0', fontSize: '14px' }} />
              <button type="submit" style={{ width: '100%', padding: '14px', marginTop: '15px', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: 'white', border: 'none', borderRadius: '10px', cursor: 'pointer', fontSize: '16px', fontWeight: 'bold' }}>Submit Report</button>
            </form>
          </div>
        </div>
      )}

      {/* My Reports List */}
      {page === 'myreports' && (
        <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '40px 20px' }}>
          <h2 style={{ fontSize: '28px', marginBottom: '30px', color: '#333', borderLeft: '4px solid #667eea', paddingLeft: '15px' }}>My Reports</h2>
          {reports.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '60px', background: 'white', borderRadius: '12px' }}>
              <p>No reports yet. <button onClick={() => setPage('newreport')} style={{ background: 'none', border: 'none', color: '#667eea', cursor: 'pointer' }}>Create one</button></p>
            </div>
          ) : (
            <div style={{ display: 'grid', gap: '25px' }}>
              {reports.map(r => (
                <div key={r.id} style={{ background: 'white', padding: '25px', borderRadius: '12px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', marginBottom: '15px' }}>
                    <h3 style={{ margin: 0, color: '#333' }}>{r.title}</h3>
                    <div style={{ display: 'flex', gap: '10px' }}>
                      <span style={{ padding: '4px 12px', borderRadius: '20px', fontSize: '11px', fontWeight: 'bold', background: r.priority === 'urgent' ? '#dc3545' : r.priority === 'high' ? '#fd7e14' : r.priority === 'medium' ? '#ffc107' : '#28a745', color: 'white' }}>{r.priority}</span>
                      <span style={{ padding: '4px 12px', borderRadius: '20px', fontSize: '11px', fontWeight: 'bold', background: r.status === 'pending' ? '#ffc107' : r.status === 'in_progress' ? '#17a2b8' : '#28a745', color: 'white' }}>{r.status}</span>
                    </div>
                  </div>
                  <p><strong>📍 Location:</strong> {r.location}</p>
                  <p><strong>📂 Category:</strong> {r.category}</p>
                  <p><strong>📝 Description:</strong> {r.description}</p>
                  {r.photo_url && <img src={`http://localhost:5000${r.photo_url}`} alt="report" style={{ width: '100%', maxHeight: '250px', objectFit: 'cover', marginTop: '15px', borderRadius: '10px' }} />}
                  <button onClick={() => handleDelete(r.id)} style={{ marginTop: '20px', padding: '8px 20px', background: '#dc3545', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer' }}>Delete Report</button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default App;
