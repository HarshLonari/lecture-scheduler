const Course = require("../models/Course");

// Add Course
const addCourse = async (req, res) => {
    try {
        const { name, level, description, image } = req.body;

        if (!name || !level || !description || !image) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        const course = await Course.create({
            name,
            level,
            description,
            image
        });

        res.status(201).json({
            message: "Course added successfully",
            course
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to add course",
            error: error.message
        });
    }
};

// Get All Courses
const getCourses = async (req, res) => {
    try {
        const courses = await Course.find().sort({
            createdAt: -1
        });

        res.status(200).json({
            courses
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch courses",
            error: error.message
        });
    }
};

module.exports = {
    addCourse,
    getCourses
};