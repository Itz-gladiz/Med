const express = require("express");

const router = express.Router();

const {
  getTodayQueue,
  startConsultation,
  completeConsultation,
} = require("../controllers/queueController");

// Get today's queue
router.get("/", getTodayQueue);

// Start consultation
router.put("/:id/start", startConsultation);

// Complete consultation
router.put("/:id/complete", completeConsultation);

module.exports = router;