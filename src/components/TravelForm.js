import React, { useState } from "react";

function TravelForm({ addDestination }) {
  const [place, setPlace] = useState("");
  const [date, setDate] = useState("");

  const submitHandler = (e) => {
    e.preventDefault();
    if (!place || !date) {
      alert("Please fill all fields");
      return;
    }
    addDestination({ place, date });
    setPlace("");
    setDate("");
  };

  return (
    <form className="form" onSubmit={submitHandler}>
      <h3>Add Travel Plan</h3>

      <input
        type="text"
        placeholder="Destination"
        value={place}
        onChange={(e) => setPlace(e.target.value)}
      />

      <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
      />

      <button type="submit">Add</button>
    </form>
  );
}

export default TravelForm;
