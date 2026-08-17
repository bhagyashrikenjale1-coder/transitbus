import { Link } from "react-router-dom";

function BusCard({ bus }) {
  return (
    <div className="bus-card">

      <div className="bus-icon">
        🚌
      </div>

      <h2>{bus.busNumber}</h2>

      <p>
        <strong>Type:</strong> {bus.type}
      </p>

      <p>
        <strong>Capacity:</strong>{" "}
        {bus.capacity} seats
      </p>

      <p>
        <strong>Status:</strong>{" "}
        <span className="bus-status">
          {bus.status}
        </span>
      </p>

      {bus.status === "active" ? (
        <Link
          to={`/booking/${bus._id}`}
          className="primary-btn"
        >
          Book Now
        </Link>
      ) : (
        <button
          className="logout-btn"
          disabled
        >
          Not Available
        </button>
      )}

    </div>
  );
}

export default BusCard;