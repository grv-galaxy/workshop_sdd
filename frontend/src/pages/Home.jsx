import React, { useContext } from 'react';
import { ParkingContext } from '../context/ParkingContext';
import SpotCard from '../components/SpotCard';
import './Home.css';

const Home = () => {
  const { spots } = useContext(ParkingContext);

  return (
    <main className="home-page glass">
      <h1>Parking Management Dashboard</h1>
      <div className="spot-grid">
        {spots.map(spot => (
          <SpotCard key={spot.id} spot={spot} />
        ))}
      </div>
    </main>
  );
};

export default Home;
