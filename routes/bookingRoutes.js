const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const slotController = require("../controllers/slotController");

router.get("/me", authMiddleware, slotController.getMyBookings);

module.exports = router;