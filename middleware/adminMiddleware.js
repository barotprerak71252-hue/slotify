
// const adminOnly = (req, res, next) => {
//   // Check if user is authenticated
//   if (!req.user) {
//     return res.status(401).json({
//       message: "Authentication required",
//     });
//   }
//   console.log("ADMIN CHECK:", {
//     user: req.user.email,
//     role: req.user.role
//     });


//   // Check admin role
//   if (req.user.role !== "admin") {
//     return res.status(403).json({
//       message: "Access denied. Admin privileges required.",
//     });
//   }

//   next();
// };

// module.exports = adminOnly;

const adminOnly = (req, res, next) => {
  if (!req.user) {
    return res.status(401).json({
      message: "Authentication required",
    });
  }

  console.log("ADMIN CHECK:", {
    user: req.user.email,
    role: req.user.role
  });

  if (req.user.role !== "admin") {
    return res.status(403).json({
      message: "Access denied. Admin privileges required.",
    });
  }

  next();
};

module.exports = adminOnly;