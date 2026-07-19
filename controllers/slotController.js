const slots = require("../data/slots");

exports.getSlots = (req, res) => {
    res.status(200).json(slots);
};

exports.getSlotById = (req, res) => {

    const id = Number(req.params.id);

    const slot = slots.find(s => s.id === id);

    if (!slot) {
        return res.status(404).json({
            message: "Slot not found"
        });
    }

    res.status(200).json(slot);
};

exports.createSlot = (req, res) => {

    const { date, time, duration, isBooked } = req.body || {};

    if (!date || !time || !duration) {

        return res.status(400).json({
            message: "Missing required fields"
        });

    }

    const newSlot = {
        id: slots.length + 1,
        date,
        time,
        duration,
        isBooked: isBooked ?? false
    };

    slots.push(newSlot);

    res.status(201).json(newSlot);
};

exports.deleteSlot = (req, res) => {

    const id = Number(req.params.id);

    const index = slots.findIndex(s => s.id === id);

    if (index === -1) {

        return res.status(404).json({
            message: "Slot not found"
        });

    }

    slots.splice(index, 1);

    res.status(200).json({
        message: "Slot deleted"
    });

};