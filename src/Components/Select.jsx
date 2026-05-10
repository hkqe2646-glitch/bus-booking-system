import { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { getBuses } from "../api";
import "./Select.css"; // ✅ import CSS

function Select() {
  const [buses, setBuses] = useState([]);
  const navigate = useNavigate();
  const location = useLocation();
  const user = location.state?.user;

  useEffect(() => {
    getBuses().then(setBuses);
  }, []);

  const selectBus = (bus) => {
    navigate("/details", { state: { user, bus } });
  };

  return (
    <div className="bus-page">
      
      <h1>🚌 Available Buses</h1>

      {user && <h3 className="welcome">Welcome, {user.name}</h3>}

      <div className="bus-container">
        {buses.map((bus) => (
          <div className="bus-card" key={bus.id}>
            <h3>{bus.name}</h3>

            <p>
              {bus.fromLocation} → {bus.toLocation}
            </p>

            <p className="price">₹{bus.price}</p>

            <button onClick={() => selectBus(bus)}>
              Select Bus
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Select;