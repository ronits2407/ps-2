import express from "express"
import http from "http"
import dotenv from "dotenv"
import { Server } from "socket.io"
import axios from "axios"

dotenv.config()

import mongoose from "mongoose"
import User from "./models/user.models.js"
import cors from "cors"
import morgan from "morgan"

await mongoose.connect(process.env.MONGODB_URL)
const app=express()
app.use(cors())
app.use(morgan("dev"))
app.use(express.json())

import rateLimit from "express-rate-limit"
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  message: { success: false, error: "Too many requests" }
})
app.use(apiLimiter)
const server=http.createServer(app)
const port=process.env.PORT || 5000

const io=new Server(server,{
    cors:{
        origin:process.env.NEXT_BASE_URL
    }
})



app.post("/emit", async (req, res) => {
  const { userId, event, data } = req.body;

  try {
    const user = await User.findById(userId);

    if (user?.socketId) {
      io.to(user.socketId).emit(event, data);
    }

    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ success: false });
  }
});

io.on("connection", (socket) => {

  socket.on("identity", async (userId) => {
    try {
      socket.userId = userId
      await User.findByIdAndUpdate(userId, {
        socketId: socket.id,
        isOnline: true
      })
    } catch (err) {
      console.error("identity error:", err)
    }
  })

// server.js — sab jagah ek hi format rakho

socket.on("join-booking", async (bookingId) => {
  if (!socket.userId || !bookingId) return;
  try {
    const booking = await mongoose.connection.db.collection('bookings').findOne({ _id: new mongoose.Types.ObjectId(bookingId) });
    if (!booking) return;
    
    if (booking.userId?.toString() === socket.userId || booking.partnerId?.toString() === socket.userId) {
      console.log("joining room:", `booking-${bookingId}`);
      socket.join(`booking-${bookingId}`);
    }
  } catch (err) {
    console.error("join-booking error:", err);
  }
});

socket.on("driver-location-update", (data) => {
  const now = Date.now();
  if (socket.lastDriverLocUpdate && now - socket.lastDriverLocUpdate < 1000) return;
  socket.lastDriverLocUpdate = now;

  if (!data?.bookingId || !socket.rooms.has(`booking-${data.bookingId}`)) return;
  
  io.to(`booking-${data.bookingId}`)
    .emit("driver-location", {
      latitude: data.latitude,
      longitude: data.longitude,
      status: "arriving"
    });
});

socket.on("chat-message", (msg) => {
  if (!msg?.rideId || !socket.rooms.has(`booking-${msg.rideId}`)) return;
  
  io.to(`booking-${msg.rideId}`).emit("chat-message", msg);
});

  socket.on("update-location", async ({ latitude, longitude }) => {
    if (!socket.userId) return
    const now = Date.now();
    if (socket.lastUpdateLoc && now - socket.lastUpdateLoc < 1000) return;
    socket.lastUpdateLoc = now;
    
    try {
      await User.findByIdAndUpdate(socket.userId, {
        location: {
          type: "Point",
          coordinates: [longitude, latitude]
        }
      })
    } catch (err) {
      console.error("update-location error:", err)
    }
  })
 

  socket.on("disconnect", async () => {
    if (!socket.userId) return
    try {
      await User.findByIdAndUpdate(socket.userId, {
        isOnline: false,
        socketId: null
      })
    } catch (err) {
      console.error("disconnect error:", err)
    }
  })

})






server.listen(port,()=>{
    console.log("server started at",port)
})