const mongoose = require("mongoose");

const SlotSchema = new mongoose.Schema({
  number: Number,
  status: String,
  distance: Number,
  updatedAt: Date
});

module.exports = mongoose.model("Slot", SlotSchema);
