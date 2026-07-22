const express = require("express");

const router = express.Router();

const slotController = require("../controllers/slotController");

router.get("/", slotController.getAllSlots);

router.get("/:id", slotController.getSlotById);

router.post("/", slotController.createSlot);

router.put("/:id", slotController.updateSlot);

router.delete("/:id", slotController.deleteSlot);

module.exports = router;