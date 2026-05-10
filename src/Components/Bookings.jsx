
import { useEffect, useState } from "react";
import { getSeats, deleteSeat } from "../api";

function Bookings() {
  const [seats, setSeats] = useState([]);

  const fetchData = async () => {
    const data = await getSeats();
    setSeats(data);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleCancel = async (id) => {
    if (!window.confirm("Cancel this booking?")) return;

    await deleteSeat(id);
    fetchData();
  };

  return (
    <div style={{backgroundColor:"lightblue"}}>
      <h2>My Bookings</h2>

      {seats.map((seat) => (
        <div key={seat.id}>
          <p>Seat: {seat.seatNumber}</p>
          <button onClick={() => handleCancel(seat.id)}>
            Cancel
          </button>
        </div>
      ))}
    </div>
  );
}

export default Bookings;