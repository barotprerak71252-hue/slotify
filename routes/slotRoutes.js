const express = require("express");

const router = express.Router();

const controller = require("../controllers/slotController");

router.get("/", controller.getSlots);

router.get("/:id", controller.getSlotById);

router.post("/", controller.createSlot);

router.delete("/:id", controller.deleteSlot);

module.exports = router;