import React, { useContext, useState } from 'react';
import './AdminDashboard.css';
import { ParkingContext } from '../context/ParkingContext';

const AdminDashboard = () => {
  const {
    spots,
    addSpot,
    removeSpot,
    clearReservation,
    updateRate,
  } = useContext(ParkingContext);

  const [newLabel, setNewLabel] = useState('');
  const [newRate, setNewRate] = useState(5);

  const handleAddSpot = (e) => {
    e.preventDefault();
    if (!newLabel) return;
    addSpot({ label: newLabel, hourlyRate: Number(newRate) });
    setNewLabel('');
    setNewRate(5);
  };

  const formatDate = (ts) => {
    const d = new Date(ts);
    return d.toLocaleString();
  };

  return (
    <div className="admin-dashboard glass">
      <h2>Admin Dashboard</h2>
      <section className="add-spot-section glass">
        <h3>Add New Parking Spot</h3>
        <form onSubmit={handleAddSpot} className="add-spot-form">
          <label>
            Label:
            <input
              type="text"
              value={newLabel}
              onChange={(e) => setNewLabel(e.target.value)}
              required
            />
          </label>
          <label>
            Hourly Rate ($):
            <input
              type="number"
              min="1"
              value={newRate}
              onChange={(e) => setNewRate(e.target.value)}
              required
            />
          </label>
          <button type="submit" className="btn btn-primary">
            Add Spot
          </button>
        </form>
      </section>
      <section className="spot-management-section glass">
        <h3>Current Spots</h3>
        <table className="spot-table">
          <thead>
            <tr>
              <th>Label</th>
              <th>Status</th>
              <th>Hourly Rate ($/hr)</th>
              <th>Reservation</th>
              <th>Cost</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {spots.map((spot) => {
              const { reservation } = spot;
              const cost = reservation
                ? reservation.duration * spot.hourlyRate
                : '-';
              return (
                <tr key={spot.id}>
                  <td>{spot.label}</td>
                  <td>{spot.status}</td>
                  <td>{spot.hourlyRate}</td>
                  <td>
                    {reservation ? (
                      <div className="reservation-info">
                        <div>Vehicle: {reservation.vehicle}</div>
                        <div>Hours: {reservation.duration}</div>
                        <div>At: {formatDate(reservation.timestamp)}</div>
                      </div>
                    ) : (
                      '—'
                    )}
                  </td>
                  <td>{cost}</td>
                  <td className="action-buttons">
                    {spot.status !== 'available' && (
                      <button
                        className="btn btn-secondary"
                        onClick={() => clearReservation(spot.id)}
                      >
                        Clear
                      </button>
                    )}
                    <button
                      className="btn btn-danger"
                      onClick={() => removeSpot(spot.id)}
                    >
                      Delete
                    </button>
                    <button
                      className="btn btn-outline"
                      onClick={() => {
                        const newRate = prompt(
                          'Enter new hourly rate for ' + spot.label,
                          spot.hourlyRate,
                        );
                        if (newRate !== null) {
                          updateRate(spot.id, Number(newRate));
                        }
                      }}
                    >
                      Rate
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </section>
    </div>
  );
};

export default AdminDashboard;
