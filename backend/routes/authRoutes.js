const express = require("express");
const router = express.Router();
const User = require("../models/User");


// ================= REGISTER =================
router.post("/register", async (req, res) => {
  const { name, email, password } = req.body;

  const newUser = new User({
    name,
    email,
    password
  });

  await newUser.save();

  res.json({ message: "User Registered Successfully" });
});


// ================= LOGIN =================
router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });

  if (!user) {
    return res.status(400).json({ message: "User not found" });
  }

  if (user.password !== password) {
    return res.status(400).json({ message: "Invalid password" });
  }

  res.json({
    message: "Login successful",
    token: "dummy-token-123",
    username: user.name ,  // ✅ ADD THIS LINE
    useremail: email
  });
});



module.exports = router;
