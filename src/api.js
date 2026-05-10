// const BASE_URL = "http://localhost:8080/api";

// // 🔹 Register user
// export const registerUser = async (user) => {
//   const response = await fetch(`${BASE_URL}/users`, {
//     method: "POST",
//     headers: {
//       "Content-Type": "application/json"
//     },
//     body: JSON.stringify(user)
//   });

//   return response.json();
// };

// // 🔹 Get all buses
// export const getBuses = async () => {
//   const response = await fetch(`${BASE_URL}/buses`);
//   return response.json();
// };

// // 🔹 Create booking
// export const createBooking = async (booking) => {
//   const response = await fetch(`${BASE_URL}/bookings`, {
//     method: "POST",
//     headers: {
//       "Content-Type": "application/json"
//     },
//     body: JSON.stringify(booking)
//   });

//   return response.json();
// };



// const BASE_URL = "http://localhost:8080/api";

// // 🔹 Register User
// export const registerUser = async (user) => {
//   const res = await fetch(`${BASE_URL}/users`, {
//     method: "POST",
//     headers: { "Content-Type": "application/json" },
//     body: JSON.stringify(user)
//   });
//   return res.json();
// };

// // 🔹 Get Buses
// export const getBuses = async () => {
//   const res = await fetch(`${BASE_URL}/buses`);
//   return res.json();
// };

// // 🔹 Get Seats
// export const getSeats = async () => {
//   const res = await fetch(`${BASE_URL}/seats`);
//   return res.json();
// };

// // 🔹 Create Booking ✅ (IMPORTANT)
// export const createBooking = async (booking) => {
//   const res = await fetch(`${BASE_URL}/bookings`, {
//     method: "POST",
//     headers: { "Content-Type": "application/json" },
//     body: JSON.stringify(booking)
//   });

//   if (!res.ok) throw new Error("Booking failed");

//   return res.json();
// };

// // 🔹 Create Seat
// export const createSeat = async (seat) => {
//   const res = await fetch(`${BASE_URL}/seats`, {
//     method: "POST",
//     headers: { "Content-Type": "application/json" },
//     body: JSON.stringify(seat)
//   });

//   return res.json();
// };

// // 🔹 Delete Seat
// export const deleteSeat = async (id) => {
//   await fetch(`${BASE_URL}/seats/${id}`, {
//     method: "DELETE"
//   });
// };






// const BASE_URL = "http://localhost:8080/api";

// // ✅ Register
// export const registerUser = async (user) => {
//   const res = await fetch(`${BASE_URL}/users`, {
//     method: "POST",
//     headers: { "Content-Type": "application/json" },
//     body: JSON.stringify(user)
//   });
//   return res.json();
// };

// // ✅ Get buses
// export const getBuses = async () => {
//   const res = await fetch(`${BASE_URL}/buses`);
//   return res.json();
// };

// // ✅ Create booking
// export const createBooking = async (booking) => {
//   const res = await fetch(`${BASE_URL}/bookings`, {
//     method: "POST",
//     headers: { "Content-Type": "application/json" },
//     body: JSON.stringify(booking)
//   });
//   return res.json();
// };

// // ✅ Create seat
// export const createSeat = async (seat) => {
//   const res = await fetch(`${BASE_URL}/seats`, {
//     method: "POST",
//     headers: { "Content-Type": "application/json" },
//     body: JSON.stringify(seat)
//   });
//   return res.json();
// };

// // ✅ Get seats
// export const getSeats = async () => {
//   const res = await fetch(`${BASE_URL}/seats`);
//   return res.json();
// };

// // ✅ Cancel ONE booking
// export const deleteSeat = async (id) => {
//   await fetch(`${BASE_URL}/seats/${id}`, {
//     method: "DELETE"
//   });
// };




const BASE_URL = "http://localhost:8080/api";


// ✅ REGISTER USER
export const registerUser = async (user) => {
  const res = await fetch(`${BASE_URL}/users`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(user)
  });

  if (!res.ok) throw new Error("Register failed");
  return res.json();
};


// ✅ GET ALL BUSES
export const getBuses = async () => {
  const res = await fetch(`${BASE_URL}/buses`);

  if (!res.ok) throw new Error("Failed to fetch buses");
  return res.json();
};


// ✅ CREATE BOOKING
export const createBooking = async (booking) => {
  const res = await fetch(`${BASE_URL}/bookings`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(booking)
  });

  if (!res.ok) throw new Error("Booking failed");
  return res.json();
};


// ✅ CREATE SEAT
export const createSeat = async (seat) => {
  const res = await fetch(`${BASE_URL}/seats`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(seat)
  });

  if (!res.ok) throw new Error("Seat creation failed");
  return res.json();
};


// ✅ GET ALL SEATS (BOOKINGS)
export const getSeats = async () => {
  const res = await fetch(`${BASE_URL}/seats`);

  if (!res.ok) throw new Error("Failed to fetch seats");
  return res.json();
};


// ✅ DELETE ONE BOOKING (SEAT)
export const deleteSeat = async (id) => {
  const res = await fetch(`${BASE_URL}/seats/${id}`, {
    method: "DELETE"
  });

  if (!res.ok) throw new Error("Delete failed");
};


// ✅ DELETE ALL USER DATA (⚠️ PERMANENT)
export const deleteUserData = async (userId) => {
  try {
    // 🔹 delete seats
    await fetch(`${BASE_URL}/seats/user/${userId}`, {
      method: "DELETE"
    });

    // 🔹 delete bookings
    await fetch(`${BASE_URL}/bookings/user/${userId}`, {
      method: "DELETE"
    });

    // 🔹 delete user
    await fetch(`${BASE_URL}/users/${userId}`, {
      method: "DELETE"
    });

  } catch (err) {
    console.error("Delete user data error:", err);
    throw err;
  }
};