// Manar Al-Khatri
const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      trim: true,
      lowercase: true,
    },
    password: {
      type: String,
      required: [true, "Password is required"],
      minlength: [6, "Password must be at least 6 characters"],
    },
    gender: {
      type: String,
      enum: ["male", "female", "other"],
      default: "other",
    },
    role: {
      type: String,
      enum: ["user", "admin"],  // only these two values allowed
      default: "user",           // everyone is a user by default
    },
  },
  {
    timestamps: true,            // adds createdAt and updatedAt
  }
);

module.exports = mongoose.model("User", userSchema);