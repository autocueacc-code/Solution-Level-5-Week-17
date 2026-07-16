const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    user_name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    password: {
      type: String,
      required: true,
    },
    image: {
      type: String,
      default:
        "https://banner2.cleanpng.com/20180728/sac/9128e319522f66aba9edf95180a86e7e.webp",
    },
    role: {
      type: String,
      enum: [process.env.ADMIN, process.env.USER],
      default: process.env.USER,
    },
  },
  { timestamps: true },
);

module.exports = new mongoose.model("Users", userSchema);
