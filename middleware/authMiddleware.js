const jwt = require("jsonwebtoken");
const User = require("../models/User");

const protect = async(req, res, next) => {
  try {
    // Get Authorization header
    const authHeader = req.headers.authorization;

    // Check if token exists
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        message: "Access denied. No token provided.",
      });
    }

    // Extract token
    const token = authHeader.split(" ")[1];

    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const user = await User.findById(decoded.id).select("-password");

    if(!user){
      return res.status(401).json({
        message: "User not found. Token invalid.",
      });
    }
    

    // Save user data in request
    req.user = user;

    // Continue to next middleware/route
    next();

  } catch (error) {
    res.status(401).json({
      message: "Invalid or expired token",
    });
  }
};

module.exports = protect;