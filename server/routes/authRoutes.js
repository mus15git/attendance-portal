const express = require("express");
const router = express.Router();   // ✅ MUST come first

// ✅ test route (AFTER router is created)
router.get("/test", (req, res) => {
  res.send("Auth route working");
});

const { register, login } = require("../controllers/authController");

router.post("/register", register);
router.post("/login", login);

module.exports = router;