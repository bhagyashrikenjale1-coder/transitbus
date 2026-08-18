const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const mongoose = require("mongoose");
const User = require("../models/User");

// ==========================================
// CREATE TOKEN
// ==========================================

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

// ==========================================
// REGISTER
// ==========================================

exports.register = async (req, res) => {
  try {
    const {
      name,
      email,
      password,
      role,
      branch,
      route,
      fee,
    } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        message:
          "Name, email and password are required",
      });
    }

    const existingUser = await User.findOne({
      email: email.trim().toLowerCase(),
    });

    if (existingUser) {
      return res.status(400).json({
        message:
          "User already exists with this email",
      });
    }

    // ==========================================
    // VALIDATE ROUTE ID
    // ==========================================

    let routeId = null;

    if (route && route !== "") {
      if (!mongoose.Types.ObjectId.isValid(route)) {
        return res.status(400).json({
          message: "Invalid route ID",
        });
      }

      routeId = route;
    }

    // ==========================================
    // HASH PASSWORD
    // ==========================================

    const hashedPassword = await bcrypt.hash(
      password,
      10
    );

    // ==========================================
    // CREATE USER
    // ==========================================

    const user = await User.create({
      name: name.trim(),

      email: email.trim().toLowerCase(),

      password: hashedPassword,

      role: role || "student",

      branch: branch || "",

      route: routeId,

      fee:
        fee !== undefined && fee !== ""
          ? Number(fee)
          : 0,
    });

    const token = createToken(user);

    res.status(201).json({
      message: "Registration successful",

      token,

      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        branch: user.branch,
        route: user.route,
        fee: user.fee,
      },
    });
  } catch (error) {
    console.error(
      "Register Error:",
      error
    );

    res.status(500).json({
      message: "Unable to register user",
      error: error.message,
    });
  }
};

// ==========================================
// LOGIN
// ==========================================

exports.login = async (req, res) => {
  try {
    const {
      email,
      password,
    } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        message:
          "Email and password are required",
      });
    }

    const user = await User.findOne({
      email: email.trim().toLowerCase(),
    });

    if (!user) {
      return res.status(401).json({
        message:
          "Invalid email or password",
      });
    }

    const isMatch = await bcrypt.compare(
      password,
      user.password
    );

    if (!isMatch) {
      return res.status(401).json({
        message:
          "Invalid email or password",
      });
    }

    const token = createToken(user);

    res.status(200).json({
      message: "Login successful",

      token,

      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        branch: user.branch || "",
        route: user.route || null,
        fee: user.fee || 0,
      },
    });
  } catch (error) {
    console.error(
      "Login Error:",
      error
    );

    res.status(500).json({
      message: "Unable to login",
      error: error.message,
    });
  }
};

// ==========================================
// GET CURRENT USER PROFILE
// ==========================================

exports.getProfile = async (req, res) => {
  try {
    const student = await User.findById(
      req.user.id
    )
      .populate({
        path: "route",

        populate: {
          path: "driver",

          select:
            "name phone licenseNumber status",
        },
      })
      .select("-password");

    if (!student) {
      return res.status(404).json({
        message: "Student not found",
      });
    }

    // ==========================================
    // ROUTE
    // ==========================================

    const route = student.route || null;

    // ==========================================
    // DRIVER
    // ==========================================

    const driver = route?.driver || null;

    // ==========================================
    // RESPONSE
    // ==========================================

    res.status(200).json({
      student: {
        _id: student._id,

        name: student.name,

        email: student.email,

        branch:
          student.branch || "",

        route: route,

        routeName:
          route?.name || "",

        routeFee:
          route?.fee !== undefined
            ? route.fee
            : student.fee || 0,

        driver: driver,

        driverName:
          driver?.name || "",

        driverMobile:
          driver?.phone || "",
      },
    });
  } catch (error) {
    console.error(
      "Get Profile Error:",
      error
    );

    res.status(500).json({
      message:
        "Unable to load student profile",

      error: error.message,
    });
  }
};

// ==========================================
// GET ALL STUDENTS
// ==========================================

