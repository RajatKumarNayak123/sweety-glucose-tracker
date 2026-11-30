const pool = require("../config/db");

// Get glucose summary
const getSummary = async (req, res) => {
  try {
    const userId = req.user.id;

    const result = await pool.query(
      `SELECT
         MAX(glucose_value) AS highest,
         MIN(glucose_value) AS lowest,
         ROUND(AVG(glucose_value), 1) AS average,
         COUNT(*) AS total_readings
       FROM glucose_readings
       WHERE user_id = $1`,
      [userId]
    );

    return res.status(200).json({
      summary: result.rows[0],
    });

  } catch (error) {
    console.error("Summary error:", error.message);

    return res.status(500).json({
      message: "Server error while fetching summary",
    });
  }
};

// Get daily report
const getDailyReport = async (req, res) => {
  try {
    const userId = req.user.id;
    const { date } = req.query;

    if (!date) {
      return res.status(400).json({
        message: "Date is required",
      });
    }

    const result = await pool.query(
      `SELECT id, reading_date, time_slot, glucose_value
       FROM glucose_readings
       WHERE user_id = $1 AND reading_date = $2
       ORDER BY
         CASE time_slot
           WHEN 'Morning' THEN 1
           WHEN 'After breakfast' THEN 2
           WHEN 'After lunch' THEN 3
           WHEN 'After dinner' THEN 4
         END`,
      [userId, date]
    );

    return res.status(200).json({
      date,
      count: result.rows.length,
      readings: result.rows,
    });

  } catch (error) {
    console.error("Daily report error:", error.message);

    return res.status(500).json({
      message: "Server error while fetching daily report",
    });
  }
};

// Get month-to-date report
const getMonthToDateReport = async (req, res) => {
  try {
    const userId = req.user.id;
    const { date } = req.query;

    if (!date) {
      return res.status(400).json({
        message: "Date is required",
      });
    }

    const result = await pool.query(
      `SELECT id, reading_date, time_slot, glucose_value
       FROM glucose_readings
       WHERE user_id = $1
         AND reading_date >= DATE_TRUNC('month', $2::date)::date
         AND reading_date <= $2::date
       ORDER BY reading_date DESC,
         CASE time_slot
           WHEN 'Morning' THEN 1
           WHEN 'After breakfast' THEN 2
           WHEN 'After lunch' THEN 3
           WHEN 'After dinner' THEN 4
         END`,
      [userId, date]
    );

    return res.status(200).json({
      start_date: `${date.substring(0, 7)}-01`,
      end_date: date,
      count: result.rows.length,
      readings: result.rows,
    });

  } catch (error) {
    console.error("Month-to-date report error:", error.message);

    return res.status(500).json({
      message: "Server error while fetching month-to-date report",
    });
  }
};

// Get previous month report
const getPreviousMonthReport = async (req, res) => {
  try {
    const userId = req.user.id;

    const result = await pool.query(
      `SELECT id, reading_date, time_slot, glucose_value
       FROM glucose_readings
       WHERE user_id = $1
         AND reading_date >=
             (DATE_TRUNC('month', CURRENT_DATE) - INTERVAL '1 month')::date
         AND reading_date <
             DATE_TRUNC('month', CURRENT_DATE)::date
       ORDER BY reading_date DESC,
         CASE time_slot
           WHEN 'Morning' THEN 1
           WHEN 'After breakfast' THEN 2
           WHEN 'After lunch' THEN 3
           WHEN 'After dinner' THEN 4
         END`,
      [userId]
    );

    return res.status(200).json({
      count: result.rows.length,
      readings: result.rows,
    });

  } catch (error) {
    console.error("Previous month report error:", error.message);

    return res.status(500).json({
      message: "Server error while fetching previous month report",
    });
  }
};

module.exports = { getSummary, getDailyReport, getMonthToDateReport, getPreviousMonthReport };