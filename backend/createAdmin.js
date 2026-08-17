require("dotenv").config();

const bcrypt = require("bcryptjs");
const mongoose = require("mongoose");

const User = require("./models/User");

const connectDB = require("./config/db");

const createAdmin = async () => {
  try {
    await connectDB();

    const email = "admin@gmail.com";
    const password = "admin123";

    const existingAdmin = await User.findOne({
      email,
    });

    if (existingAdmin) {
      existingAdmin.role = "admin";

      existingAdmin.password =
        await bcrypt.hash(password, 10);

      await existingAdmin.save();

      console.log("Admin account updated successfully!");
    } else {
      const hashedPassword =
        await bcrypt.hash(password, 10);

      await User.create({
        name: "Admin",
        email,
        password: hashedPassword,
        role: "admin",
      });

      console.log("Admin account created successfully!");
    }

    console.log("");
    console.log("Email: admin@gmail.com");
    console.log("Password: admin123");
    console.log("Role: admin");

    await mongoose.connection.close();

    process.exit(0);

  } catch (error) {
    console.error(
      "Error creating admin:",
      error.message
    );

    process.exit(1);
  }
};

createAdmin();