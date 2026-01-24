const mongoose = require("mongoose");
const Slot = require("./models/Slot");

mongoose.connect("mongodb://127.0.0.1/smart-parking");

setInterval(async () => {
  for (let i = 1; i <= 6; i++) {
    const distance = Math.floor(Math.random() * 50);
    const status = distance < 15 ? "occupied" : "available";

    await Slot.findOneAndUpdate(
      { number: i },
      { number: i, distance, status, updatedAt: new Date() },
      { upsert: true }
    );
  }
}, 3000);
