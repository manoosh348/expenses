// Athari Al-Aghbari
const express = require("express");
const router = express.Router();
const Category = require("../models/Category");
const { protect, adminOnly } = require("../middleware/auth");

// GET all categories — everyone can see (needed when adding expense)
router.get("/", protect, async (req, res) => {
  try {
    const categories = await Category.find().sort({ name: 1 });
    res.json(categories);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// ADD category — admin only
router.post("/", protect, adminOnly, async (req, res) => {
  const { name } = req.body;
  if (!name || !name.trim()) {
    return res.status(400).json({ message: "Category name is required" });
  }
  try {
    const exists = await Category.findOne({
      name: { $regex: new RegExp(`^${name.trim()}$`, "i") }
    });
    if (exists) {
      return res.status(400).json({ message: "Category already exists" });
    }
    const category = await Category.create({ name: name.trim() });
    res.status(201).json(category);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// DELETE category — admin only
router.delete("/:id", protect, adminOnly, async (req, res) => {
  try {
    const category = await Category.findById(req.params.id);
    if (!category) {
      return res.status(404).json({ message: "Category not found" });
    }
    await Category.findByIdAndDelete(req.params.id);
    res.json({ message: "Category deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;