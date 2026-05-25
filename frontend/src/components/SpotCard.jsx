function SpotCard({ spot, onReserve, onRelease, onDelete }) {
  const statusLabel = spot.reserved ? "Reserved" : "Available";

  return (
    <article className="spot-card">
      <div>
        <p className="spot-number">Spot {spot.number}</p>
        <p className="spot-rate">${Number(spot.rate).toFixed(2)} / hour</p>
      </div>
      <span className={spot.reserved ? "status reserved" : "status"}>
        {statusLabel}
      </span>
      <div className="spot-actions">
        {spot.reserved ? (
          <button type="button" onClick={() => onRelease(spot.id)}>
            Release
          </button>
        ) : (
          <button type="button" onClick={() => onReserve(spot.id)}>
            Reserve
          </button>
        )}
        <button type="button" className="danger" onClick={() => onDelete(spot.id)}>
          Delete
        </button>
      </div>
    </article>
  );
}

export default SpotCard;
