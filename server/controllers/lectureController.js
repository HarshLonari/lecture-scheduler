
const Lecture = require("../models/Lecture");
const Course = require("../models/Course");
const User = require("../models/User");

// Add Lecture
const addLecture = async (req, res) => {
    try {
        const {
            course,
            instructor,
            topic,
            lectureDate,
            startTime,
            endTime
        } = req.body;

        // Check required fields
        if (
            !course ||
            !instructor ||
            !topic ||
            !lectureDate ||
            !startTime ||
            !endTime
        ) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        // Validate date format
        if (
            !/^\d{4}-\d{2}-\d{2}$/.test(lectureDate) ||
            new Date(`${lectureDate}T00:00:00.000Z`).toISOString().slice(0, 10) !== lectureDate
        ) {
            return res.status(400).json({
                message: "Invalid lecture date. Use YYYY-MM-DD format."
            });
        }

        // Validate time format
        const timeRegex = /^([01]\d|2[0-3]):[0-5]\d$/;

        if (!timeRegex.test(startTime) || !timeRegex.test(endTime)) {
            return res.status(400).json({
                message: "Invalid time format. Use HH:MM."
            });
        }

        if (startTime >= endTime) {
            return res.status(400).json({
                message: "End time must be after start time."
            });
        }

        // Check course
        const existingCourse = await Course.findById(course);

        if (!existingCourse) {
            return res.status(404).json({
                message: "Course not found"
            });
        }

        // Check instructor
        const existingInstructor = await User.findOne({
            _id: instructor,
            role: "instructor"
        });

        if (!existingInstructor) {
            return res.status(404).json({
                message: "Instructor not found"
            });
        }

        // Check scheduling conflict
        const conflict = await Lecture.findOne({
            instructor,
            lectureDate
        });

        if (conflict) {
            return res.status(409).json({
                message: "Instructor already has a lecture scheduled on this date."
            });
        }

        // Create lecture
        const lecture = await Lecture.create({
            course,
            instructor,
            topic: topic.trim(),
            lectureDate,
            startTime,
            endTime
        });

        res.status(201).json({
            message: "Lecture scheduled successfully",
            lecture
        });

    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({
                message: "Instructor already has a lecture scheduled on this date."
            });
        }

        res.status(500).json({
            message: "Failed to schedule lecture",
            error: error.message
        });
    }
};


// Get All Lectures
const getAllLectures = async (req, res) => {
    try {
        const lectures = await Lecture.find()
            .populate("course", "name level image")
            .populate("instructor", "name email")
            .sort({ lectureDate: 1 });

        res.status(200).json({
            message: "Lectures fetched successfully",
            lectures
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch lectures",
            error: error.message
        });
    }
};


// Get Logged In Instructor's Lectures
const getMyLectures = async (req, res) => {
    try {
        const lectures = await Lecture.find({
            instructor: req.user.id
        })
            .populate("course", "name level image description")
            .sort({ lectureDate: 1 });

        res.status(200).json({
            message: "Your lectures fetched successfully",
            lectures
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch your lectures",
            error: error.message
        });
    }
};


module.exports = {
    addLecture,
    getAllLectures,
    getMyLectures
};
