import express from "express";
import {
  sendRequest,
  getMyRequests,
  acceptRequest,
  rejectRequest,
  getRequestStatus,
} from "../controllers/requestController.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

// Send Skill Request
router.post("/send", authMiddleware, sendRequest);

// Get My Requests
router.get("/my", authMiddleware, getMyRequests);

// Accept Request
router.put("/accept/:id", authMiddleware, acceptRequest);

// Reject Request
router.put("/reject/:id", authMiddleware, rejectRequest);

// Get Request Status
router.get("/status/:receiverId", authMiddleware, getRequestStatus);

export default router;