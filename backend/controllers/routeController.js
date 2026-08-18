
const Route = require("../models/Route");
const Driver = require("../models/Driver");

// ======================================================
// GET ALL ROUTES
// ======================================================

exports.getRoutes = async (req, res) => {
  try {
    const routes = await Route.find()
      .populate(
        "driver",
        "name phone licenseNumber status"
      )
      .sort({
        createdAt: -1
      });

    res.status(200).json(routes);

  } catch (error) {
    console.error(
      "Get Routes Error:",
      error
    );

    res.status(500).json({
      message: "Unable to load routes",
      error: error.message
    });
  }
};

// ======================================================
// GET SINGLE ROUTE
// ======================================================

exports.getRouteById = async (
  req,
  res
) => {
  try {
    const route =
      await Route.findById(
        req.params.id
      ).populate(
        "driver",
        "name phone licenseNumber status"
      );

    if (!route) {
      return res.status(404).json({
        message: "Route not found"
      });
    }

    res.status(200).json(route);

  } catch (error) {
    console.error(
      "Get Route Error:",
      error
    );

    res.status(500).json({
      message: "Unable to load route",
      error: error.message
    });
  }
};

// ======================================================
// ADD ROUTE
// ======================================================

exports.createRoute = async (
  req,
  res
) => {
  try {
    const {
      name,
      source,
      destination,
      stops,
      distanceKm,
      estimatedMinutes,
      fee,
      driver
    } = req.body;

    if (
      !name ||
      !source ||
      !destination
    ) {
      return res.status(400).json({
        message:
          "Route name, source and destination are required"
      });
    }

    if (
      fee === undefined ||
      fee === ""
    ) {
      return res.status(400).json({
        message:
          "Route fee is required"
      });
    }

    let routeStops = [];

    if (Array.isArray(stops)) {
      routeStops = stops
        .map(
          stop =>
            String(stop).trim()
        )
        .filter(
          stop =>
            stop !== ""
        );
    }

    // ==========================================
    // CHECK DRIVER
    // ==========================================

    let assignedDriver = null;

    if (driver) {
      const driverExists =
        await Driver.findById(
          driver
        );

      if (!driverExists) {
        return res.status(400).json({
          message:
            "Selected driver not found"
        });
      }

      assignedDriver =
        driver;
    }

    // ==========================================
    // CREATE ROUTE
    // ==========================================

    const route =
      await Route.create({
        name:
          name.trim(),

        source:
          source.trim(),

        destination:
          destination.trim(),

        stops:
          routeStops,

        distanceKm:
          Number(distanceKm) || 0,

        estimatedMinutes:
          Number(
            estimatedMinutes
          ) || 0,

        fee:
          Number(fee),

        driver:
          assignedDriver
      });

    const populatedRoute =
      await Route.findById(
        route._id
      ).populate(
        "driver",
        "name phone licenseNumber status"
      );

    res.status(201).json({
      message:
        "Route added successfully",

      route:
        populatedRoute
    });

  } catch (error) {
    console.error(
      "Create Route Error:",
      error
    );

    res.status(500).json({
      message:
        "Unable to add route",

      error:
        error.message
    });
  }
};

// ======================================================
// UPDATE ROUTE
// ======================================================

exports.updateRoute = async (
  req,
  res
) => {
  try {
    const {
      name,
      source,
      destination,
      stops,
      distanceKm,
      estimatedMinutes,
      fee,
      driver
    } = req.body;

    const route =
      await Route.findById(
        req.params.id
      );

    if (!route) {
      return res.status(404).json({
        message:
          "Route not found"
      });
    }

    if (name !== undefined) {
      route.name =
        String(name).trim();
    }

    if (source !== undefined) {
      route.source =
        String(source).trim();
    }

    if (
      destination !== undefined
    ) {
      route.destination =
        String(destination).trim();
    }

    if (Array.isArray(stops)) {
      route.stops =
        stops
          .map(
            stop =>
              String(stop).trim()
          )
          .filter(
            stop =>
              stop !== ""
          );
    }

    if (
      distanceKm !== undefined
    ) {
      route.distanceKm =
        Number(distanceKm) || 0;
    }

    if (
      estimatedMinutes !== undefined
    ) {
      route.estimatedMinutes =
        Number(
          estimatedMinutes
        ) || 0;
    }

    if (
      fee !== undefined &&
      fee !== ""
    ) {
      route.fee =
        Number(fee);
    }

    // ==========================================
    // UPDATE DRIVER
    // ==========================================

    if (driver !== undefined) {

      if (
        driver === null ||
        driver === ""
      ) {
        route.driver = null;

      } else {

        const driverExists =
          await Driver.findById(
            driver
          );

        if (!driverExists) {
          return res.status(400).json({
            message:
              "Selected driver not found"
          });
        }

        route.driver =
          driver;
      }
    }

    await route.save();

    const populatedRoute =
      await Route.findById(
        route._id
      ).populate(
        "driver",
        "name phone licenseNumber status"
      );

    res.status(200).json({
      message:
        "Route updated successfully",

      route:
        populatedRoute
    });

  } catch (error) {
    console.error(
      "Update Route Error:",
      error
    );

    res.status(500).json({
      message:
        "Unable to update route",

      error:
        error.message
    });
  }
};

// ======================================================
// DELETE ROUTE
// ======================================================

exports.deleteRoute = async (
  req,
  res
) => {
  try {
    const route =
      await Route.findByIdAndDelete(
        req.params.id
      );

    if (!route) {
      return res.status(404).json({
        message:
          "Route not found"
      });
    }

    res.status(200).json({
      message:
        "Route deleted successfully"
    });

  } catch (error) {
    console.error(
      "Delete Route Error:",
      error
    );

    res.status(500).json({
      message:
        "Unable to delete route",

      error:
        error.message
    });
  }
};

