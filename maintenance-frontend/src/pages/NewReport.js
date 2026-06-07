import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import API from '../services/api';

function NewReport() {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [location, setLocation] = useState('');
  const [category, setCategory] = useState('plumbing');
  const [priority, setPriority] = useState('medium');
  const [photo, setPhoto] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const data = new FormData();
    data.append('title', title);
    data.append('description', description);
    data.append('location', location);
    data.append('category', category);
    data.append('priority', priority);
    if (photo) data.append('photo', photo);

    try {
      await API.post('/reports', data);
      navigate('/my-reports');
    } catch (err) {
      alert('Failed to submit');
    }
    setLoading(false);
  };

  return (
    <div>
      <Header />
      <div style={{ maxWidth: '600px', margin: '40px auto', padding: '20px', background: 'white', borderRadius: '12px' }}>
        <h2>Report Maintenance Issue</h2>
        <form onSubmit={handleSubmit}>
          <input placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} style={{ width: '100%', padding: '10px', margin: '10px 0', border: '1px solid #ddd', borderRadius: '6px' }} required />
          <textarea placeholder="Description" value={description} onChange={(e) => setDescription(e.target.value)} style={{ width: '100%', padding: '10px', margin: '10px 0', border: '1px solid #ddd', borderRadius: '6px', minHeight: '100px' }} required />
          <input placeholder="Location" value={location} onChange={(e) => setLocation(e.target.value)} style={{ width: '100%', padding: '10px', margin: '10px 0', border: '1px solid #ddd', borderRadius: '6px' }} required />
          <select value={category} onChange={(e) => setCategory(e.target.value)} style={{ width: '100%', padding: '10px', margin: '10px 0', border: '1px solid #ddd', borderRadius: '6px' }}>
            <option value="plumbing">Plumbing</option><option value="electrical">Electrical</option>
            <option value="furniture">Furniture</option><option value="ac">AC</option><option value="cleaning">Cleaning</option><option value="other">Other</option>
          </select>
          <select value={priority} onChange={(e) => setPriority(e.target.value)} style={{ width: '100%', padding: '10px', margin: '10px 0', border: '1px solid #ddd', borderRadius: '6px' }}>
            <option value="low">Low</option><option value="medium">Medium</option><option value="high">High</option><option value="urgent">Urgent</option>
          </select>
          <input type="file" onChange={(e) => setPhoto(e.target.files[0])} style={{ margin: '10px 0' }} />
          <button type="submit" disabled={loading} style={{ width: '100%', padding: '12px', background: '#e94560', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer' }}>{loading ? 'Submitting...' : 'Submit'}</button>
        </form>
      </div>
    </div>
  );
}

export default NewReport;
