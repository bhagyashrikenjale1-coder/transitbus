const Bus = require("../models/Bus");


// ==========================================
// GET ALL BUSES
// ==========================================

exports.getBuses = async (req, res) => {
  try {

    const buses = await Bus.find()
      .sort({ createdAt: -1 });

    res.status(200).json(buses);

  } catch (error) {

    console.error("Get Buses Error:", error);

    res.status(500).json({
      message: "Unable to load buses",
      error: error.message
    });
  }
};


// ==========================================
// GET SINGLE BUS
// ==========================================

exports.getBusById = async (req, res) => {
  try {

    const bus = await Bus.findById(
      req.params.id
    );

    if (!bus) {

      return res.status(404).json({
        message: "Bus not found"
      });
    }

    res.status(200).json(bus);

  } catch (error) {

    console.error("Get Bus Error:", error);

    res.status(500).json({
      message: "Unable to load bus",
      error: error.message
    });
  }
};


// ==========================================
// ADD BUS
// ==========================================

exports.createBus = async (req, res) => {
  try {

    const {
      busNumber,
      registrationNumber,
      driverName,
      route,
      capacity,
      departureTime,
      arrivalTime,
      status
    } = req.body;


    // ======================================
    // REQUIRED FIELDS
    // ======================================

    if (
      !busNumber ||
      !registrationNumber ||
      !driverName ||
      !route
    ) {

      return res.status(400).json({
        message:
          "Bus number, registration number, driver name and route are required"
      });
    }


    if (
      capacity === undefined ||
      capacity === ""
    ) {

      return res.status(400).json({
        message:
          "Bus capacity is required"
      });
    }


    // ======================================
    // CHECK DUPLICATE BUS NUMBER
    // ======================================

    const existingBus =
      await Bus.findOne({
        busNumber:
          busNumber.trim()
      });


    if (existingBus) {

      return res.status(400).json({
        message:
          "Bus number already exists"
      });
    }


    // ======================================
    // CHECK DUPLICATE REGISTRATION
    // ======================================

    const existingRegistration =
      await Bus.findOne({
        registrationNumber:
          registrationNumber.trim()
      });


    if (existingRegistration) {

      return res.status(400).json({
        message:
          "Registration number already exists"
      });
    }


    // ======================================
    // CREATE BUS
    // ======================================

    const bus = await Bus.create({

      busNumber:
        busNumber.trim(),

      registrationNumber:
        registrationNumber.trim(),

      driverName:
        driverName.trim(),

      route:
        route.trim(),

      capacity:
        Number(capacity),

      departureTime:
        departureTime || "",

      arrivalTime:
        arrivalTime || "",

      status:
        status === "Inactive"
          ? "Inactive"
          : "Active"

    });


    res.status(201).json({

      message:
        "Bus added successfully",

      bus

    });

  } catch (error) {

    console.error(
      "Create Bus Error:",
      error
    );

    res.status(500).json({
      message:
        "Unable to add bus",

      error:
        error.message
    });
  }
};


// ==========================================
// UPDATE BUS
// ==========================================

exports.updateBus = async (req, res) => {
  try {

    const {
      busNumber,
      registrationNumber,
      driverName,
      route,
      capacity,
      departureTime,
      arrivalTime,
      status
    } = req.body;


    // ======================================
    // FIND BUS
    // ======================================

    const bus =
      await Bus.findById(
        req.params.id
      );


    if (!bus) {

      return res.status(404).json({
        message:
          "Bus not found"
      });
    }


    // ======================================
    // CHECK DUPLICATE BUS NUMBER
    // ======================================

    if (
      busNumber !== undefined &&
      busNumber.trim() !==
        bus.busNumber
    ) {

      const duplicateBus =
        await Bus.findOne({

          busNumber:
            busNumber.trim(),

          _id: {
            $ne:
              req.params.id
          }

        });


      if (duplicateBus) {

        return res.status(400).json({
          message:
            "Bus number already exists"
        });
      }
    }


    // ======================================
    // CHECK DUPLICATE REGISTRATION
    // ======================================

    if (
      registrationNumber !== undefined &&
      registrationNumber.trim() !==
        bus.registrationNumber
    ) {

      const duplicateRegistration =
        await Bus.findOne({

          registrationNumber:
            registrationNumber.trim(),

          _id: {
            $ne:
              req.params.id
          }

        });


      if (duplicateRegistration) {

        return res.status(400).json({
          message:
            "Registration number already exists"
        });
      }
    }


    // ======================================
    // UPDATE BASIC DETAILS
    // ======================================

    if (busNumber !== undefined) {

      bus.busNumber =
        busNumber.trim();

    }


    if (
      registrationNumber !==
      undefined
    ) {

      bus.registrationNumber =
        registrationNumber.trim();

    }


    if (driverName !== undefined) {

      bus.driverName =
        driverName.trim();

    }


    if (route !== undefined) {

      bus.route =
        route.trim();

    }


    if (capacity !== undefined) {

      bus.capacity =
        Number(capacity);

    }


    // ======================================
    // UPDATE DEPARTURE TIME
    // ======================================

    if (
      departureTime !== undefined
    ) {

      bus.departureTime =
        departureTime;

    }


    // ======================================
    // UPDATE ARRIVAL TIME
    // ======================================

    if (
      arrivalTime !== undefined
    ) {

      bus.arrivalTime =
        arrivalTime;

    }


    // ======================================
    // UPDATE STATUS
    // ======================================

    if (status !== undefined) {

      bus.status =
        status === "Inactive"
          ? "Inactive"
          : "Active";

    }


    await bus.save();


    res.status(200).json({

      message:
        "Bus updated successfully",

      bus

    });

  } catch (error) {

    console.error(
      "Update Bus Error:",
      error
    );

    res.status(500).json({

      message:
        "Unable to update bus",

      error:
        error.message

    });
  }
};


// ==========================================
// DELETE BUS
// ==========================================

exports.deleteBus = async (req, res) => {
  try {

    const bus =
      await Bus.findByIdAndDelete(
        req.params.id
      );


    if (!bus) {

      return res.status(404).json({
        message:
          "Bus not found"
      });
    }


    res.status(200).json({

      message:
        "Bus deleted successfully"

    });

  } catch (error) {

    console.error(
      "Delete Bus Error:",
      error
    );

    res.status(500).json({

      message:
        "Unable to delete bus",

      error:
        error.message

    });
  }
};