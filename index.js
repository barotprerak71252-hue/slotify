
require("dotenv").config();

const express = require("express");
const cors = require("cors");

const app = express();

// CORS configuration
app.use(cors({
    origin: [
        "http://localhost:5173"
    ],
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"]
}));

app.use(express.json());

// Logger
app.use((req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next();
});

// Routes
const authRoutes = require("./routes/authRoutes");
app.use("/auth", authRoutes);

const connectDB = require("./config/db");
connectDB();

const slotRoutes = require("./routes/slotRoutes");
app.use("/slots", slotRoutes);

const bookingRoutes = require("./routes/bookingRoutes");
app.use("/bookings", bookingRoutes);

// Home route
app.get("/", (req, res) => {
    res.json({ message: "Welcome to Slotify API" });
});

// Start server
const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
