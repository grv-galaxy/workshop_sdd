import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ParkingProvider } from './context/ParkingContext';
import Home from './pages/Home';
import ReserveSpot from './pages/ReserveSpot';
import AdminDashboard from './pages/AdminDashboard';
import NavBar from './components/NavBar';

function App() {
  return (
    <ParkingProvider>
      <Router>
        <NavBar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/reserve/:spotId" element={<ReserveSpot />} />
          <Route path="/admin" element={<AdminDashboard />} />
        </Routes>
      </Router>
    </ParkingProvider>
  );
}

export default App;
