//const slots = require("../data/slots");
const Slot = require("../models/Slot");

//exports.getSlots = (req, res) => {
   // res.status(200).json(slots);
//};

exports.getAllSlots = async (req, res) => {
    try {
        const slots = await Slot.find();

        res.status(200).json(slots);
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


exports.getSlotById = async (req, res) => {
    try {
        const slot = await Slot.findById(req.params.id);

        if (!slot) {
            return res.status(404).json({
                message: "Slot not found"
            });
        }

        res.status(200).json(slot);
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// exports.getSlotById = (req, res) => {

//   const id = Number(req.params.id);

//     const slot = slots.find(s => s.id === id);

//     if (!slot) {
//         return res.status(404).json({
//             message: "Slot not found"
//         });
//     }

//     res.status(200).json(slot);
// };

exports.createSlot = async (req, res) => {
    try {
        const { date, time, duration, isBooked } = req.body;

        if (!date || !time || !duration) {
            return res.status(400).json({
                message: "Missing required fields"
            });
        }

        const slot = await Slot.create({
            date,
            time,
            duration,
            isBooked
        });

        res.status(201).json(slot);
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// exports.createSlot = (req, res) => {

//     const { date, time, duration, isBooked } = req.body || {};

//     if (!date || !time || !duration) {

//         return res.status(400).json({
//             message: "Missing required fields"
//         });

//     }

//     const newSlot = {
//         id: slots.length + 1,
//         date,
//         time,
//         duration,
//         isBooked: isBooked ?? false
//     };

//     slots.push(newSlot);

//     res.status(201).json(newSlot);
// };


exports.deleteSlot = async (req, res) => {
    try {
        const slot = await Slot.findByIdAndDelete(req.params.id);

        if (!slot) {
            return res.status(404).json({
                message: "Slot not found"
            });
        }

        res.status(200).json({
            message: "Slot deleted successfully"
        });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// exports.deleteSlot = (req, res) => {

//     const id = Number(req.params.id);

//     const index = slots.findIndex(s => s.id === id);

//     if (index === -1) {

//         return res.status(404).json({
//             message: "Slot not found"
//         });

//     }

//     slots.splice(index, 1);

//     res.status(200).json({
//         message: "Slot deleted"
//     });

// };

exports.updateSlot = async (req, res) => {
    try {
        const slot = await Slot.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!slot) {
            return res.status(404).json({
                message: "Slot not found"
            });
        }

        res.status(200).json(slot);
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};