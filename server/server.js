import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import http from "http";
import { Server } from "socket.io";

import connectDB from "./config/db.js";

import userRoutes from "./routes/userRoutes.js";
import requestRoutes from "./routes/requestRoutes.js";
import chatRoutes from "./routes/chatRoutes.js";

dotenv.config();

// Connect MongoDB
connectDB();

const app = express();

// Create HTTP Server
const server = http.createServer(app);

// Socket.io Setup
export const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173",
    methods: ["GET", "POST"],
  },
});

// Middleware
app.use(cors());
app.use(express.json());

// =========================
// Socket Connection
// =========================
io.on("connection", (socket) => {
  console.log("🟢 User Connected:", socket.id);

  // User joins personal room
  socket.on("joinRoom", (userId) => {
    socket.join(userId);
    console.log(`✅ User Joined Room: ${userId}`);
  });

  // Real-time Message
  socket.on("sendMessage", (data) => {
    /*
      data = {
        sender,
        receiver,
        message
      }
    */

    io.to(data.receiver).emit("receiveMessage", data);
  });

  socket.on("disconnect", () => {
    console.log("🔴 User Disconnected:", socket.id);
  });
});

// =========================
// Routes
// =========================
app.use("/api/users", userRoutes);
app.use("/api/requests", requestRoutes);
app.use("/api/chat", chatRoutes);

// Home Route
app.get("/", (req, res) => {
  res.send("SkillSwap Backend Running 🚀");
});

// =========================
// Start Server
// =========================
const PORT = process.env.PORT || 5000;

server.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});