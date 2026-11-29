const express = require("express");
const router = express.Router();
const { readData, writeData } = require("../utils/jsonStore");

const REQUIRED_FIELDS = [
  "roomId",
  "clubName",
  "date",
  "startTime",
  "endTime",
  "purpose",
];

// GET /api/bookings
router.get("/", (req, res) => {
  const bookings = readData("bookings.json");
  res.json(bookings);
});

// POST /api/bookings
router.post("/", (req, res) => {
  const body = req.body || {};

  const missing = REQUIRED_FIELDS.filter(
    (field) => !body[field] || String(body[field]).trim() === ""
  );
  if (missing.length > 0) {
    return res
      .status(400)
      .json({ error: `Missing required field(s): ${missing.join(", ")}` });
  }

  const rooms = readData("rooms.json");
  if (!rooms.some((r) => r.id === body.roomId)) {
    return res.status(400).json({ error: "Unknown roomId" });
  }

  if (body.endTime <= body.startTime) {
    return res
      .status(400)
      .json({ error: "endTime must be after startTime" });
  }

  const bookings = readData("bookings.json");

  const newBooking = {
    id: Date.now().toString(),
    roomId: body.roomId,
    clubName: body.clubName.trim(),
    date: body.date,
    startTime: body.startTime,
    endTime: body.endTime,
    purpose: body.purpose.trim(),
  };

  bookings.push(newBooking);
  writeData("bookings.json", bookings);

  res.status(201).json(newBooking);
});

// DELETE /api/bookings/:id
router.delete("/:id", (req, res) => {
  const bookings = readData("bookings.json");
  const remaining = bookings.filter((b) => b.id !== req.params.id);

  if (remaining.length === bookings.length) {
    return res.status(404).json({ error: "Booking not found" });
  }

  writeData("bookings.json", remaining);
  res.status(200).json({ message: "Booking canceled" });
});

module.exports = router;
