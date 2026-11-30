const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");

const {
  getSummary,
  getDailyReport,
  getMonthToDateReport,
  getPreviousMonthReport,
} = require("../controllers/reportController");

// Summary report
router.get("/summary", authMiddleware, getSummary);

// Daily report
router.get("/daily", authMiddleware, getDailyReport);

// Month-to-date report
router.get("/month-to-date", authMiddleware, getMonthToDateReport);


// Previous month report
router.get("/previous-month", authMiddleware, getPreviousMonthReport);

module.exports = router;