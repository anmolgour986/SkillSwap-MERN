import express from "express";
import {
  registerUser,
  loginUser,
  getUserProfile,
  updateUserProfile,
  getAllUsers,
  getSingleUser,
} from "../controllers/userController.js";

import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

// ==========================
// Public Routes
// ==========================
router.post("/register", registerUser);
router.post("/login", loginUser);

// ==========================
// Users
// ==========================
router.get("/", getAllUsers);

// ==========================
// Profile
// ==========================
router.get("/profile", authMiddleware, getUserProfile);

router.put(
  "/profile",
  authMiddleware,
  updateUserProfile
);

// ==========================
// Single User
// ==========================
router.get("/:id", getSingleUser);

export default router;