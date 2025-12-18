// src/pages/GuestCreate.jsx (POST)
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { API_BASE_URL } from '../api/config';

function GuestCreate() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
  });
  const [message, setMessage] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');

    // Client-Side Validation: Name and Email required
    if (!formData.name.trim() || !formData.email.trim()) {
      setMessage('Validation Error: Name and Email are required.');
      return;
    }

    try {
      const response = await fetch(`${API_BASE_URL}/guests`, { // <-- Changed endpoint!
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setMessage('Guest created successfully!');
        setTimeout(() => navigate('/guests'), 1500); 
      } else {
        const errorData = await response.json();
        setMessage(`Creation failed: ${errorData.message || response.statusText}`);
      }
    } catch (error) {
      setMessage('An unexpected error occurred.');
      console.error('Error creating guest:', error);
    }
  };

  return (
    <div className="guest-create-page">
      <h2>Add New Guest</h2>
      <form onSubmit={handleSubmit}>
        
        <label>Full Name:</label>
        <input type="text" name="name" value={formData.name} onChange={handleChange} required />

        <label>Email:</label>
        <input type="email" name="email" value={formData.email} onChange={handleChange} required />

        <label>Phone:</label>
        <input type="tel" name="phone" value={formData.phone} onChange={handleChange} />

        <button type="submit">Create Guest</button>
        {message && <p className={message.includes('success') ? 'success' : 'error'}>{message}</p>}
      </form>
    </div>
  );
}

export default GuestCreate;