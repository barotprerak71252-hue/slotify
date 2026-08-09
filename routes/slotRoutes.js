const authMiddleware = require("../middleware/authMiddleware");
const express = require("express");

const router = express.Router();

const slotController = require("../controllers/slotController");

router.get("/", slotController.getAllSlots);

router.get("/:id", slotController.getSlotById);

router.post("/", authMiddleware, slotController.createSlot);

router.put("/:id", authMiddleware, slotController.updateSlot);

router.delete("/:id", authMiddleware, slotController.deleteSlot);

router.post("/:id/book", authMiddleware, slotController.bookSlot);

router.post("/:id/cancel", authMiddleware, slotController.cancelSlot);

module.exports = router;