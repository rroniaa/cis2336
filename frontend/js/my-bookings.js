// my-bookings.js
// Renders the list of bookings and lets the user cancel one.

// Stops weird characters in user text from breaking the page
function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

async function renderBookings() {
  const container = document.getElementById("bookings-list");

  const bookings = await getBookings();
  const rooms = await getRooms();

  if (bookings.length === 0) {
    container.innerHTML = "<p>You have no bookings yet.</p>";
    return;
  }

  container.innerHTML = bookings
    .map((booking) => {
      const room = rooms.find((r) => r.id === booking.roomId);
      const roomName = room ? room.name : booking.roomId;
      return `
        <div class="booking-item">
          <h3>${escapeHtml(roomName)}</h3>
          <p><strong>Club:</strong> ${escapeHtml(booking.clubName)}</p>
          <p><strong>When:</strong> ${escapeHtml(booking.date)}, ${escapeHtml(booking.startTime)} - ${escapeHtml(booking.endTime)}</p>
          <p><strong>Purpose:</strong> ${escapeHtml(booking.purpose)}</p>
          <button class="cancel-btn" data-id="${booking.id}">Cancel</button>
        </div>
      `;
    })
    .join("");

  container.querySelectorAll(".cancel-btn").forEach((button) => {
    button.addEventListener("click", () => {
      handleCancelClick(button.dataset.id);
    });
  });
}

async function handleCancelClick(bookingId) {
  await deleteBooking(bookingId);
  renderBookings();
}

document.addEventListener("DOMContentLoaded", renderBookings);
