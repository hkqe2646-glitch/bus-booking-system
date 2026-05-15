import { useState } from "react";

function SeatLayout({ onSelect }) {
  const rows = ["A", "B", "C", "D", "E"];
  const cols = [1, 2, 3, 4, 5];

  const [selectedSeat, setSelectedSeat] = useState(null);

  const handleClick = (seat) => {
    setSelectedSeat(seat);
    onSelect(seat); // send to parent
  };

  return (
    <div style={{ marginTop: "20px" }}>
      <h3>Select Your Seat</h3>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 60px)", gap: "10px" }}>
        {rows.map((row) =>
          cols.map((col) => {
            const seat = row + col;

            return (
              <div
                key={seat}
                onClick={() => handleClick(seat)}
                style={{
                  padding: "10px",
                  border: "1px solid black",
                  textAlign: "center",
                  cursor: "pointer",
                  background:
                    selectedSeat === seat ? "green" : "white",
                  color:
                    selectedSeat === seat ? "white" : "black",
                  borderRadius: "5px"
                }}
              >
                {seat}
              </div>
            );
          })
        )}
      </div>

      {selectedSeat && (
        <p style={{ marginTop: "10px" }}>
          Selected Seat: <b>{selectedSeat}</b>
        </p>
      )}
    </div>
  );
}

export default SeatLayout;