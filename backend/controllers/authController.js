const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

// ======================================================
// CREATE TOKEN
// ======================================================

const createToken = (user) => {
  return jwt.sign(
    {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
    },
    process.env.JWT_SECRET,
    {
      expiresIn: "7d",
    }
  );
};

// ======================================================
// REGISTER
// ======================================================

const register = async (req, res) => {
  try {
    const {
      name,
      email,
      password,
      role,
      branch,
      route,
    } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        message: "Name, email and password are required",
      });
    }

    const existingUser = await User.findOne({
      email: email.toLowerCase(),
    });

    if (existingUser) {
      return res.status(400).json({
        message: "User already exists",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email: email.toLowerCase(),
      password: hashedPassword,
      role: role || "student",
      branch: branch || "",
      route: route || "",
    });

    res.status(201).json({
      message: "User registered successfully",

      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        branch: user.branch || "",
        route: user.route || "",
      },
    });
  } catch (error) {
    console.error("REGISTER ERROR:", error);

    res.status(500).json({
      message: "Server error during registration",
    });
  }
};

// ======================================================
// LOGIN
// ======================================================

const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        message: "Email and password are required",
      });
    }

    const user = await User.findOne({
      email: email.toLowerCase(),
    });

    if (!user) {
      return res.status(401).json({
        message: "Invalid email or password",
      });
    }

    const passwordMatch = await bcrypt.compare(
      password,
      user.password
    );

    if (!passwordMatch) {
      return res.status(401).json({
        message: "Invalid email or password",
      });
    }

    const token = createToken(user);

    res.json({
      message: "Login successful",

      token,

      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        branch: user.branch || "",
        route: user.route || "",
      },
    });
  } catch (error) {
    console.error("LOGIN ERROR:", error);

    res.status(500).json({
      message: "Server error during login",
    });
  }
};

// ======================================================
// GET ALL STUDENTS
// ======================================================

const getStudents = async (req, res) => {
  try {
    const students = await User.find({
      role: "student",
    })
      .select("-password")
      .sort({ createdAt: -1 });

    res.json(students);
  } catch (error) {
    console.error("GET STUDENTS ERROR:", error);

    res.status(500).json({
      message: "Unable to get students",
    });
  }
};

// ======================================================
// CREATE STUDENT
// ======================================================

const createStudent = async (req, res) => {
  try {
    const {
      name,
      email,
      password,
      branch,
      route,
    } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        message: "Name, email and password are required",
      });
    }

    const existingStudent = await User.findOne({
      email: email.toLowerCase(),
    });

    if (existingStudent) {
      return res.status(400).json({
        message: "Student already exists",
      });
    }

    const hashedPassword = await bcrypt.hash(
      password,
      10
    );

    const student = await User.create({
      name,
      email: email.toLowerCase(),
      password: hashedPassword,
      role: "student",
      branch: branch || "",
      route: route || "",
    });

    res.status(201).json({
      message: "Student added successfully",

      student: {
        _id: student._id,
        name: student.name,
        email: student.email,
        branch: student.branch || "",
        route: student.route || "",
        role: student.role,
        createdAt: student.createdAt,
      },
    });
  } catch (error) {
    console.error("CREATE STUDENT ERROR:", error);

    res.status(500).json({
      message: "Unable to create student",
    });
  }
};

// ======================================================
// UPDATE STUDENT
// ======================================================

const updateStudent = async (req, res) => {
  try {
    const { id } = req.params;

    const {
      name,
      email,
      branch,
      route,
    } = req.body;

    const student = await User.findOne({
      _id: id,
      role: "student",
    });

    if (!student) {
      return res.status(404).json({
        message: "Student not found",
      });
    }

    if (name !== undefined) {
      student.name = name;
    }

    if (email !== undefined) {
      student.email = email.toLowerCase();
    }

    if (branch !== undefined) {
      student.branch = branch;
    }

    if (route !== undefined) {
      student.route = route;
    }

    await student.save();

    res.json({
      message: "Student updated successfully",

      student: {
        id: student._id,
        name: student.name,
        email: student.email,
        branch: student.branch || "",
        route: student.route || "",
        role: student.role,
      },
    });
  } catch (error) {
    console.error("UPDATE STUDENT ERROR:", error);

    res.status(500).json({
      message: "Unable to update student",
    });
  }
};

// ======================================================
// DELETE STUDENT
// ======================================================

const deleteStudent = async (req, res) => {
  try {
    const { id } = req.params;

    const student = await User.findOne({
      _id: id,
      role: "student",
    });

    if (!student) {
      return res.status(404).json({
        message: "Student not found",
      });
    }

    await User.findByIdAndDelete(id);

    res.json({
      message: "Student deleted successfully",
    });
  } catch (error) {
    console.error("DELETE STUDENT ERROR:", error);

    res.status(500).json({
      message: "Unable to delete student",
    });
  }
};

// ======================================================
// GET MY PROFILE
// ======================================================

const getMyProfile = async (req, res) => {
  try {
    const userId = req.user._id || req.user.id;

    const student = await User.findById(userId)
      .select("-password");

    if (!student) {
      return res.status(404).json({
        message: "Student not found",
      });
    }

    if (student.role !== "student") {
      return res.status(403).json({
        message: "Only students can access this profile",
      });
    }

    res.json({
      id: student._id,
      name: student.name,
      email: student.email,
      role: student.role,
      branch: student.branch || "",
      route: student.route || "",
    });
  } catch (error) {
    console.error("GET MY PROFILE ERROR:", error);

    res.status(500).json({
      message: "Unable to get profile",
    });
  }
};

// ======================================================
// UPDATE MY PROFILE
// ======================================================
// Student स्वतः branch/route change करू शकणार नाही.
// Admin ने assign केलेली information फक्त display होईल.

const updateMyProfile = async (req, res) => {
  try {
    return res.status(403).json({
      message:
        "Students cannot change branch or route. Please contact administrator.",
    });
  } catch (error) {
    console.error("UPDATE MY PROFILE ERROR:", error);

    res.status(500).json({
      message: "Unable to update profile",
    });
  }
};

// ======================================================
// EXPORT
// ======================================================

module.exports = {
  register,
  login,
  getStudents,
  createStudent,
  updateStudent,
  deleteStudent,
  getMyProfile,
  updateMyProfile,
};