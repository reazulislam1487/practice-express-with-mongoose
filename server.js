import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import userRoutes from "./routes/userRoutes.js"; // ✅ include .js
import connectDB from "./config/db.js";

dotenv.config();
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Connect MongoDB
connectDB();

// Routes
app.use("/users", userRoutes);

// Default Route
app.get("/", (req, res) => {
  res.send("Server is Running");
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log("🚀 Server is running at port", PORT));

export default app;
