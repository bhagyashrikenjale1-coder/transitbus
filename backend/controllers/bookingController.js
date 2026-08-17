const mongoose = require("mongoose");
const Booking = require("../models/Booking");
const Bus = require("../models/Bus");
const Route = require("../models/Route");

// ======================================================
// CREATE BOOKING
// ======================================================

exports.createBooking = async (req, res) => {
  try {
    const {
      bus,
      route,
      travelDate,
      seats,
      passengerName
    } = req.body;

    // --------------------------------------------------
    // CHECK LOGIN
    // --------------------------------------------------

    if (!req.user) {
      return res.status(401).json({
        message: "Not authorized"
      });
    }

    // --------------------------------------------------
    // REQUIRED FIELDS
    // --------------------------------------------------

    if (
      !bus ||
      !route ||
      !travelDate ||
      !seats ||
      !passengerName
    ) {
      return res.status(400).json({
        message: "All booking fields are required"
      });
    }

    // --------------------------------------------------
    // VALID IDs
    // --------------------------------------------------

    if (!mongoose.Types.ObjectId.isValid(bus)) {
      return res.status(400).json({
        message: "Invalid bus ID"
      });
    }

    if (!mongoose.Types.ObjectId.isValid(route)) {
      return res.status(400).json({
        message: "Invalid route ID"
      });
    }

    // --------------------------------------------------
    // CHECK BUS
    // --------------------------------------------------

    const selectedBus = await Bus.findById(bus);

    if (!selectedBus) {
      return res.status(404).json({
        message: "Bus not found"
      });
    }

    if (selectedBus.status !== "Active") {
      return res.status(400).json({
        message: "Selected bus is not active"
      });
    }

    // --------------------------------------------------
    // CHECK ROUTE
    // --------------------------------------------------

    const selectedRoute = await Route.findById(route);

    if (!selectedRoute) {
      return res.status(404).json({
        message: "Route not found"
      });
    }

    // --------------------------------------------------
    // VALIDATE SEATS
    // --------------------------------------------------

    if (!Array.isArray(seats) || seats.length === 0) {
      return res.status(400).json({
        message: "Please select at least one seat"
      });
    }

    const cleanSeats = [
      ...new Set(
        seats.map(Number)
      )
    ];

    if (
      cleanSeats.some(
        (seat) =>
          !Number.isInteger(seat) ||
          seat < 1 ||
          seat > selectedBus.capacity
      )
    ) {
      return res.status(400).json({
        message: `Seat number must be between 1 and ${selectedBus.capacity}`
      });
    }

    // --------------------------------------------------
    // CHECK ALREADY BOOKED SEATS
    // --------------------------------------------------

    const existingBookings =
      await Booking.find({
        bus: bus,
        travelDate: new Date(travelDate),
        status: "confirmed"
      });

    const bookedSeats = [];

    existingBookings.forEach(
      (booking) => {
        if (Array.isArray(booking.seats)) {
          bookedSeats.push(
            ...booking.seats.map(Number)
          );
        }
      }
    );

    const alreadyBooked =
      cleanSeats.filter(
        (seat) =>
          bookedSeats.includes(seat)
      );

    if (alreadyBooked.length > 0) {
      return res.status(400).json({
        message:
          `Seat(s) already booked: ${alreadyBooked.join(", ")}`
      });
    }

    // --------------------------------------------------
    // CREATE BOOKING
    // --------------------------------------------------

    const booking =
      await Booking.create({
        user: req.user.id,

        bus: bus,

        route: route,

        travelDate:
          new Date(travelDate),

        seats: cleanSeats,

        passengerName:
          passengerName.trim(),

        status: "confirmed"
      });

    // --------------------------------------------------
    // POPULATE RESPONSE
    // --------------------------------------------------

    const populatedBooking =
      await Booking.findById(
        booking._id
      )
        .populate(
          "bus",
          "busNumber registrationNumber driverName route capacity status"
        )
        .populate(
          "route",
          "name source destination stops distanceKm estimatedMinutes"
        );

    return res.status(201).json({
      message:
        "Bus booked successfully",

      booking:
        populatedBooking
    });

  } catch (error) {

    console.error(
      "CREATE BOOKING ERROR:",
      error
    );

    return res.status(500).json({
      message:
        "Unable to create booking",

      error:
        error.message
    });
  }
};


// ======================================================
// GET MY BOOKINGS
// ======================================================

exports.getMyBookings = async (
  req,
  res
) => {
  try {

    // --------------------------------------------------
    // CHECK LOGIN
    // --------------------------------------------------

    if (!req.user) {
      return res.status(401).json({
        message:
          "Not authorized"
      });
    }

    // --------------------------------------------------
    // GET LOGGED-IN STUDENT BOOKINGS
    // --------------------------------------------------

    const bookings =
      await Booking.find({
        user: req.user.id
      })
        .populate(
          "bus",
          "busNumber registrationNumber driverName route capacity status"
        )
        .populate(
          "route",
          "name source destination stops distanceKm estimatedMinutes"
        )
        .sort({
          createdAt: -1
        });

    return res.status(200).json(
      bookings
    );

  } catch (error) {

    console.error(
      "GET MY BOOKINGS ERROR:",
      error
    );

    return res.status(500).json({
      message:
        "Unable to load your bookings",

      error:
        error.message
    });
  }
};


// ======================================================
// CANCEL BOOKING
// ======================================================

exports.cancelBooking = async (
  req,
  res
) => {
  try {

    // --------------------------------------------------
    // CHECK LOGIN
    // --------------------------------------------------

    if (!req.user) {
      return res.status(401).json({
        message:
          "Not authorized"
      });
    }

    const {
      id
    } = req.params;

    // --------------------------------------------------
    // VALID BOOKING ID
    // --------------------------------------------------

    if (
      !mongoose.Types.ObjectId.isValid(id)
    ) {
      return res.status(400).json({
        message:
          "Invalid booking ID"
      });
    }

    // --------------------------------------------------
    // FIND USER'S BOOKING
    // --------------------------------------------------

    const booking =
      await Booking.findOne({
        _id: id,
        user: req.user.id
      });

    if (!booking) {
      return res.status(404).json({
        message:
          "Booking not found"
      });
    }

    // --------------------------------------------------
    // ALREADY CANCELLED
    // --------------------------------------------------

    if (
      booking.status ===
      "cancelled"
    ) {
      return res.status(400).json({
        message:
          "Booking is already cancelled"
      });
    }

    // --------------------------------------------------
    // CANCEL
    // --------------------------------------------------

    booking.status =
      "cancelled";

    await booking.save();

    return res.status(200).json({

      message:
        "Booking cancelled successfully",

      booking
    });

  } catch (error) {

    console.error(
      "CANCEL BOOKING ERROR:",
      error
    );

    return res.status(500).json({
      message:
        "Unable to cancel booking",

      error:
        error.message
    });
  }
};