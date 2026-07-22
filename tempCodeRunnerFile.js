require("dotenv").config();


const express = require("express");
const connectDB = require("./config/db");


const app = express();


connectDB();

const slotRoutes = require("./routes/slotRoutes");

// Middleware
app.use(express.json());

// Logger Middleware
app.use((req, res, next) => {
