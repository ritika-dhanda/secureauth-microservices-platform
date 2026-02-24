require("dotenv").config();
const express = require("express");
const connectDB = require("./config/db");
const userRoutes = require("./routes/userRoutes");

const app = express();

connectDB();

app.use(express.json());
app.use("/", userRoutes);

// app.get("/health", (req, res) => {
//   res.json({ success: true, message: "User Service Running 🚀" });
// });
app.get("/health", (req, res) => {
  res.json({
    service: "User Service",
    status: "OK"
  });
});
module.exports = app;
