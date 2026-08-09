//const slots = require("../data/slots");
const Slot = require("../models/Slot");

//exports.getSlots = (req, res) => {
   // res.status(200).json(slots);
//};

exports.getAllSlots = async (req, res) => {
    try {
         const filter = {};

        if (req.query.available === "true") {
            filter.isBooked = false;
        }
        
        const slots = await Slot.find(filter);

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

          // Convert "HH:MM" to minutes since midnight
        const toMinutes = (t) => {
            const [h, m] = t.split(":").map(Number);
            return h * 60 + m;
        };

        const newStart = toMinutes(time);
        const newEnd = newStart + Number(duration);

        // Get all slots on the same date
        const existingSlots = await Slot.find({ date });

        const hasConflict = existingSlots.some((slot) => {
            const existingStart = toMinutes(slot.time);
            const existingEnd = existingStart + Number(slot.duration);

            // Overlap if new start is before existing end AND new end is after existing start
            return newStart < existingEnd && newEnd > existingStart;
        });

         if (hasConflict) {
            return res.status(409).json({
                message: "Slot conflicts with an existing slot on this date"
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

exports.bookSlot = async (req, res) => {
  try {
    const slot = await Slot.findById(req.params.id);

    if (!slot) {
      return res.status(404).json({
        message: "Slot not found",
      });
    }

    if (slot.isBooked) {
      return res.status(400).json({
        message: "Slot is already booked",
      });
    }

    slot.isBooked = true;
    slot.bookedBy = req.user.id;
    await slot.save();

    res.status(200).json({
      message: "Slot booked successfully",
      slot,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

exports.cancelSlot = async (req, res) => {
    try {
        const slot = await Slot.findById(req.params.id);

        if (!slot) {
            return res.status(404).json({
                message: "Slot not found"
            });
        }

        if (!slot.isBooked) {
            return res.status(400).json({
                message: "Slot is not currently booked"
            });
        }

        const isOwner = slot.bookedBy && slot.bookedBy.toString() === req.user._id.toString();
        const isAdmin = req.user.role === "admin";

        if (!isOwner && !isAdmin) {
            return res.status(403).json({
                message: "Not authorized to cancel this booking"
            });
        }

        slot.isBooked = false;
        slot.bookedBy = null;
        await slot.save();

        res.status(200).json({
            message: "Booking cancelled successfully",
            slot
        });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

exports.getMyBookings = async (req, res) => {
    try {
        const bookings = await Slot.find({ bookedBy: req.user._id });

        res.status(200).json(bookings);
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};