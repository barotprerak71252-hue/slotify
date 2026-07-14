const express = require("express");

const app = express();

const slotRoutes = require("./routes/slotRoutes");

// Middleware
app.use(express.json());

// Logger Middleware
app.use((req, res, next) => {

    console.log(`${req.method} ${req.url}`);

    next();

});

// Welcome Route
app.get("/", (req, res) => {

    res.json({
        message: "Welcome to Slotify API"
    });

});

// Slot Routes
app.use("/slots", slotRoutes);

const PORT = 3000;

app.listen(PORT, () => {

    console.log(`Server running on http://localhost:${PORT}`);

});