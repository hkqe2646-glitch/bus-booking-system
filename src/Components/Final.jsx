
import { useLocation, useNavigate } from "react-router-dom";
import { deleteUserData } from "../api";

function Final() {
  const location = useLocation();
  const navigate = useNavigate();

  const user = location.state?.user;
  const bus = location.state?.bus;
  const seat = location.state?.seat;

  if (!user || !bus || !seat) return <h2>No booking found</h2>;

  // ❌ Cancel booking
  const handleCancel = async () => {
    const confirmBox = window.confirm(
      "Cancel booking and delete all your data permanently?"
    );
    if (!confirmBox) return;

    try {
      await deleteUserData(user.id);
      alert("All data deleted permanently ✅");
      navigate("/");
    } catch (err) {
      alert("Cancel failed ❌");
    }
  };

  // 🔁 Book again
  const handleBookAgain = () => {
    navigate("/buses", { state: { user } });
  };

  // 📄 View bookings
  const handleViewBookings = () => {
    navigate("/bookings");
  };

  // 🏠 Go home
  const handleHome = () => {
    navigate("/");
  };

  return (
    <div style={{ padding: "20px", textAlign: "center" }}>
      
      <h1>🎉 Booking Confirmed</h1>

      <div
        style={{
          border: "2px solid green",
          padding: "20px",
          borderRadius: "10px",
          maxWidth: "400px",
          margin: "auto",
          marginTop: "20px"
        }}
      >
        <h3>👤 Passenger</h3>
        <p>{user.name} ({user.age})</p>

        <h3>🚌 Bus</h3>
        <p>{bus.name}</p>
        <p>{bus.fromLocation} → {bus.toLocation}</p>

        <h3>🎟 Seat</h3>
        <p>{seat.seatNumber}</p>

        <h3>💰 Price</h3>
        <p>₹{bus.price}</p>
      </div>

      {/* ✅ BUTTONS */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: "10px",
          marginTop: "20px"
        }}
      >
        <button onClick={handleCancel} style={btn("red")}>
          Cancel Booking
        </button>

        <button onClick={handleBookAgain} style={btn("green")}>
          Book Again
        </button>

        <button onClick={handleViewBookings} style={btn("blue")}>
          View Bookings
        </button>

        <button onClick={handleHome} style={btn("gray")}>
          Home
        </button>
      </div>
    </div>
  );
}

// ✅ Button style helper
const btn = (color) => ({
  background: color,
  color: "white",
  padding: "10px 15px",
  border: "none",
  borderRadius: "5px",
  cursor: "pointer"
});

export default Final;