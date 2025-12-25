import express from "express";
import {
  getUserInfo,
  getUserPfp,
  getAllUserInfo,
  getUserPrivateInfo,
  editUserInfo,
  editUserPfp,
  editUserEmail,
  deleteUser
} from "../controllers/userControllers.js";

import { getUserIdByToken } from "../middleware/authMiddleware.js";
import { uploadPfpMiddleware } from "../middleware/uploadMiddleware.js";

const router = express.Router();

// READ routes
router.get("/info", getUserIdByToken, getUserInfo);
router.get("/pfp", getUserIdByToken, getUserPfp);
router.get("/all", getUserIdByToken, getAllUserInfo);
router.get("/private", getUserIdByToken, getUserPrivateInfo);

// UPDATE routes
router.put("/info", getUserIdByToken, editUserInfo);
router.put("/pfp", getUserIdByToken, uploadPfpMiddleware, editUserPfp);
router.put("/email", getUserIdByToken, editUserEmail);

// DELETE route
router.delete("/", getUserIdByToken, deleteUser);

export default router;
