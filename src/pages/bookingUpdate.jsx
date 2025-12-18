// src/pages/BookingUpdate.jsx (GET & PUT/PATCH)
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { API_BASE_URL } from '../api/config';

function BookingUpdate() {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');
  
  // State for dropdowns
  const [availableRooms, setAvailableRooms] = useState([]);
  const [allGuests, setAllGuests] = useState([]);

  // Helper function to format date objects (YYYY-MM-DD) for input fields
  const formatDate = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toISOString().split('T')[0];
  };

  // --- Initial GET: Fetch Dependencies and Existing Data ---
  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch all dependencies (Guests and Rooms)
        const [roomsRes, guestsRes] = await Promise.all([
          fetch(`${API_BASE_URL}/rooms`),
          fetch(`${API_BASE_URL}/guests`)
        ]);

        const roomsData = await roomsRes.json();
        const guestsData = await guestsRes.json();
        
        setAvailableRooms(roomsData);
        setAllGuests(guestsData);
        
        // Fetch the specific Booking data
        const bookingRes = await fetch(`${API_BASE_URL}/bookings/${id}`);
        if (!bookingRes.ok) throw new Error('Booking not found.');
        
        const bookingData = await bookingRes.json();
        
        // Prepare data for form state
        const guestId = bookingData.guest._id || bookingData.guest;
        const roomId = bookingData.room._id || bookingData.room;
        
        setFormData({
          guest: guestId,
          room: roomId,
          checkInDate: formatDate(bookingData.checkInDate),
          checkOutDate: formatDate(bookingData.checkOutDate),
        });

      } catch (error) {
        console.error('Error fetching data for update:', error);
        setMessage('Could not load booking details for editing.');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  // --- PUT/PATCH: Send Updated Data ---
  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    
    // Validation Check 
    const checkIn = new Date(formData.checkInDate);
    const checkOut = new Date(formData.checkOutDate);
    if (checkOut <= checkIn) {
      setMessage('Validation Error: Check-out date must be after the Check-in date.');
      return;
    }

    try {
      const response = await fetch(`${API_BASE_URL}/bookings/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setMessage('Booking updated successfully! Redirecting...');
        setTimeout(() => navigate('/bookings'), 1500); 
      } else {
        const errorData = await response.json();
        setMessage(`Update failed: ${errorData.message || response.statusText}`);
      }
    } catch (error) {
      setMessage('An error occurred during the update process.');
      console.error('Error updating booking:', error);
    }
  };

  if (loading) return <h2 className="loading">Loading Booking Data...</h2>;
  if (!formData) return <h2 className="error">Error: Booking data unavailable.</h2>;

  return (
    <div className="booking-update-page">
      <h2>Edit Booking (ID: {id.slice(-6)})</h2>
      <form onSubmit={handleSubmit} className="update-form">
        
        <label>Select Guest:</label>
        <select name="guest" value={formData.guest || ''} onChange={handleChange} required>
          <option value="">-- Select Guest --</option>
          {allGuests.map(guest => (
            <option key={guest._id} value={guest._id}>
              {guest.name} ({guest.email})
            </option>
          ))}
        </select>

        <label>Select Room:</label>
        <select name="room" value={formData.room || ''} onChange={handleChange} required>
          <option value="">-- Select Room --</option>
          {availableRooms.map(room => (
            <option key={room._id} value={room._id}>
              Room {room.number} ({room.type})
            </option>
          ))}
        </select>
        
        <label>Check-in Date:</label>
        <input type="date" name="checkInDate" value={formData.checkInDate || ''} onChange={handleChange} required />

        <label>Check-out Date:</label>
        <input type="date" name="checkOutDate" value={formData.checkOutDate || ''} onChange={handleChange} required />

        <button type="submit">Save Changes (Update Booking)</button>
        {message && <p className={message.includes('success') ? 'success' : 'error'}>{message}</p>}
      </form>
    </div>
  );
}

export default BookingUpdate;