exports.getStudents = async (
  req,
  res
) => {
  try {
    const students =
      await User.find({
        role: "student",
      })
        .select("-password")
        .populate({
          path: "route",

          populate: {
            path: "driver",

            select:
              "name phone licenseNumber status",
          },
        })
        .sort({
          createdAt: -1,
        });

    res.status(200).json(
      students
    );
  } catch (error) {
    console.error(
      "Get Students Error:",
      error
    );

    res.status(500).json({
      message:
        "Unable to load students",

      error: error.message,
    });
  }
};

// ==========================================
// GET USER BY ID
// ==========================================

exports.getUserById = async (
  req,
  res
) => {
  try {
    const user =
      await User.findById(
        req.params.id
      )
        .select("-password")
        .populate({
          path: "route",

          populate: {
            path: "driver",

            select:
              "name phone licenseNumber status",
          },
        });

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    res.status(200).json(user);
  } catch (error) {
    console.error(
      "Get User Error:",
      error
    );

    res.status(500).json({
      message:
        "Unable to load user",

      error: error.message,
    });
  }
};

// ==========================================
// UPDATE USER
// ==========================================

exports.updateUser = async (
  req,
  res
) => {
  try {
    const {
      name,
      email,
      password,
      branch,
      route,
      role,
      fee,
    } = req.body;

    const user =
      await User.findById(
        req.params.id
      );

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    // ==========================================
    // NAME
    // ==========================================

    if (name !== undefined) {
      user.name =
        String(name).trim();
    }

    // ==========================================
    // EMAIL
    // ==========================================

    if (email !== undefined) {
      const newEmail =
        email
          .trim()
          .toLowerCase();

      const duplicate =
        await User.findOne({
          email: newEmail,

          _id: {
            $ne: req.params.id,
          },
        });

      if (duplicate) {
        return res.status(400).json({
          message:
            "Email already exists",
        });
      }

      user.email = newEmail;
    }

    // ==========================================
    // PASSWORD
    // ==========================================

    if (
      password !== undefined &&
      password !== ""
    ) {
      user.password =
        await bcrypt.hash(
          password,
          10
        );
    }

    // ==========================================
    // BRANCH
    // ==========================================

    if (branch !== undefined) {
      user.branch =
        String(branch).trim();
    }

    // ==========================================
    // ROUTE
    // ==========================================

    if (route !== undefined) {
      if (
        route === null ||
        route === ""
      ) {
        user.route = null;
      } else {
        if (
          !mongoose.Types.ObjectId.isValid(
            route
          )
        ) {
          return res.status(400).json({
            message:
              "Invalid route ID",
          });
        }

        user.route = route;
      }
    }

    // ==========================================
    // FEE
    // ==========================================

    if (
      fee !== undefined &&
      fee !== ""
    ) {
      user.fee = Number(fee);
    }

    // ==========================================
    // ROLE
    // ==========================================

    if (role !== undefined) {
      user.role = role;
    }

    // ==========================================
    // SAVE
    // ==========================================

    await user.save();

    // ==========================================
    // GET UPDATED USER
    // ==========================================

    const updatedUser =
      await User.findById(
        user._id
      )
        .select("-password")
        .populate({
          path: "route",

          populate: {
            path: "driver",

            select:
              "name phone licenseNumber status",
          },
        });

    res.status(200).json({
      message:
        "User updated successfully",

      user: updatedUser,
    });
  } catch (error) {
    console.error(
      "Update User Error:",
      error
    );

    res.status(500).json({
      message:
        "Unable to update user",

      error: error.message,
    });
  }
};

// ==========================================
// DELETE USER
// ==========================================

exports.deleteUser = async (
  req,
  res
) => {
  try {
    const user =
      await User.findByIdAndDelete(
        req.params.id
      );

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    res.status(200).json({
      message:
        "User deleted successfully",
    });
  } catch (error) {
    console.error(
      "Delete User Error:",
      error
    );

    res.status(500).json({
      message:
        "Unable to delete user",

      error: error.message,
    });
  }
};