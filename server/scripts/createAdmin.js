const connectDB = require("../config/db");

require("dotenv").config();

const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("../models/User");

const createAdmin = async () => {
  try {
    await connectDB();

    const existingAdmin = await User.findOne({
      email: "admin@ideamagix.com"
    });

    if (existingAdmin) {
      console.log("Admin account already exists.");
      process.exit(0);
    }

    const hashedPassword = await bcrypt.hash("Admin@12345", 10);

    await User.create({
      name: "Admin",
      email: "admin@ideamagix.com",
      password: hashedPassword,
      role: "admin"
    });

    console.log("Admin account created successfully!");
    console.log("Email: admin@ideamagix.com");
    console.log("Password: Admin@12345");

    process.exit(0);

  } catch (error) {
    console.log("Admin creation failed:", error.message);
    process.exit(1);
  }
};

createAdmin();
