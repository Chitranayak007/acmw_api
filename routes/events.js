const express = require("express");
const router = express.Router();

let events = [];

router.get("/", (req, res) => {
  res.json({ success: true, data: events });
});

router.post("/", (req, res) => {
  events.push(req.body);
  res.status(201).json({ message: "Event added successfully" });
});

module.exports = router;