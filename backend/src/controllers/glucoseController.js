const pool = require("../config/db");

// Add glucose reading
const addReading = async (req, res) => {
  try {
    const { reading_date, time_slot, glucose_value } = req.body;
    const userId = req.user.id;

    if (!reading_date || !time_slot || glucose_value === undefined) {
      return res.status(400).json({
        message: "Date, time slot and glucose value are required",
      });
    }

    // Validate date format (YYYY-MM-DD)
if (
  typeof reading_date !== "string" ||
  !/^\d{4}-\d{2}-\d{2}$/.test(reading_date)
) {
  return res.status(400).json({
    message: "Invalid date format. Use YYYY-MM-DD",
  });
}

// Validate actual calendar date
const parsedDate = new Date(`${reading_date}T00:00:00`);

if (
  Number.isNaN(parsedDate.getTime()) ||
  parsedDate.getFullYear() !== Number(reading_date.slice(0, 4)) ||
  parsedDate.getMonth() + 1 !== Number(reading_date.slice(5, 7)) ||
  parsedDate.getDate() !== Number(reading_date.slice(8, 10))
) {
  return res.status(400).json({
    message: "Invalid calendar date",
  });
}

// Prevent future dates
const today = new Date();
const todayString = [
  today.getFullYear(),
  String(today.getMonth() + 1).padStart(2, "0"),
  String(today.getDate()).padStart(2, "0"),
].join("-");

if (reading_date > todayString) {
  return res.status(400).json({
    message: "Future dates are not allowed",
  });
}

    const value = Number(glucose_value);

    if (!Number.isInteger(value) || value < 40 || value > 600) {
      return res.status(400).json({
        message: "Glucose value must be an integer between 40 and 600",
      });
    }

    const validSlots = [
      "Morning",
      "After breakfast",
      "After lunch",
      "After dinner",
    ];

    if (!validSlots.includes(time_slot)) {
      return res.status(400).json({
        message: "Invalid time slot",
      });
    }

    const result = await pool.query(
      `INSERT INTO glucose_readings
       (user_id, reading_date, time_slot, glucose_value)
       VALUES ($1, $2, $3, $4)
       RETURNING *`,
      [userId, reading_date, time_slot, value]
    );

    return res.status(201).json({
      message: "Glucose reading added successfully",
      reading: result.rows[0],
    });
  } catch (error) {
    if (error.code === "23505") {
      return res.status(409).json({
        message: "A reading already exists for this time slot on this date",
      });
    }

    console.error("Add reading error:", error.message);

    return res.status(500).json({
      message: "Server error while adding reading",
    });
  }
};

// Get all glucose readings for logged-in user
const getReadings = async (req, res) => {
  try {
    const userId = req.user.id;

    const result = await pool.query(
      `SELECT * FROM glucose_readings
       WHERE user_id = $1
       ORDER BY reading_date DESC, id DESC`,
      [userId]
    );

    return res.status(200).json({
      count: result.rows.length,
      readings: result.rows,
    });
  } catch (error) {
    console.error("Get readings error:", error.message);

    return res.status(500).json({
      message: "Server error while fetching readings",
    });
  }
};

// Update glucose reading
const updateReading = async (req, res) => {
  try {
    const { id } = req.params;
    const { reading_date, time_slot, glucose_value } = req.body;
    const userId = req.user.id;

    if (!reading_date || !time_slot || glucose_value === undefined) {
      return res.status(400).json({
        message: "Date, time slot and glucose value are required",
      });
    }


    // Validate date format (YYYY-MM-DD)
    if (
      typeof reading_date !== "string" ||
      !/^\d{4}-\d{2}-\d{2}$/.test(reading_date)
    ) {
      return res.status(400).json({
        message: "Invalid date format. Use YYYY-MM-DD",
      });
    }

    // Validate actual calendar date
    const parsedDate = new Date(`${reading_date}T00:00:00`);

    if (
      Number.isNaN(parsedDate.getTime()) ||
      parsedDate.getFullYear() !== Number(reading_date.slice(0, 4)) ||
      parsedDate.getMonth() + 1 !== Number(reading_date.slice(5, 7)) ||
      parsedDate.getDate() !== Number(reading_date.slice(8, 10))
    ) {
      return res.status(400).json({
        message: "Invalid calendar date",
      });
    }

    // Prevent future dates
    const today = new Date();
    const todayString = [
      today.getFullYear(),
      String(today.getMonth() + 1).padStart(2, "0"),
      String(today.getDate()).padStart(2, "0"),
    ].join("-");

    if (reading_date > todayString) {
      return res.status(400).json({
        message: "Future dates are not allowed",
      });
    }


    const value = Number(glucose_value);

    if (!Number.isInteger(value) || value < 40 || value > 600) {
      return res.status(400).json({
        message: "Glucose value must be an integer between 40 and 600",
      });
    }

    const validSlots = [
      "Morning",
      "After breakfast",
      "After lunch",
      "After dinner",
    ];

    if (!validSlots.includes(time_slot)) {
      return res.status(400).json({
        message: "Invalid time slot",
      });
    }

    const result = await pool.query(
      `UPDATE glucose_readings
       SET reading_date = $1,
           time_slot = $2,
           glucose_value = $3,
           updated_at = CURRENT_TIMESTAMP
       WHERE id = $4 AND user_id = $5
       RETURNING *`,
      [reading_date, time_slot, value, id, userId]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        message: "Reading not found",
      });
    }

    return res.status(200).json({
      message: "Glucose reading updated successfully",
      reading: result.rows[0],
    });

  } catch (error) {
    if (error.code === "23505") {
      return res.status(409).json({
        message: "A reading already exists for this time slot on this date",
      });
    }

    console.error("Update reading error:", error.message);

    return res.status(500).json({
      message: "Server error while updating reading",
    });
  }
};

// Delete glucose reading
const deleteReading = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;

    const result = await pool.query(
      `DELETE FROM glucose_readings
       WHERE id = $1 AND user_id = $2
       RETURNING *`,
      [id, userId]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        message: "Reading not found",
      });
    }

    return res.status(200).json({
      message: "Glucose reading deleted successfully",
      reading: result.rows[0],
    });
  } catch (error) {
    console.error("Delete reading error:", error.message);

    return res.status(500).json({
      message: "Server error while deleting reading",
    });
  }
};

module.exports = { addReading, getReadings, updateReading, deleteReading};