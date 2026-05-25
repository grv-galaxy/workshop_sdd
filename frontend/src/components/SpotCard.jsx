import React from 'react';
import { useNavigate } from 'react-router-dom';
import './SpotCard.css';
import StatusBadge from './StatusBadge';

export const SpotCard = ({ spot }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/reserve/${spot.id}`);
  };

  const formatDate = (ts) => {
    const d = new Date(ts);
    return d.toLocaleString();
  };

  return (
    <div className="spot-card glass transition" onClick={handleClick}>
      <h3>{spot.label}</h3>
      <StatusBadge status={spot.status} />
      {spot.status === 'reserved' && spot.reservation && (
        <div className="reservation-info">
          <div>Vehicle: {spot.reservation.vehicle}</div>
          <div>Hours: {spot.reservation.duration}</div>
          <div>At: {formatDate(spot.reservation.timestamp)}</div>
          <div>Cost: ${spot.reservation.duration * spot.hourlyRate}</div>
        </div>
      )}
    </div>
  );
};
export default SpotCard;
