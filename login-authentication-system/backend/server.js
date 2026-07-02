// Load environment variables from the .env file.
require("dotenv").config();

const express = require("express");
const cors = require("cors");
const authRoutes = require("./routes/authRoutes");

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Basic health check route.
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Authentication backend is running.",
  });
});

// Authentication routes.
app.use("/api/auth", authRoutes);

// Global error handler for cleaner error responses.
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    message: "Something went wrong on the server.",
  });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
