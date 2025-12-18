import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { API_BASE_URL } from '../api/config'; // Import your backend URL

function BookingsList() {
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // --- Fetch Logic ---
    const fetchBookings = async () => {
        try {
            const response = await fetch(`${API_BASE_URL}/bookings`);
            
            if (!response.ok) {
                throw new Error(`Failed to fetch bookings: ${response.statusText}`);
            }
            
            const data = await response.json();
            setBookings(data);
            setError(null);
        } catch (err) {
            console.error('API Connection Error:', err);
            setError("Could not connect to the backend API. Please check the API link and CORS settings.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchBookings();
    }, []);

    // --- Delete Logic ---
    const handleDelete = async (id, roomNumber) => {
        if (!window.confirm(`Are you sure you want to delete this booking for Room ${roomNumber}? This cannot be undone.`)) {
            return;
        }

        try {
            const response = await fetch(`${API_BASE_URL}/bookings/${id}`, {
                method: 'DELETE',
            });

            if (response.ok) {
                fetchBookings(); // Refresh list immediately
            } else {
                alert('Deletion failed. Check backend logs.');
            }
        } catch (error) {
            console.error('Error deleting booking:', error);
            alert('An error occurred during deletion.');
        }
    };

    // --- Date Helper ---
    const formatDate = (dateString) => {
        if (!dateString) return 'N/A';
        const options = { year: 'numeric', month: 'short', day: 'numeric' };
        return new Date(dateString).toLocaleDateString(undefined, options);
    };

    if (loading) return <div className="dashboard-container"><p>Loading Booking Schedule...</p></div>;
    if (error) return <div className="dashboard-container"><p className="error-msg">{error}</p></div>;
    
    return (
        <div className="dashboard-container">
            
            {/* 1. Header Section */}
            <div className="dashboard-header">
                <div>
                    <h2>Booking Schedule</h2>
                    <span className="date-display">Total Reservations: {bookings.length}</span>
                </div>
                
                {/* Gold "Create" Button */}
                <Link to="/bookings/create" className="action-btn primary" style={{ width: 'auto', padding: '12px 25px' }}>
                     + New Booking
                </Link>
            </div>

            {/* 2. The Table Section */}
            <div className="recent-activity-section">
                {bookings.length === 0 ? (
                    <p style={{ textAlign: 'center', color: '#888' }}>
                        The schedule is clear. Click "New Booking" to add a reservation.
                    </p>
                ) : (
                    <table className="dashboard-table">
                        <thead>
                            <tr>
                                <th>Room No.</th>
                                <th>Guest Name</th>
                                <th>Check-In Date</th>
                                <th>Check-Out Date</th>
                                <th style={{ textAlign: 'right' }}>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {bookings.map((booking) => (
                                <tr key={booking._id}>
                                    {/* Room Number - Bold for emphasis */}
                                    <td style={{ fontWeight: '600', color: 'var(--color-primary)', fontSize: '15px' }}>
                                        {booking.roomNumber || <span style={{color:'#ccc'}}>N/A</span>}
                                    </td>
                                    
                                    {/* Guest Name */}
                                    <td style={{ color: '#555' }}>
                                        {booking.guestName || 'Unknown'}
                                    </td>
                                    
                                    {/* Check-In */}
                                    <td style={{ color: 'var(--status-green)', fontWeight: '500' }}>
                                        {formatDate(booking.checkInDate)}
                                    </td>

                                    {/* Check-Out */}
                                    <td style={{ color: '#888' }}>
                                        {formatDate(booking.checkOutDate)}
                                    </td>
                                    
                                    {/* Actions */}
                                    <td style={{ textAlign: 'right' }}>
                                        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '15px' }}>
                                            
                                            {/* Edit Link */}
                                            <Link 
                                                to={`/bookings/edit/${booking._id}`} 
                                                style={{ color: 'var(--color-gold)', fontWeight: '600', textDecoration: 'none', fontSize: '13px' }}
                                            >
                                                Edit
                                            </Link>

                                            <span style={{ color: '#eee' }}>|</span>

                                            {/* Delete Link */}
                                            <button 
                                                onClick={() => handleDelete(booking._id, booking.roomNumber)} 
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

export default BookingsList;