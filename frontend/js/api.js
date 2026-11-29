// api.js
// The ONLY file that talks to the backend (Express at /api/...).

async function getRooms() {
  const response = await fetch("/api/rooms");
  return await response.json();
}

async function getRoomById(id) {
  const response = await fetch(`/api/rooms/${id}`);
  return await response.json();
}

async function getBookings() {
  const response = await fetch("/api/bookings");
  return await response.json();
}

async function createBooking(bookingData) {
  const response = await fetch("/api/bookings", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(bookingData),
  });
  const result = await response.json();
  if (!response.ok) {
    // the server sends { error: "..." } when something is wrong
    throw new Error(result.error || "Could not create booking");
  }
  return result;
}

async function deleteBooking(id) {
  const response = await fetch(`/api/bookings/${id}`, { method: "DELETE" });
  const result = await response.json();
  if (!response.ok) {
    throw new Error(result.error || "Could not cancel booking");
  }
  return result;
}
