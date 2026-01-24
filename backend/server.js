const express = require("express");
const http = require("http");
const mongoose = require("mongoose");
const socketIo = require("socket.io");
const Slot = require("./models/Slot");

mongoose.connect("mongodb://127.0.0.1/smart-parking");

const app = express();
const server = http.createServer(app);
const io = socketIo(server, { cors: { origin: "*" } });

app.use(express.json());

io.on("connection", socket => {
  console.log("Client connected");
});

setInterval(async () => {
  const slots = await Slot.find();
  io.emit("slotsUpdate", slots);
}, 2000);

server.listen(5000, () => console.log("Backend running on 5000"));
