import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { API_BASE_URL } from '../api/config';

function RoomCreate() {
  const navigate = useNavigate(); // Hook to programmatically change pages

  // State to hold the form data
  const [formData, setFormData] = useState({
    number: '',
    type: 'Standard', 
    price: 0,
    status: 'available',
  });
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  // Handle form submission (POST)
  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    setIsSubmitting(true);

    // --- 1. Client-Side Validation (Requirement fulfilled) ---
    if (!formData.number.trim()) {
      setMessage('Validation Error: Room number cannot be empty.');
      setIsSubmitting(false);
      return;
    }
    if (formData.price <= 0) {
      setMessage('Validation Error: Price must be greater than zero.');
      setIsSubmitting(false);
      return;
    }

    // --- 2. POST Request ---
    try {
      const response = await fetch(`${API_BASE_URL}/rooms`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        // Ensure price is sent as a number
        body: JSON.stringify({ ...formData, price: parseFloat(formData.price) }), 
      });

      if (response.ok) {
        setMessage('Room created successfully! Redirecting...');
        // Wait a moment, then redirect to the list view to see the new room
        setTimeout(() => navigate('/rooms'), 1500); 
      } else {
        // Handle API-specific errors (e.g., room number already exists, 400 Bad Request)
        const errorData = await response.json();
        setMessage(`Creation failed: ${errorData.message || response.statusText}`);
        setIsSubmitting(false);
      }
    } catch (error) {
      setMessage('An unexpected error occurred during creation. Check console for details.');
      console.error('Error creating room:', error);
      setIsSubmitting(false);
    }
  };

  return (
    <div className="room-create-page">
      <h2>Create New Room</h2>
      <form onSubmit={handleSubmit} className="create-form">
        
        <label>Room Number:</label>
        <input type="text" name="number" value={formData.number} onChange={handleChange} required />

        <label>Room Type:</label>
        <select name="type" value={formData.type} onChange={handleChange}>
          <option value="Standard">Standard</option>
          <option value="Deluxe">Deluxe</option>
          <option value="Suite">Suite</option>
        </select>

        <label>Price per Night:</label>
        <input type="number" name="price" value={formData.price} onChange={handleChange} min="0.01" step="0.01" required />

        <label>Status:</label>
        <select name="status" value={formData.status} onChange={handleChange}>
          <option value="available">available</option>
          <option value="occupied">occupied</option>
        </select>

        <button type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Creating...' : 'Add Room'}
        </button>
        
        {/* Display messages using CSS classes defined earlier */}
        {message && <p className={message.includes('success') ? 'success' : 'error'}>{message}</p>}
      </form>
    </div>
  );
}

export default RoomCreate;