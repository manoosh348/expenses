// Athari Al-Aghbari
const express = require("express");
const router = express.Router();
const Expense = require("../models/Expense");
const { protect, adminOnly } = require("../middleware/auth"); // ✅ fix import

// GET ALL EXPENSES
// Admin sees ALL expenses, user sees only their own
router.get("/", protect, async (req, res) => {
  try {
    let expenses;

    if (req.user.role === "admin") {
      // Admin gets everything
      expenses = await Expense.find().sort({ createdAt: -1 });
    } else {
      // User gets only their own
      expenses = await Expense.find({ userId: req.user.id }).sort({ createdAt: -1 });
    }

    res.json(expenses);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET SINGLE EXPENSE
router.get("/:id", protect, async (req, res) => {
  try {
    const expense = await Expense.findOne({
      _id: req.params.id,
      userId: req.user.id,
    });

    if (!expense) {
      return res.status(404).json({ message: "Expense not found" });
    }

    res.json(expense);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ADD EXPENSE
router.post("/", protect, async (req, res) => {
  try {
    const { name, price, category, date } = req.body;

    if (!name || !price || !category || !date) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const newExpense = new Expense({
      name,
      price,
      category,
      date,
      userId: req.user.id,
    });

    await newExpense.save();
    res.status(201).json(newExpense);

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// UPDATE EXPENSE
router.put("/:id", protect, async (req, res) => {
  try {
    const updated = await Expense.findOneAndUpdate(
      { _id: req.params.id, userId: req.user.id },
      req.body,
      { new: true }
    );

    if (!updated) {
      return res.status(404).json({ message: "Expense not found" });
    }

    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// DELETE EXPENSE
router.delete("/:id", protect, async (req, res) => {
  try {
    const deleted = await Expense.findOneAndDelete({
      _id: req.params.id,
      userId: req.user.id,
    });

    if (!deleted) {
      return res.status(404).json({ message: "Expense not found" });
    }

    res.json({ message: "Deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;