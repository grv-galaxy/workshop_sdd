import React, { useState, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ParkingContext } from '../context/ParkingContext';
import { Button } from '../components/Button';
import './ReserveSpot.css';

const ReserveSpot = () => {
  const { spotId } = useParams();
  const navigate = useNavigate();
  const { spots, reserveSpot } = useContext(ParkingContext);

  const spot = spots.find(s => s.id === Number(spotId));

  const [vehicle, setVehicle] = useState('');
  const [duration, setDuration] = useState('');

  const handleSubmit = e => {
    e.preventDefault();
    if (!spot) return;
    const reservation = { vehicle, duration: Number(duration), timestamp: Date.now() };
    reserveSpot(spot.id, reservation);
    navigate('/');
  };

  if (!spot) {
    return <div className="reserve-page"><h2>Spot not found</h2></div>;
  }

  return (
    <div className="reserve-page glass">
      <h2>Reserve Spot {spot.label}</h2>
      <form onSubmit={handleSubmit} className="reserve-form">
        <label>
          Vehicle Plate:
          <input type="text" value={vehicle} onChange={e => setVehicle(e.target.value)} required />
        </label>
        <label>
          Duration (hours):
          <input type="number" min="1" value={duration} onChange={e => setDuration(e.target.value)} required />
        </label>
        <Button type="submit">Confirm Reservation</Button>
      </form>
    </div>
  );
};

export default ReserveSpot;
