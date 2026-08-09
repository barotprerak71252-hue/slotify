require("dotenv").config();
const express = require("express");
const app = express();

app.use(express.json());

// Logger FIRST
app.use((req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next();
});

const authRoutes = require("./routes/authRoutes");
app.use("/auth", authRoutes);

const connectDB = require("./config/db");
connectDB();

const slotRoutes = require("./routes/slotRoutes");
app.use("/slots", slotRoutes);

app.get("/", (req, res) => {
    res.json({ message: "Welcome to Slotify API" });
});

const bookingRoutes = require("./routes/bookingRoutes");
app.use("/bookings", bookingRoutes);

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});

