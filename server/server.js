const express = require("express");
const cors = require("cors");
const authRoutes = require("./routes/authRoutes");
const courseRoutes = require("./routes/courseRoutes");
const instructorRoutes = require("./routes/instructorRoutes");
const lectureRoutes = require("./routes/lectureRoutes");
require("dotenv").config();

const connectDB = require("./config/db");

const app = express();

// Middleware - routes se pehle hona chahiye
app.use(cors({
    origin: [
        "http://localhost:5173",
        "https://lecture-scheduler-six.vercel.app"
    ],
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
    allowedHeaders: ["Content-Type", "Authorization"]
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/courses", courseRoutes);
app.use("/api/instructors", instructorRoutes);
app.use("/api/lectures", lectureRoutes);

// Test route
app.get("/", (req, res) => {
    res.send("Online Lecture Scheduling API is running");
});

// Start server
const PORT = process.env.PORT || 5000;

const startServer = async () => {
    await connectDB();

    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
};

startServer();