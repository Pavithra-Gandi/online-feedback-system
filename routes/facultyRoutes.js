const express = require("express");
const router = express.Router();

const facultyController = require("../controllers/facultyController");

// CREATE FACULTY
router.post("/create", facultyController.createFaculty);

// GET FACULTY
router.get("/", facultyController.getFaculty);

module.exports = router;