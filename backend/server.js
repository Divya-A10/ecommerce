import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import cors from "cors";

// Routes
import productRoutes from "./routes/productRoutes.js";

// Middleware
import { notFound } from "./middleware/notfound.js";
import { errorHandler } from "./middleware/errorMiddleware.js";

// Load environment variables
dotenv.config();

// Initialize app
const app = express();

// Core middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log("✅ MongoDB connected");
  } catch (error) {
    console.error("❌ MongoDB connection error:", error.message);
    process.exit(1); // Exit if DB connection fails
  }
};
connectDB();

// Base Route
app.get("/", (req, res) => {
  res.send("E-commerce API is running 🚀");
});

// Product Routes
app.use("/api/products", productRoutes);

// Middleware (should ALWAYS come after routes)
app.use(notFound);
app.use(errorHandler);

// Start the server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
