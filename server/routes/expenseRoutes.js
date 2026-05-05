const express = require("express");
const router = express.Router();
const Expense = require("../models/Expense");
const auth = require("../middleware/auth");


// ==========================
// 🔵 GET ALL EXPENSES
// ==========================
router.get("/", auth, async (req, res) => {
  try {
    const expenses = await Expense.find({ userId: req.user.id });
    res.json(expenses);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});


// ==========================
// 🔵 GET SINGLE EXPENSE
// ==========================
router.get("/:id", auth, async (req, res) => {
  try {
    const expense = await Expense.findOne({
      _id: req.params.id,
      userId: req.user.id
    });

    if (!expense) {
      return res.status(404).json({ message: "Expense not found" });
    }

    res.json(expense);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});


// ==========================
// 🟢 ADD EXPENSE
// ==========================
router.post("/", auth, async (req, res) => {
  try {
    const newExpense = new Expense({
      name: req.body.name,
      price: req.body.price,
      category: req.body.category,
      date: req.body.date,
      userId: req.user.id
    });

    await newExpense.save();
    res.json(newExpense);

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});


// ==========================
// 🟡 UPDATE EXPENSE
// ==========================
router.put("/:id", auth, async (req, res) => {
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


// ==========================
// 🔴 DELETE EXPENSE
// ==========================
router.delete("/:id", auth, async (req, res) => {
  try {
    const deleted = await Expense.findOneAndDelete({
      _id: req.params.id,
      userId: req.user.id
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