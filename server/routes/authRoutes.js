const express = require("express");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const User = require("../models/User");

const router = express.Router();

// REGISTER
router.post("/register", async (req, res) => {
  try {
    const { name, email, password, gender } = req.body;

    // ✅ check if user already exists
    const existing = await User.findOne({ email });
    if (existing) return res.status(400).json({ message: "Email already registered" });

    // ✅ hash the password before saving
    const hashed = await bcrypt.hash(password, 10);

    const user = await User.create({ name, email, password: hashed, gender });

    const token = jwt.sign({ id: user._id }, "secret", { expiresIn: "1d" });

    res.json({
      token,
      user: { _id: user._id, name: user.name, email: user.email, gender: user.gender }
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post("/login", async (req, res) => {
  try {
    console.log("1️⃣ Body received:", req.body);

    const { email, password } = req.body;

    const user = await User.findOne({ email });
    console.log("2️⃣ User found:", user);

    if (!user) return res.status(400).json({ message: "User not found" });

    const isMatch = await bcrypt.compare(password, user.password);
    console.log("3️⃣ Password match:", isMatch);
    console.log("3️⃣ Entered password:", password);
    console.log("3️⃣ Stored password:", user.password);

    if (!isMatch) return res.status(400).json({ message: "Wrong password" });

    const token = jwt.sign({ id: user._id }, "secret", { expiresIn: "1d" });
    res.json({ token });

  } catch (err) {
    console.log("❌ Error:", err.message);
    res.status(500).json({ error: err.message });
  }
});
module.exports = router;