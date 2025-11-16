// routes/adminRoutes.js
import express from "express";
import { body } from "express-validator";
import {
  getDashboard,
  deleteUser,
  createAnnouncement,
} from "../controllers/adminController.js";
import authMiddleware from "../middleware/authMiddleware.js";
import roleMiddleware from "../middleware/roleMiddleware.js";
import validateRequestMiddleware from "../middleware/validateRequest.js";

const router = express.Router();

// Admin dashboard
router.get(
  "/dashboard",
  authMiddleware,
  roleMiddleware(["admin"]),
  getDashboard
);

// Delete user
router.delete(
  "/user/:id",
  authMiddleware,
  roleMiddleware(["admin"]),
  deleteUser
);

// Create announcement (example admin feature)
router.post(
  "/announcement",
  [
    body("title").notEmpty().withMessage("Title is required"),
    body("content").notEmpty().withMessage("Content is required"),
  ],
  authMiddleware,
  roleMiddleware(["admin"]),
  validateRequestMiddleware,
  createAnnouncement
);

export default router;
