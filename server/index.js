// server.js
import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";

import userRoute from "./routes/users.js";
import pinRoute from "./routes/pins.js";

dotenv.config();

const app = express();

// Middleware
app.use(express.json());

// MongoDB connection
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URL, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log("✅ MongoDB connected!");
  } catch (error) {
    console.error("❌ MongoDB connection error:", error.message);
    process.exit(1); // Stop app if DB fails
  }
};
connectDB();

// Routes
app.use("/api/users", userRoute);
app.use("/api/pins", pinRoute);

// Start server
const PORT = process.env.PORT || 8800;
app.listen(PORT, () => {
  console.log(`🚀 Backend server running on port ${PORT}`);
});
