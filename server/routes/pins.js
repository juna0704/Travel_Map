// routes/pins.js
import { Router } from "express";
import Pin from "../models/Pin.js";

const router = Router();

// ✅ Create a new pin
router.post("/", async (req, res) => {
  try {
    const newPin = new Pin(req.body);
    const savedPin = await newPin.save();
    return res.status(201).json(savedPin);
  } catch (error) {
    console.error("Error creating pin:", error.message);
    return res.status(500).json({ error: "Failed to create pin" });
  }
});

// ✅ Get all pins
router.get("/", async (_req, res) => {
  try {
    const pins = await Pin.find();
    return res.status(200).json(pins);
  } catch (error) {
    console.error("Error fetching pins:", error.message);
    return res.status(500).json({ error: "Failed to fetch pins" });
  }
});

export default router;
