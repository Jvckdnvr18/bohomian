import React from 'react';
import { Link } from 'react-router-dom';

// --- MOCK DATA (Simulating a database fetch) ---
const stats = {
  totalRooms: 24,
  availableRooms: 8,
  todayCheckIns: 5,
  pendingBookings: 3
};

const recentBookings = [
  { id: 101, guest: "John Doe", room: "104", status: "Confirmed", date: "2023-10-24" },
  { id: 102, guest: "Sarah Smith", room: "201", status: "Pending", date: "2023-10-25" },
  { id: 103, guest: "Michael Brown", room: "105", status: "Checked In", date: "2023-10-23" },
];

const Dashboard = () => {
  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <h2>Dashboard Overview</h2>
        <span className="date-display">{new Date().toDateString()}</span>
      </header>

      {/* SECTION 1: KPI CARDS (Status at a glance) */}
      <div className="stats-grid">
        <div className="stat-card blue">
          <h3>Total Rooms</h3>
          <p className="stat-number">{stats.totalRooms}</p>
        </div>
        <div className="stat-card green">
          <h3>Available</h3>
          <p className="stat-number">{stats.availableRooms}</p>
        </div>
        <div className="stat-card orange">
          <h3>Check-Ins Today</h3>
          <p className="stat-number">{stats.todayCheckIns}</p>
        </div>
        <div className="stat-card red">
          <h3>Pending Requests</h3>
          <p className="stat-number">{stats.pendingBookings}</p>
        </div>
      </div>

      <div className="dashboard-split-view">
        
        {/* SECTION 2: RECENT ACTIVITY */}
        <div className="recent-activity-section">
          <h3>Recent Bookings</h3>
          <table className="dashboard-table">
            <thead>
              <tr>
                <th>Guest</th>
                <th>Room</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {recentBookings.map((booking) => (
                <tr key={booking.id}>
                  <td>{booking.guest}</td>
                  <td>{booking.room}</td>
                  <td>
                    <span className={`status-badge ${booking.status.toLowerCase().replace(" ", "-")}`}>
                      {booking.status}
                    </span>
                  </td>
                  <td>
                    <Link to={`/bookings/edit/${booking.id}`} className="btn-sm">Edit</Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="view-all-link">
            <Link to="/bookings">View All Bookings &rarr;</Link>
          </div>
        </div>

        {/* SECTION 3: QUICK ACTIONS */}
        <div className="quick-actions-section">
          <h3>Quick Actions</h3>
          <div className="action-buttons">
            <Link to="/bookings/create" className="action-btn primary">
              <span>+</span> New Booking
            </Link>
            <Link to="/guests/create" className="action-btn secondary">
              <span>+</span> Register Guest
            </Link>
            <Link to="/rooms" className="action-btn secondary">
              <span>H</span> View Rooms
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Dashboard;