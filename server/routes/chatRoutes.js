import express from "express";
import {
  sendMessage,
  getMessages,
  getChatUsers,
} from "../controllers/chatController.js";

import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

// ===============================
// Get Recent Chat Users
// ===============================
router.get("/users", authMiddleware, getChatUsers);

// ===============================
// Get Conversation
// ===============================
router.get("/:userId", authMiddleware, getMessages);

// ===============================
// Send Message
// ===============================
router.post("/send", authMiddleware, sendMessage);

export default router;