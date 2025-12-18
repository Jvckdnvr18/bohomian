import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { API_BASE_URL } from '../api/config'; // Import your backend URL

function GuestsList() {
    const [guests, setGuests] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // --- Fetch Logic ---
    const fetchGuests = async () => {
        try {
            const response = await fetch(`${API_BASE_URL}/guests`);
            
            if (!response.ok) {
                throw new Error(`Failed to fetch guests: ${response.statusText}`);
            }
            
            const data = await response.json();
            setGuests(data);
            setError(null);
        } catch (err) {
            console.error('API Connection Error:', err);
            setError("Could not connect to the backend API.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchGuests();
    }, []);

    // --- Delete Logic ---
    const handleDelete = async (id, guestName) => {
        if (!window.confirm(`Are you sure you want to delete guest "${guestName}"? This cannot be undone.`)) {
            return;
        }

        try {
            const response = await fetch(`${API_BASE_URL}/guests/${id}`, {
                method: 'DELETE',
            });

            if (response.ok) {
                // Refresh the list immediately
                fetchGuests(); 
            } else {
                alert('Deletion failed. Check backend logs.');
            }
        } catch (error) {
            console.error('Error deleting guest:', error);
            alert('An error occurred during deletion.');
        }
    };


    if (loading) return <div className="dashboard-container"><p>Loading Guest Directory...</p></div>;
    if (error) return <div className="dashboard-container"><p className="error-msg">{error}</p></div>;
    
    return (
        <div className="dashboard-container">
            
            {/* 1. Header Section (Consistent with Dashboard) */}
            <div className="dashboard-header">
                <div>
                    <h2>Guest Directory</h2>
                    <span className="date-display">Total Registered: {guests.length}</span>
                </div>
                
                {/* Gold "Register" Button */}
                <Link to="/guests/create" className="action-btn primary" style={{ width: 'auto', padding: '12px 25px' }}>
                     + Register Guest
                </Link>
            </div>

            {/* 2. The Table Section */}
            <div className="recent-activity-section">
                {guests.length === 0 ? (
                    <p style={{ textAlign: 'center', color: '#888' }}>
                        No guests found. Click "Register Guest" to add the first one!
                    </p>
                ) : (
                    <table className="dashboard-table">
                        <thead>
                            <tr>
                                <th>Full Name</th>
                                <th>Email Address</th>
                                <th>Phone Number</th>
                                <th style={{ textAlign: 'right' }}>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {guests.map((guest) => (
                                <tr key={guest._id}>
                                    {/* Name - Bold & Dark for Emphasis */}
                                    <td style={{ fontWeight: '600', color: 'var(--color-primary)', fontSize: '15px' }}>
                                        {guest.name}
                                    </td>
                                    
                                    {/* Email */}
                                    <td style={{ color: '#555' }}>
                                        {guest.email}
                                    </td>
                                    
                                    {/* Phone - Handle missing phone numbers gracefully */}
                                    <td style={{ letterSpacing: '0.5px' }}>
                                        {guest.phone || <span style={{ color: '#ccc', fontStyle: 'italic' }}>N/A</span>}
                                    </td>
                                    
                                    {/* Actions */}
                                    <td style={{ textAlign: 'right' }}>
                                        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '15px' }}>
                                            
                                            {/* Edit Link */}
                                            <Link 
                                                to={`/guests/edit/${guest._id}`} 
                                                style={{ color: 'var(--color-gold)', fontWeight: '600', textDecoration: 'none', fontSize: '13px' }}
                                            >
                                                Edit
                                            </Link>

                                            <span style={{ color: '#eee' }}>|</span>

                                            {/* Delete Link */}
                                            <button 
                                                onClick={() => handleDelete(guest._id, guest.name)} 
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

export default GuestsList;