import express from "express";
import {
  getUsers,
  getUserById,
  createUser,
  loginUser,
} from "../controllers/userController.js";

const router = express.Router();

router.get("/", getUsers);
router.get("/:id", getUserById);
router.post("/", createUser);
router.post("/login", loginUser);

export default router;
