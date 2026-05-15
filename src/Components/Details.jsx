
import { useLocation, useNavigate } from "react-router-dom";
import { createBooking, createSeat } from "../api";
import { useState } from "react";
import SeatLayout from "./SeatLayout";

function Details() {
  const location = useLocation();
  const navigate = useNavigate();

  const user = location.state?.user;
  const bus = location.state?.bus;

  const [selectedSeat, setSelectedSeat] = useState(null);

  if (!user || !bus) return <h2>Data missing</h2>;

  const bookSeat = async () => {
    if (!selectedSeat) {
      alert("Please select a seat");
      return;
    }

    try {
      await createBooking({
        userId: user.id,
        busId: bus.id
      });

      const seat = await createSeat({
        userId: user.id,
        busId: bus.id,
        seatNumber: selectedSeat
      });

      navigate("/success", {
        state: { user, bus, seat }
      });

    } catch (err) {
      alert("Booking failed");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>{bus.name}</h2>
      <p>{bus.fromLocation} → {bus.toLocation}</p>
      <p>₹{bus.price}</p>

      {/* ✅ Seat Layout */}
      <SeatLayout onSelect={setSelectedSeat} />

      {/* ✅ Book Button */}
      <button
        onClick={bookSeat}
        style={{
          marginTop: "20px",
          padding: "10px",
          background: "green",
          color: "white"
        }}
      >
        Book Selected Seat
      </button>
    </div>
  );
}

export default Details;