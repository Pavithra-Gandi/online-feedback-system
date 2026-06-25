const express = require("express");
const router = express.Router();

const feedbackController = require("../controllers/feedbackController");

// CREATE FEEDBACK
router.post("/create", feedbackController.createFeedback);

// GET FEEDBACK
router.get("/", feedbackController.getFeedback);

module.exports = router;