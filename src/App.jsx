    import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
    // ... all your page imports (Dashboard, RoomsList, etc.) ...
    import Dashboard from './pages/dashboard.jsx';

    // Room Management Pages
    import RoomsList from './pages/roomList.jsx';      
    import RoomCreate from './pages/roomCreate.jsx';    
    import RoomUpdate from './pages/roomUpdate.jsx';    

    // Guests Management Pages
    import GuestsList from './pages/guestList.jsx';      
    import GuestCreate from './pages/guestCreate.jsx';    
    import GuestUpdate from './pages/guestUpdate.jsx';    

    // Bookings Management Pages (NEW IMPORTS)
    import BookingsList from './pages/bookingList.jsx';      // To be created
    import BookingCreate from './pages/bookingCreate.jsx';    // To be created
    import BookingUpdate from './pages/bookingUpdate.jsx';    // To be created

    function App() {
      return (
        <Router>
          {/* Navigation - Fulfilling the "at least 3 UI sections" requirement */}
          <nav className="main-nav">
            <Link to="/">Dashboard</Link>
            {/* Rooms Section */}
            <Link to="/rooms">Rooms</Link>
            {/* Guests Section */}
            <Link to="/guests">Guests</Link>
            {/* Bookings Section (NEW LINKS) */}
            <Link to="/bookings">Bookings</Link>
          </nav>
          
         {/* 2. The Main Content Wrapper (Right Side) */}
      <div className="app-content">
        
        {/* Global Header sits here, above everything */}
        <header className="global-header">
           <h1>HOTEL MANAGEMENT SYSTEM</h1>

        </header>

        {/* The Pages load here */}
        <main>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            
            {/* Room Routes */}
            <Route path="/rooms" element={<RoomsList />} />
            <Route path="/rooms/create" element={<RoomCreate />} />
            <Route path="/rooms/edit/:id" element={<RoomUpdate />} />
            
            {/* Guest Routes */}
            <Route path="/guests" element={<GuestsList />} />
            <Route path="/guests/create" element={<GuestCreate />} />
            <Route path="/guests/edit/:id" element={<GuestUpdate />} />
            
            {/* Booking Routes */}
            <Route path="/bookings" element={<BookingsList />} />
            <Route path="/bookings/create" element={<BookingCreate />} />
            <Route path="/bookings/edit/:id" element={<BookingUpdate />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;