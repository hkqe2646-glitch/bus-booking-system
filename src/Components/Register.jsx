import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { registerUser } from "../api";
import "./Register.css"; 

function Register() {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async () => {
    if (!name || !age) return alert("Fill all fields");

    const user = await registerUser({ name, age });

    navigate("/buses", { state: { user } });
  };

  return (
    <div className="register-page">
      <div className="register-card">
        <h1>🚌 Bus Booking</h1>

        <input
          placeholder="Enter Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="number"
          placeholder="Enter Age"
          value={age}
          onChange={(e) => setAge(e.target.value)}
        />

        <button onClick={handleSubmit}>
          Search Buses
        </button>
      </div>
    </div>
  );
}

export default Register;