const express = require("express");
const mongoose = require("mongoose");
const router = express.Router();

// Liveness Probe (Is the Node Event Loop responsive?)
router.get("/health", (req, res) => {
    res.status(200).json({
        status: "UP",
        timestamp: new Date().toISOString(),
        uptime: process.uptime()
    });
});

// Readiness Probe (Is the DB connected and ready to serve traffic?)
router.get("/ready", (req, res) => {
    // 0 = disconnected, 1 = connected, 2 = connecting, 3 = disconnecting
    const isDbConnected = mongoose.connection.readyState === 1;

    if (isDbConnected) {
        res.status(200).json({ status: "READY", database: "connected" });
    } else {
        res.status(503).json({ status: "UNAVAILABLE", database: "disconnected" });
    }
});

module.exports = router;
