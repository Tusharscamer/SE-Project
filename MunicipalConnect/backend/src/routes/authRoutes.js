import express from "express";
import { body } from "express-validator";
import {
  registerUser,
  loginUser,
  getProfile
} from "../controllers/authController.js"; // your controller file name
import authMiddleware from "../middleware/authMiddleware.js";

// Middleware to validate request input
const validate = (req, res, next) => {
  const errors = req.validationErrors?.();
  if (errors && errors.length > 0) {
    return res.status(400).json({ message: errors[0].msg });
  }
  next();
};

const router = express.Router();

/**
 * @route   POST /api/auth/register
 * @desc    Register a new user
 * @access  Public
 */
router.post(
  "/register",
  [
    body("name").trim().notEmpty().withMessage("Name is required"),
    body("email").isEmail().withMessage("Valid email required"),
    body("phone").trim().notEmpty().withMessage("Phone number is required"),
    body("password")
      .isLength({ min: 4 })
      .withMessage("Password must be at least 4 characters long"),
  ],
  (req, res, next) => {
    // collect validation errors manually
    const errors = [];
    if (!req.body.name) errors.push({ msg: "Name is required" });
    if (!req.body.email) errors.push({ msg: "Valid email required" });
    if (!req.body.phone) errors.push({ msg: "Phone number is required" });
    if (!req.body.password || req.body.password.length < 4)
      errors.push({ msg: "Password must be at least 4 characters" });

    if (errors.length > 0) {
      return res.status(400).json({ message: errors[0].msg });
    }

    next();
  },
  registerUser
);

/**
 * @route   POST /api/auth/login
 * @desc    Login existing user
 * @access  Public
 */
router.post(
  "/login",
  [
    body("email").isEmail().withMessage("Valid email required"),
    body("password").notEmpty().withMessage("Password is required"),
  ],
  (req, res, next) => {
    const errors = [];
    if (!req.body.email) errors.push({ msg: "Email is required" });
    if (!req.body.password) errors.push({ msg: "Password is required" });

    if (errors.length > 0) {
      return res.status(400).json({ message: errors[0].msg });
    }

    next();
  },
  loginUser
);

/**
 * @route   GET /api/auth/me
 * @desc    Get profile of logged-in user
 * @access  Private
 */
router.get("/me", authMiddleware, getProfile);

export default router;
