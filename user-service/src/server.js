require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const protect = require("./middleware/authMiddleware");
const authorize = require("./middleware/roleMiddleware");
const User = require("./models/User");

const app = express();

app.use(express.json());

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("User DB connected ✅"))
  .catch((err) => console.error("DB Error:", err));

app.get("/health", (req, res) => {
  res.json({
    success: true,
    message: "User Service running",
  });
});

// 🔐 Protected Route
app.get("/", protect, authorize(["admin"]), async (req, res) => {
  const users = await User.find();

  res.json({
    success: true,
    data: users,
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`User Service running on port ${PORT}`);
});