require("dotenv").config();
const express = require("express");
const morgan = require("morgan");
const { createProxyMiddleware } = require("http-proxy-middleware");

const app = express();

app.use(morgan("dev"));

// Health
app.get("/health", (req, res) => {
  res.json({ success: true, message: "API Gateway running 🚀" });
});

// AUTH PROXY
app.use(
  "/auth",
  createProxyMiddleware({
    target: "http://auth-service:4000",
    changeOrigin: true,
    pathRewrite: { "^/auth": "" },
  })
);

// USER PROXY
app.use(
  "/users",
  createProxyMiddleware({
    target: "http://user-service:5000",
    changeOrigin: true,
    pathRewrite: { "^/users": "" },
  })
);

app.listen(3000, () => {
  console.log("API Gateway running on port 3000");
});