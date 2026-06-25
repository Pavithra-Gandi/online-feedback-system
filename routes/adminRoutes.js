const express = require("express");
const router = express.Router();

const adminController = require("../controllers/adminController");

// Example routes
router.post("/create", adminController.createAdmin);
router.get("/", adminController.getAdmins);

module.exports = router;