const User = require("../models/User");

// Get All Instructors
const getInstructors = async (req, res) => {
    try {
        const instructors = await User.find({
            role: "instructor"
        })
        .select("-password")
        .sort({ createdAt: -1 });

        res.status(200).json({
            message: "Instructors fetched successfully",
            instructors
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch instructors",
            error: error.message
        });
    }
};

module.exports = { getInstructors };