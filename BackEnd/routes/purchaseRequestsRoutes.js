import express from "express";

import {
  addPurchaseRequest,
  getAnnouncementPurchaseRequests,
  getUserPurchaseRequests,
  acceptPurchaseRequest,
  refusePurchaseRequest,
  cancelPurchaseRequest,
  deleteRefusedPurchaseRequest
} from "../controllers/purchaseRequestController.js";

import { getUserIdByToken } from "../middleware/authMiddleware.js";

const router = express.Router();

// Buyer
router.post("/:announcementId", getUserIdByToken, addPurchaseRequest);
router.get("/me", getUserIdByToken, getUserPurchaseRequests);
router.delete("/:requestId", getUserIdByToken, cancelPurchaseRequest);

// Seller
router.get("/announcement/:announcementId", getUserIdByToken, getAnnouncementPurchaseRequests);
router.patch("/:requestId/accept", getUserIdByToken, acceptPurchaseRequest);
router.patch("/:requestId/refuse", getUserIdByToken, refusePurchaseRequest);

// Seller deletes refused request
router.delete(
  "/:requestId/delete-refused",
  getUserIdByToken,
  deleteRefusedPurchaseRequest
);




export default router;
