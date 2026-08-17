const Driver = require("../models/Driver");


// ==========================================
// GET ALL DRIVERS
// ==========================================

exports.getDrivers = async (req, res) => {
  try {

    const drivers = await Driver.find()
      .sort({
        createdAt: -1
      });

    res.status(200).json(drivers);

  } catch (error) {

    console.error(
      "Get Drivers Error:",
      error
    );

    res.status(500).json({
      message:
        "Unable to load drivers",
      error: error.message
    });
  }
};


// ==========================================
// GET SINGLE DRIVER
// ==========================================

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
        message:
          "Driver not found"
      });
    }

    res.status(200).json(driver);

  } catch (error) {

    console.error(
      "Get Driver Error:",
      error
    );

    res.status(500).json({
      message:
        "Unable to load driver",
      error: error.message
    });
  }
};


// ==========================================
// ADD DRIVER
// ==========================================

exports.createDriver = async (
  req,
  res
) => {
  try {

    const {
      name,
      phone,
      licenseNumber,
      experienceYears,
      status
    } = req.body;


    if (
      !name ||
      !phone ||
      !licenseNumber
    ) {

      return res.status(400).json({
        message:
          "Name, phone and license number are required"
      });
    }


    // Check duplicate license

    const existingDriver =
      await Driver.findOne({
        licenseNumber:
          licenseNumber.trim()
      });


    if (existingDriver) {

      return res.status(400).json({
        message:
          "License number already exists"
      });
    }


    const driver =
      await Driver.create({

        name:
          name.trim(),

        phone:
          phone.trim(),

        licenseNumber:
          licenseNumber.trim(),

        experienceYears:
          Number(
            experienceYears
          ) || 0,

        status:
          [
            "available",
            "assigned",
            "off-duty"
          ].includes(status)
            ? status
            : "available"

      });


    res.status(201).json({

      message:
        "Driver added successfully",

      driver

    });

  } catch (error) {

    console.error(
      "Create Driver Error:",
      error
    );

    res.status(500).json({
      message:
        "Unable to add driver",
      error: error.message
    });
  }
};


// ==========================================
// UPDATE DRIVER
// ==========================================

exports.updateDriver = async (
  req,
  res
) => {
  try {

    const {
      name,
      phone,
      licenseNumber,
      experienceYears,
      status
    } = req.body;


    const driver =
      await Driver.findById(
        req.params.id
      );


    if (!driver) {

      return res.status(404).json({
        message:
          "Driver not found"
      });
    }


    // Check duplicate license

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
              req.params.id
          }
        });


      if (duplicate) {

        return res.status(400).json({
          message:
            "License number already exists"
        });
      }
    }


    if (name !== undefined) {

      driver.name =
        name.trim();

    }


    if (phone !== undefined) {

      driver.phone =
        phone.trim();

    }


    if (
      licenseNumber !==
      undefined
    ) {

      driver.licenseNumber =
        licenseNumber.trim();

    }


    if (
      experienceYears !==
      undefined
    ) {

      driver.experienceYears =
        Number(
          experienceYears
        ) || 0;

    }


    if (status !== undefined) {

      if (
        [
          "available",
          "assigned",
          "off-duty"
        ].includes(status)
      ) {

        driver.status =
          status;

      }

    }


    await driver.save();


    res.status(200).json({

      message:
        "Driver updated successfully",

      driver

    });

  } catch (error) {

    console.error(
      "Update Driver Error:",
      error
    );

    res.status(500).json({
      message:
        "Unable to update driver",
      error: error.message
    });
  }
};


// ==========================================
// DELETE DRIVER
// ==========================================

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
          "Driver not found"
      });
    }


    res.status(200).json({

      message:
        "Driver deleted successfully"

    });

  } catch (error) {

    console.error(
      "Delete Driver Error:",
      error
    );

    res.status(500).json({
      message:
        "Unable to delete driver",
      error: error.message
    });
  }
};