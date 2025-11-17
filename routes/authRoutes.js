const express = require("express");
const router = express.Router();
const auth = require("../controllers/authController");
const path = require("path");

// GET formularios
router.get("/register", (req, res) =>
  res.sendFile(path.join(__dirname, "../public/register.html"))
);

router.get("/login", (req, res) =>
  res.sendFile(path.join(__dirname, "../public/login.html"))
);

router.get("/home", (req, res) =>
  res.sendFile(path.join(__dirname, "../public/index.html"))
);

// POST acciones
router.post("/register", auth.registerUser);
router.post("/login", auth.loginUser);
router.get("/logout", auth.logout);

module.exports = router;
