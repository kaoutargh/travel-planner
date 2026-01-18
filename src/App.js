import React, { useState } from "react";
import Navbar from "./components/Navbar";
import TravelForm from "./components/TravelForm";
import DestinationList from "./components/DestinationList";

function App() {
  const [destinations, setDestinations] = useState([]);

  const addDestination = (destination) => {
    setDestinations([...destinations, destination]);
  };

  const deleteDestination = (index) => {
    const updated = destinations.filter((_, i) => i !== index);
    setDestinations(updated);
  };

  return (
    <div>
      <Navbar />
      <div className="container">
        <TravelForm addDestination={addDestination} />
        <DestinationList
          destinations={destinations}
          deleteDestination={deleteDestination}
        />
      </div>
    </div>
  );
}

export default App;
