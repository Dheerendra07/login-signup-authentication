const express = require("express");
const { register, login, profile } = require("../controllers/authController");
const authenticateToken = require("../middleware/authMiddleware");

const router = express.Router();

// Public routes.
router.post("/register", register);
router.post("/login", login);

// Protected route.
router.get("/profile", authenticateToken, profile);

module.exports = router;
