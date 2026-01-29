const express = require("express");
const app = express();
const PORT = 3000;

// Middleware to parse JSON
app.use(express.json());

// Temporary event storage
let events = [];

// GET /
app.get("/", (req, res) => {
  res.send("Welcome to ACM-W Event API");
});

// GET /events
app.get("/events", (req, res) => {
  res.status(200).json({
    success: true,
    count: events.length,
    data: events
  });
});

// POST /events
app.post("/events", (req, res) => {
  const event ={
    ...req.body,
    createdAt: new Date().toISOString
  };

  if (!event.name || !event.date) {
    return res.status(400).json({
      message: "Event name and date are required",
    });
  }

  events.push(event);

  res.status(201).json({
    message: "Event added successfully",
    event: event,
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 ACM-W Event API running on http://localhost:${PORT}`);
});