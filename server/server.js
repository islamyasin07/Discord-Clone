import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import http from "http";
import { Server } from "socket.io";

import connectDB from "./config/db.js";
import Channel from "./models/Channel.js";

import authRoutes from "./routes/authRoutes.js";
import channelRoutes from "./routes/channelRoutes.js";
import messageRoutes from "./routes/messageRoutes.js";

dotenv.config();

connectDB();

const app = express();
const server = http.createServer(app);

const CLIENT_URL = process.env.CLIENT_URL || "http://localhost:5173";

const io = new Server(server, {
  cors: {
    origin: CLIENT_URL,
    methods: ["GET", "POST"],
    credentials: true,
  },
});

app.use(
  cors({
    origin: CLIENT_URL,
    credentials: true,
  })
);

app.use(express.json());

// API Routes
app.use("/api/auth", authRoutes);
app.use("/api/channels", channelRoutes);
app.use("/api/messages", messageRoutes);

app.get("/", (req, res) => {
  res.send("Discord Clone API is running...");
});

app.get("/api/health", (req, res) => {
  res.json({
    status: "OK",
    message: "Server is healthy",
  });
});

const createDefaultChannels = async () => {
  try {
    const count = await Channel.countDocuments();

    if (count === 0) {
      await Channel.insertMany([
        { name: "general" },
        { name: "gaming" },
        { name: "study" },
        { name: "random" },
      ]);

      console.log("Default channels created");
    }
  } catch (error) {
    console.error("Default channels error:", error.message);
  }
};

createDefaultChannels();

io.on("connection", (socket) => {
  console.log("Socket connected:", socket.id);

  socket.on("join_channel", (channelId) => {
    if (!channelId) return;

    const roomId = String(channelId);
    socket.join(roomId);

    console.log(`Socket ${socket.id} joined room ${roomId}`);
  });

  socket.on("leave_channel", (channelId) => {
    if (!channelId) return;

    const roomId = String(channelId);
    socket.leave(roomId);

    console.log(`Socket ${socket.id} left room ${roomId}`);
  });

  socket.on("broadcast_message", ({ channelId, message }) => {
    if (!channelId || !message) return;

    const roomId = String(channelId);

    console.log(`Broadcasting message to room ${roomId}:`, message.content);

    socket.to(roomId).emit("receive_message", message);
  });

  socket.on("disconnect", () => {
    console.log("Socket disconnected:", socket.id);
  });
});

const PORT = process.env.PORT || 5000;

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});