import { useState } from "react";

import { useParking } from "../context/ParkingContext";
import SpotCard from "./SpotCard";

function SpotList() {
  const {
    spots,
    loading,
    error,
    addSpot,
    updateSpot,
    deleteSpot,
    reserveSpot,
  } = useParking();
  const [number, setNumber] = useState("");
  const [rate, setRate] = useState("5");
  const [formError, setFormError] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();
    setFormError("");

    try {
      await addSpot({ number, rate });
      setNumber("");
      setRate("5");
    } catch (err) {
      setFormError(err.message);
    }
  };

  const releaseSpot = (id) => updateSpot(id, { reserved: false });

  return (
    <section className="spot-list">
      <form className="spot-form" onSubmit={handleSubmit}>
        <label>
          Spot number
          <input
            value={number}
            onChange={(event) => setNumber(event.target.value)}
            placeholder="A-101"
            required
          />
        </label>
        <label>
          Hourly rate
          <input
            min="0"
            step="0.01"
            type="number"
            value={rate}
            onChange={(event) => setRate(event.target.value)}
            required
          />
        </label>
        <button type="submit">Add Spot</button>
      </form>

      {(error || formError) && <p className="error-message">{error || formError}</p>}
      {loading && <p className="muted">Loading spots...</p>}

      <div className="spot-grid">
        {spots.map((spot) => (
          <SpotCard
            key={spot.id}
            spot={spot}
            onReserve={reserveSpot}
            onRelease={releaseSpot}
            onDelete={deleteSpot}
          />
        ))}
      </div>

      {!loading && spots.length === 0 && (
        <p className="empty-state">No parking spots have been added yet.</p>
      )}
    </section>
  );
}

export default SpotList;
