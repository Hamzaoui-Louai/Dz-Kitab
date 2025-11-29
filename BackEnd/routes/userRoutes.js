import express from "express";
import {
  getUserInfo,
  getUserPfp,
  getAllUserInfo,
  getUserPrivateInfo,
} from "../controllers/userControllers.js";

import { authenticateUser } from "../middleware/authMiddleware.js";

const router = express.Router();

// Read routes
router.get("/info", authenticateUser, getUserInfo);
router.get("/pfp", authenticateUser, getUserPfp);
router.get("/all", authenticateUser, getAllUserInfo);
router.get("/private", authenticateUser, getUserPrivateInfo);