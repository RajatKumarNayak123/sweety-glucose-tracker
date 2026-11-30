const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const {
  addReading,
  getReadings,
  updateReading,
  deleteReading,
} = require("../controllers/glucoseController");

// Add glucose reading
router.post("/", authMiddleware, addReading);

// Get all glucose readings
router.get("/", authMiddleware, getReadings);

// Update glucose reading
router.put("/:id", authMiddleware, updateReading);

// Delete glucose reading
router.delete("/:id", authMiddleware, deleteReading);

module.exports = router;