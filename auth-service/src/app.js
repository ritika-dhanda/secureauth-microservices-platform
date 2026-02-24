require("dotenv").config();
const express = require("express");
const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");

const app = express();

connectDB();

app.use(express.json());
// app.use("/auth", authRoutes);
app.use("/", authRoutes);


// app.get("/health", (req, res) => {
//   res.json({ success: true, message: "Auth Service Running 🚀" });
// });
app.get("/health", (req, res) => {
  res.json({
    service: "Auth Service",
    status: "OK"
  });
});

module.exports = app;
