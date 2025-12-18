// src/pages/RoomUpdate.jsx
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { API_BASE_URL } from '../api/config';

function RoomUpdate() {
  // useParams gets URL parameters (the ID of the room to edit)
  const { id } = useParams(); 
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');

  // --- 1. Initial GET: Fetch Existing Data ---
  useEffect(() => {
    const fetchRoom = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/rooms/${id}`);
        if (!response.ok) throw new Error('Room not found on server.');
        
        const data = await response.json();
        // Set the fetched data into the form state
        setFormData(data); 
      } catch (error) {
        console.error('Error fetching room for update:', error);
        setMessage('Could not load room data for editing.');
      } finally {
        setLoading(false);
      }
    };
    fetchRoom();
  }, [id]); // Dependency array ensures fetch runs when the ID changes

  // Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  // --- 2. PUT/PATCH: Send Updated Data (Requirement fulfilled) ---
  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    
    // Minimal Validation Check
    if (!formData.number || formData.price <= 0) {
      setMessage('Validation Error: Room number and a positive price are required.');
      return;
    }

    try {
      const response = await fetch(`${API_BASE_URL}/rooms/${id}`, {
        method: 'PUT', // Use PUT or PATCH based on how your backend handles updates
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setMessage('Room updated successfully! Redirecting...');
        // Redirect back to the list view after a successful update
        setTimeout(() => navigate('/rooms'), 1500); 
      } else {
        const errorData = await response.json();
        setMessage(`Update failed: ${errorData.message || response.statusText}`);
      }
    } catch (error) {
      setMessage('An error occurred during the update process.');
      console.error('Error updating room:', error);
    }
  };

  if (loading) return <h2 className="loading">Loading Room Data for Editing...</h2>;
  if (!formData) return <h2 className="error">Error: Room data unavailable or deleted.</h2>;

  return (
    <div className="room-update-page">
      <h2>Edit Room: {formData.number}</h2>
      <form onSubmit={handleSubmit} className="update-form">
        
        <label>Room Number:</label>
        {/* The || '' handles case where data is briefly null */}
        <input type="text" name="number" value={formData.number || ''} onChange={handleChange} required />

        <label>Room Type:</label>
        <select name="type" value={formData.type || 'Standard'} onChange={handleChange}>
          <option value="Standard">Standard</option>
          <option value="Deluxe">Deluxe</option>
          <option value="Suite">Suite</option>
        </select>
        
        <label>Price per Night:</label>
        <input type="number" name="price" value={formData.price || 0} onChange={handleChange} min="0.01" step="0.01" required />

        <label>Status:</label>
        <select name="status" value={formData.status || 'available'} onChange={handleChange}>
          <option value="available">available</option>
          <option value="occupied">occupied</option>
        </select>

        <button type="submit">Save Changes (Update Record)</button>
        {message && <p className={message.includes('success') ? 'success' : 'error'}>{message}</p>}
      </form>
    </div>
  );
}

export default RoomUpdate;