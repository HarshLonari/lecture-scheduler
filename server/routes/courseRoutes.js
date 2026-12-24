const express = require("express");
const router = express.Router();

const {
    addCourse,
    getCourses
} = require("../controllers/courseController");

const {
    protect,
    adminOnly
} = require("../middleware/authMiddleware");

// Admin routes
router.post("/", protect, adminOnly, addCourse);
router.get("/", protect, adminOnly, getCourses);

module.exports = router;