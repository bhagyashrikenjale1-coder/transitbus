const jwt = require("jsonwebtoken");


// ======================================================
// PROTECT
// ======================================================

const protect = (req, res, next) => {
  try {

    const authHeader =
      req.headers.authorization;


    // --------------------------------------------------
    // CHECK AUTHORIZATION HEADER
    // --------------------------------------------------

    if (
      !authHeader ||
      !authHeader.startsWith("Bearer ")
    ) {
      return res.status(401).json({
        message:
          "Not authorized, token missing"
      });
    }


    // --------------------------------------------------
    // GET TOKEN
    // --------------------------------------------------

    const token =
      authHeader.split(" ")[1];


    if (!token) {
      return res.status(401).json({
        message:
          "Not authorized, token missing"
      });
    }


    // --------------------------------------------------
    // VERIFY TOKEN
    // --------------------------------------------------

    const decoded =
      jwt.verify(
        token,
        process.env.JWT_SECRET
      );


    // --------------------------------------------------
    // SAVE USER IN REQUEST
    // --------------------------------------------------

    req.user = decoded;


    next();

  } catch (error) {

    console.error(
      "AUTH MIDDLEWARE ERROR:",
      error
    );


    return res.status(401).json({
      message:
        "Not authorized, invalid or expired token"
    });
  }
};


// ======================================================
// ADMIN ONLY
// ======================================================

const adminOnly = (
  req,
  res,
  next
) => {

  if (!req.user) {
    return res.status(401).json({
      message:
        "Not authorized"
    });
  }


  if (
    req.user.role !== "admin"
  ) {
    return res.status(403).json({
      message:
        "Admin access required"
    });
  }


  next();
};


module.exports = {
  protect,
  adminOnly
};