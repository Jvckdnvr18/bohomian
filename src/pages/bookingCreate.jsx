// src/pages/BookingCreate.jsx (POST)
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { API_BASE_URL } from '../api/config';

function BookingCreate() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    guest: '',
    room: '',
    checkInDate: '',
    checkOutDate: '',
  });
  const [availableRooms, setAvailableRooms] = useState([]);
  const [allGuests, setAllGuests] = useState([]);
  const [message, setMessage] = useState('');

  // Fetch Guests and Rooms for Dropdowns
  useEffect(() => {
    const fetchDependencies = async () => {
      try {
        const [roomsRes, guestsRes] = await Promise.all([
          fetch(`${API_BASE_URL}/rooms`),
          fetch(`${API_BASE_URL}/guests`)
        ]);

        const roomsData = await roomsRes.json();
        const guestsData = await guestsRes.json();
        
        // Filter rooms to only show available ones in the creation form
        setAvailableRooms(roomsData.filter(r => r.status === 'available')); 
        setAllGuests(guestsData);
      } catch (error) {
        setMessage('Error loading rooms or guests for selection.');
      }
    };
    fetchDependencies();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');

    // --- Validation (Check Dates) ---
    if (!formData.guest || !formData.room || !formData.checkInDate || !formData.checkOutDate) {
      setMessage('Validation Error: All fields must be selected.');
      return;
    }
    const checkIn = new Date(formData.checkInDate);
    const checkOut = new Date(formData.checkOutDate);
    if (checkOut <= checkIn) {
      setMessage('Validation Error: Check-out date must be after the Check-in date.');
      return;
    }

    try {
      const response = await fetch(`${API_BASE_URL}/bookings`, { 
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setMessage('Booking created successfully!');
        setTimeout(() => navigate('/bookings'), 1500); 
      } else {
        const errorData = await response.json();
        setMessage(`Creation failed: ${errorData.message || response.statusText}`);
      }
    } catch (error) {
      setMessage('An unexpected error occurred.');
    }
  };

  return (
    <div className="booking-create-page">
      <h2>Create New Booking</h2>
      <form onSubmit={handleSubmit}>
        
        <label>Select Guest:</label>
        <select name="guest" value={formData.guest} onChange={handleChange} required>
          <option value="">-- Select Guest --</option>
          {allGuests.map(guest => (
            <option key={guest._id} value={guest._id}>
              {guest.name} ({guest._id.slice(-6)})
            </option>
          ))}
        </select>

        <label>Select Room:</label>
        <select name="room" value={formData.room} onChange={handleChange} required>
          <option value="">-- Select Available Room --</option>
          {/* Note: This list only includes 'available' rooms due to the filter in useEffect */}
          {availableRooms.map(room => (
            <option key={room._id} value={room._id}>
              Room {room.number} ({room.type}) - ${room.price}
            </option>
          ))}
        </select>

        <label>Check-in Date:</label>
        <input type="date" name="checkInDate" value={formData.checkInDate} onChange={handleChange} required />

        <label>Check-out Date:</label>
        <input type="date" name="checkOutDate" value={formData.checkOutDate} onChange={handleChange} required />

        <button type="submit">Confirm Booking</button>
        {message && <p className={message.includes('success') ? 'success' : 'error'}>{message}</p>}
      </form>
    </div>
  );
}

export default BookingCreate;