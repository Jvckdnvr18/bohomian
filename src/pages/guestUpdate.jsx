 import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { API_BASE_URL } from '../api/config';

function GuestUpdate() {
  // useParams gets the ID from the URL: /guests/edit/:id
  const { id } = useParams(); 
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');

  // --- 1. Initial GET: Fetch Existing Guest Data ---
  useEffect(() => {
    const fetchGuest = async () => {
      try {
        // Fetch data for the specific guest ID
        const response = await fetch(`${API_BASE_URL}/guests/${id}`); 
        if (!response.ok) throw new Error('Guest not found on server.');
        
        const data = await response.json();
        // Set the fetched data into the form state
        setFormData(data); 
      } catch (error) {
        console.error('Error fetching guest for update:', error);
        setMessage('Could not load guest data for editing.');
      } finally {
        setLoading(false);
      }
    };
    fetchGuest();
  }, [id]); // Re-run only if the ID changes

  // Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  // --- 2. PUT/PATCH: Send Updated Data ---
  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    
    // Minimal Validation Check
    if (!formData.name.trim() || !formData.email.trim()) {
      setMessage('Validation Error: Name and Email fields cannot be empty.');
      return;
    }

    try {
      const response = await fetch(`${API_BASE_URL}/guests/${id}`, {
        method: 'PUT', // Use PUT or PATCH
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setMessage('Guest updated successfully! Redirecting...');
        // Redirect back to the list view after a successful update
        setTimeout(() => navigate('/guests'), 1500); 
      } else {
        const errorData = await response.json();
        setMessage(`Update failed: ${errorData.message || response.statusText}`);
      }
    } catch (error) {
      setMessage('An error occurred during the update process.');
      console.error('Error updating guest:', error);
    }
  };

  if (loading) return <h2 className="loading">Loading Guest Data...</h2>;
  if (!formData) return <h2 className="error">Error: Guest data unavailable.</h2>;

  return (
    <div className="guest-update-page">
      <h2>Edit Guest: {formData.name}</h2>
      <form onSubmit={handleSubmit} className="update-form">
        
        <label>Full Name:</label>
        {/* formData.name || '' ensures the input doesn't fail if data is briefly null */}
        <input type="text" name="name" value={formData.name || ''} onChange={handleChange} required />

        <label>Email:</label>
        <input type="email" name="email" value={formData.email || ''} onChange={handleChange} required />

        <label>Phone:</label>
        <input type="tel" name="phone" value={formData.phone || ''} onChange={handleChange} />

        <button type="submit">Save Changes (Update Guest)</button>
        {message && <p className={message.includes('success') ? 'success' : 'error'}>{message}</p>}
      </form>
    </div>
  );
}

// 🛑 IMPORTANT: This line resolves the "does not provide an export named 'default'" error.
export default GuestUpdate;