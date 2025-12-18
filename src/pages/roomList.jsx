import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { API_BASE_URL } from '../api/config'; 

function RoomsList() {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // --- Fetch Logic ---
  const fetchRooms = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/rooms`);
      if (!response.ok) throw new Error(`Failed: ${response.statusText}`);
      const data = await response.json();
      setRooms(data);
      setError(null);
    } catch (err) {
      console.error('API Error:', err);
      setError("Could not connect to the server.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRooms();
  }, []);

  // --- Delete Logic ---
  const handleDelete = async (id, roomNumber) => {
    if (!window.confirm(`Delete Room ${roomNumber}? This cannot be undone.`)) return;

    try {
      const response = await fetch(`${API_BASE_URL}/rooms/${id}`, { method: 'DELETE' });
      if (response.ok) {
        fetchRooms(); // Refresh list immediately
      } else {
        alert('Deletion failed.');
      }
    } catch (error) {
      alert('Error deleting room.');
    }
  };

  // --- Helper for Badge Colors ---
  const getStatusClass = (status) => {
    const s = status ? status.toLowerCase() : '';
    if (s === 'available') return 'confirmed';   // Green/Teal
    if (s === 'occupied') return 'checked-in';   // Blue
    if (s === 'maintenance') return 'pending';   // Gold/Orange
    return 'pending';
  };

  if (loading) return <div className="dashboard-container"><p>Loading inventory...</p></div>;
  if (error) return <div className="dashboard-container"><p className="error-msg">{error}</p></div>;

  return (
    <div className="dashboard-container">
      
      {/* 1. Header Section (Matches Dashboard) */}
      <div className="dashboard-header">
        <div>
          <h2>Room Inventory</h2>
          <span className="date-display">Total Rooms: {rooms.length}</span>
        </div>
        
        {/* The Gold "Create" Button */}
        <Link to="/rooms/create" className="action-btn primary" style={{ width: 'auto', padding: '12px 25px' }}>
          + New Room
        </Link>
      </div>

      {/* 2. The Table Section (Reusing "Recent Activity" styling) */}
      <div className="recent-activity-section">
        {rooms.length === 0 ? (
          <p style={{ textAlign: 'center', color: '#888' }}>
            No rooms found. Click "New Room" to start.
          </p>
        ) : (
          <table className="dashboard-table">
            <thead>
              <tr>
                <th>Room No.</th>
                <th>Type</th>
                <th>Rate (Nightly)</th>
                <th>Status</th>
                <th style={{ textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {rooms.map((room) => (
                <tr key={room._id}>
                  {/* Room Number */}
                  <td style={{ fontWeight: '600', color: 'var(--color-primary)' }}>
                    {room.number}
                  </td>
                  
                  {/* Room Type */}
                  <td>{room.type}</td>
                  
                  {/* Price */}
                  <td style={{ fontFamily: 'var(--font-heading)', fontSize: '1.1rem' }}>
                    ${room.price.toFixed(2)}
                  </td>
                  
                  {/* Status Badge */}
                  <td>
                    <span className={`status-badge ${getStatusClass(room.status)}`}>
                      {room.status}
                    </span>
                  </td>
                  
                  {/* Actions Buttons */}
                  <td style={{ textAlign: 'right' }}>
                    <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
                      
                      {/* Edit (Text Link style) */}
                      <Link 
                        to={`/rooms/edit/${room._id}`} 
                        style={{ color: 'var(--color-gold)', fontWeight: '600', textDecoration: 'none', fontSize: '13px' }}
                      >
                        Edit
                      </Link>

                      {/* Divider */}
                      <span style={{ color: '#eee' }}>|</span>

                      {/* Delete (Red Hover) */}
                      <button 
                        onClick={() => handleDelete(room._id, room.number)}
                        style={{ 
                          background: 'none', border: 'none', cursor: 'pointer', 
                          color: '#A64444', fontWeight: '600', fontSize: '13px', padding: 0 
                        }}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default RoomsList;