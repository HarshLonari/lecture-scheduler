const express = require("express");
const router = express.Router();

const {
    addLecture,
    getAllLectures,
    getMyLectures
} = require("../controllers/lectureController");

const {
    protect,
    adminOnly,
    instructorOnly
} = require("../middleware/authMiddleware");

// Instructor route
router.get(
    "/my-lectures",
    protect,
    instructorOnly,
    getMyLectures
);

router.post("/", protect, adminOnly, addLecture);

router.get("/", protect, adminOnly, getAllLectures);

module.exports = router;