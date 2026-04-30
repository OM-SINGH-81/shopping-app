const mongoose = require("mongoose");
const passportLocalMongoose = require("passport-local-mongoose");

const userSchema = new mongoose.Schema({
  age: {
    type: Number,
    required: true,
  },
  phoneNumber: {
    type: String,
  },
  gender: {
    type: String,
    required: true,
    enum: ["Male", "Female", "Other"],
  },
});

// passport-local-mongoose adds username, password (hashed+salt), and auth methods
userSchema.plugin(passportLocalMongoose);

const User = mongoose.model("User", userSchema);

module.exports = User;
