import { Router } from "express";
import {
  addAnnouncement,
  getUserAnnouncements,
  getAnnouncementDetails,
  getAllAnnouncements,
  editUserAnnouncement,
  deleteUserAnnouncement,
  getBookByISBN,
  getPriceIndex,
} from "../controllers/announcementControllers.js";
import { getUserIdByToken } from "../middleware/authMiddleware.js";
import { uploadAnnouncementPicturesMiddleware } from "../middleware/picturesMiddleware.js";

const router = Router();

router.post(
  "/addAnnouncement",
  getUserIdByToken,
  uploadAnnouncementPicturesMiddleware,
  addAnnouncement,
);
router.get("/getUserAnnouncements", getUserIdByToken, getUserAnnouncements);
router.get("/getAnnouncementDetails", getUserIdByToken, getAnnouncementDetails);
router.get("/getAllAnnouncements", getAllAnnouncements);
router.patch(
  "/editUserAnnouncement",
  getUserIdByToken,
  uploadAnnouncementPicturesMiddleware,
  editUserAnnouncement,
);
router.delete(
  "/deleteUserAnnouncement",
  getUserIdByToken,
  uploadAnnouncementPicturesMiddleware,
  deleteUserAnnouncement,
);

router.get("/getBookByISBN", getBookByISBN);
router.get("/getPriceIndex", getPriceIndex);

export default router;
