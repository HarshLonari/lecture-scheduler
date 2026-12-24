const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
require("dotenv").config();

const connectDB = require("../config/db");
const User = require("../models/User");

const seedUsers = async () => {
    try {
        await connectDB();

        const users = [
            {
                name: "Rahul Sharma",
                email: "rahul@gmail.com",
                password: "rahul123",
                role: "instructor"
            },
            {
                name: "Amit Patil",
                email: "amit@gmail.com",
                password: "amit123",
                role: "instructor"
            },
            {
                name: "Priya Shah",
                email: "priya@gmail.com",
                password: "priya123",
                role: "instructor"
            }
        ];

        for (const user of users) {
            const existingUser = await User.findOne({
                email: user.email
            });

            if (!existingUser) {
                const hashedPassword = await bcrypt.hash(
                    user.password,
                    10
                );

                await User.create({
                    ...user,
                    password: hashedPassword
                });

                console.log(`${user.name} created`);
            } else {
                console.log(`${user.name} already exists`);
            }
        }

        console.log("Users seeded successfully");

    } catch (error) {
        console.log("Seeding failed:", error.message);
    } finally {
        await mongoose.disconnect();
    }
};

seedUsers();