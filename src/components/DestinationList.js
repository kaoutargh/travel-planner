import React from "react";

function DestinationList({ destinations, deleteDestination }) {
  return (
    <div className="list">
      <h3>Planned Trips</h3>

      {destinations.length === 0 && <p>No trips planned yet.</p>}

      {destinations.map((item, index) => (
        <div className="list-item" key={index}>
          <span>
            {item.place} – {item.date}
          </span>
          <button onClick={() => deleteDestination(index)}>Delete</button>
        </div>
      ))}
    </div>
  );
}

export default DestinationList;
