// Athari Al-Aghbari
const mongoose = require("mongoose");

const expenseSchema = new mongoose.Schema({
  name: String,
  category: String,
  price: Number,
  description: String,
  date: Date,
  userId: String
});

module.exports = mongoose.model("Expense", expenseSchema);
