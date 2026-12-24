const jwt = require("jsonwebtoken");

const protect = (req, res, next) => {
    try {
        const token = req.headers.authorization?.split(" ")[1];

        if (!token) {
            return res.status(401).json({
                message: "Not authorized. Token required."
            });
        }

        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        req.user = decoded;

        next();

    } catch (error) {
        return res.status(401).json({
            message: "Invalid or expired token"
        });
    }
};

// Admin access
const adminOnly = (req, res, next) => {
    if (req.user && req.user.role === "admin") {
        next();
    } else {
        res.status(403).json({
            message: "Access denied. Admin only."
        });
    }
};

// Instructor access
const instructorOnly = (req, res, next) => {
    if (req.user && req.user.role === "instructor") {
        next();
    } else {
        res.status(403).json({
            message: "Access denied. Instructor only."
        });
    }
};

module.exports = {
    protect,
    adminOnly,
    instructorOnly
};