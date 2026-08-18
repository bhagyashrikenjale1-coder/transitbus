const Driver = require("../models/Driver");

// ======================================================
// GET ALL DRIVERS
// ======================================================

exports.getDrivers = async (req, res) => {
  try {
    const drivers = await Driver.find()
      .sort({
        createdAt: -1,
      });

    res.status(200).json(drivers);
  } catch (error) {
    console.error(
      "GET DRIVERS ERROR:",
      error
    );

    res.status(500).json({
      message: "Unable to load drivers",
      error: error.message,
    });
  }
};

// ======================================================
// GET SINGLE DRIVER
// ======================================================

exports.getDriverById = async (
  req,
  res
) => {
  try {
    const driver =
      await Driver.findById(
        req.params.id
      );

    if (!driver) {
      return res.status(404).json({
        message: "Driver not found",
      });
    }

    res.status(200).json(driver);
  } catch (error) {
    console.error(
      "GET DRIVER ERROR:",
      error
    );

    res.status(500).json({
      message: "Unable to load driver",
      error: error.message,
    });
  }
};

// ======================================================
// ADD DRIVER
// ======================================================

exports.createDriver = async (
  req,
  res
) => {
  try {
    const {
      name,
      phone,
      route,
      licenseNumber,
      experienceYears,
      status,
    } = req.body;

    // ==================================================
    // VALIDATION
    // ==================================================

    if (
      !name ||
      !phone ||
      !licenseNumber
    ) {
      return res.status(400).json({
        message:
          "Name, phone and license number are required",
      });
    }

    // ==================================================
    // CHECK DUPLICATE LICENSE
    // ==================================================

    const existingDriver =
      await Driver.findOne({
        licenseNumber:
          licenseNumber.trim(),
      });

    if (existingDriver) {
      return res.status(400).json({
        message:
          "License number already exists",
      });
    }

    // ==================================================
    // CREATE DRIVER
    // ==================================================

    const driver =
      await Driver.create({
        name: name.trim(),

        phone: phone.trim(),

        route:
          route
            ? route.trim()
            : "",

        licenseNumber:
          licenseNumber.trim(),

        experienceYears:
          Number(
            experienceYears
          ) || 0,

        status: [
          "available",
          "assigned",
          "off-duty",
        ].includes(status)
          ? status
          : "available",
      });

    res.status(201).json({
      message:
        "Driver added successfully",

      driver,
    });
  } catch (error) {
    console.error(
      "CREATE DRIVER ERROR:",
      error
    );

    res.status(500).json({
      message:
        "Unable to add driver",
      error: error.message,
    });
  }
};

// ======================================================
// UPDATE DRIVER
// ======================================================

exports.updateDriver = async (
  req,
  res
) => {
  try {
    const {
      name,
      phone,
      route,
      licenseNumber,
      experienceYears,
      status,
    } = req.body;

    // ==================================================
    // FIND DRIVER
    // ==================================================

    const driver =
      await Driver.findById(
        req.params.id
      );

    if (!driver) {
      return res.status(404).json({
        message:
          "Driver not found",
      });
    }

    // ==================================================
    // CHECK DUPLICATE LICENSE
    // ==================================================

    if (
      licenseNumber !== undefined &&
      licenseNumber.trim() !==
        driver.licenseNumber
    ) {
      const duplicate =
        await Driver.findOne({
          licenseNumber:
            licenseNumber.trim(),

          _id: {
            $ne:
              req.params.id,
          },
        });

      if (duplicate) {
        return res.status(400).json({
          message:
            "License number already exists",
        });
      }
    }

    // ==================================================
    // UPDATE NAME
    // ==================================================

    if (name !== undefined) {
      driver.name =
        name.trim();
    }

    // ==================================================
    // UPDATE PHONE
    // ==================================================

    if (phone !== undefined) {
      driver.phone =
        phone.trim();
    }

    // ==================================================
    // UPDATE ROUTE
    // ==================================================

    if (route !== undefined) {
      driver.route =
        route.trim();
    }

    // ==================================================
    // UPDATE LICENSE
    // ==================================================

    if (
      licenseNumber !== undefined
    ) {
      driver.licenseNumber =
        licenseNumber.trim();
    }

    // ==================================================
    // UPDATE EXPERIENCE
    // ==================================================

    if (
      experienceYears !== undefined
    ) {
      driver.experienceYears =
        Number(
          experienceYears
        ) || 0;
    }

    // ==================================================
    // UPDATE STATUS
    // ==================================================

    if (status !== undefined) {
      if (
        [
          "available",
          "assigned",
          "off-duty",
        ].includes(status)
      ) {
        driver.status =
          status;
      }
    }

    // ==================================================
    // SAVE
    // ==================================================

    await driver.save();

    res.status(200).json({
      message:
        "Driver updated successfully",

      driver,
    });
  } catch (error) {
    console.error(
      "UPDATE DRIVER ERROR:",
      error
    );

    res.status(500).json({
      message:
        "Unable to update driver",
      error: error.message,
    });
  }
};

// ======================================================
// DELETE DRIVER
// ======================================================

exports.deleteDriver = async (
  req,
  res
) => {
  try {
    const driver =
      await Driver.findByIdAndDelete(
        req.params.id
      );

    if (!driver) {
      return res.status(404).json({
        message:
          "Driver not found",
      });
    }

    res.status(200).json({
      message:
        "Driver deleted successfully",
    });
  } catch (error) {
    console.error(
      "DELETE DRIVER ERROR:",
      error
    );

    res.status(500).json({
      message:
        "Unable to delete driver",
      error: error.message,
    });
  }
};