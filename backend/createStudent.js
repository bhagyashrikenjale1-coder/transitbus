require("dotenv").config();

const bcrypt = require("bcryptjs");
const mongoose = require("mongoose");

const User = require("./models/User");
const connectDB = require("./config/db");

const createStudent = async () => {
  try {
    await connectDB();

    const email = "student@gmail.com";
    const password = "student123";

    const existingStudent = await User.findOne({
      email,
    });

    if (existingStudent) {
      existingStudent.role = "user";

      existingStudent.password =
        await bcrypt.hash(password, 10);

      await existingStudent.save();

      console.log(
        "Student account updated successfully!"
      );
    } else {
      const hashedPassword =
        await bcrypt.hash(password, 10);

      await User.create({
        name: "Student",
        email,
        password: hashedPassword,
        role: "user",
      });

      console.log(
        "Student account created successfully!"
      );
    }

    console.log("");
    console.log("Student Login Details");
    console.log("---------------------");
    console.log("Email: student@gmail.com");
    console.log("Password: student123");
    console.log("Role: user");

    await mongoose.connection.close();

    process.exit(0);

  } catch (error) {
    console.error(
      "Error creating student:",
      error.message
    );

    process.exit(1);
  }
};

createStudent();