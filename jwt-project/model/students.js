const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  Name: { type: String, default: null },
  father: { type: String, default: null },
  email: { type: String, unique: true },
  phoneNo: { type: String },
  age: { type: String },
  
});

module.exports = mongoose.model("Students", userSchema);