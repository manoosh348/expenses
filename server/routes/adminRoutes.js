// Manar Al-Khatri
const express = require("express");
const router = express.Router();
const Expense = require("../models/Expense");
const User = require("../models/User");
const { protect, adminOnly } = require("../middleware/auth");

// GET /api/admin/report
// Anonymous summary — no user identity revealed
router.get("/report", protect, adminOnly, async (req, res) => {
  try {
    // Total counts
    const totalUsers = await User.countDocuments({ role: "user" });
    const totalExpenses = await Expense.countDocuments();

    // Total amount spent across all users
    const amountResult = await Expense.aggregate([
      { $group: { _id: null, total: { $sum: "$price" } } }
    ]);
    const totalAmount = amountResult[0]?.total || 0;

    // Spending by category — no user info included
    const byCategory = await Expense.aggregate([
      {
        $group: {
          _id: "$category",
          total: { $sum: "$price" },
          count: { $sum: 1 }
        }
      },
      { $sort: { total: -1 } }
    ]);

    // Monthly trend — last 6 months
    const months = [];
    for (let i = 5; i >= 0; i--) {
      const d = new Date();
      d.setMonth(d.getMonth() - i);
      months.push(d.toISOString().slice(0, 7)); // "YYYY-MM"
    }

    const byMonth = await Expense.aggregate([
      {
        $addFields: {
          monthStr: { $substr: ["$date", 0, 7] }
        }
      },
      {
        $match: { monthStr: { $in: months } }
      },
      {
        $group: {
          _id: "$monthStr",
          total: { $sum: "$price" },
          count: { $sum: 1 }
        }
      },
      { $sort: { _id: 1 } }
    ]);

    // Fill missing months with 0 so chart always shows 6 bars
    const monthlyData = months.map((m) => {
      const found = byMonth.find((b) => b._id === m);
      return {
        month: m,
        total: found?.total || 0,
        count: found?.count || 0
      };
    });

    res.json({
      totalUsers,
      totalExpenses,
      totalAmount,
      byCategory,
      byMonth: monthlyData
    });

  } catch (err) {
    console.error("Admin report error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;