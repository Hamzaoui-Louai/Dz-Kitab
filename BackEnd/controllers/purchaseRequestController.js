import prisma from "../prisma/prismaClient.js";

import crypto from "crypto";

function hashString(str) {
  return crypto.createHash("sha256").update(str).digest("hex");
}



// CREATE 
export async function addPurchaseRequest(req, res) {
  try {
    const { announcementId } = req.params;   // URL
    const { senderEmail, senderPhoneNumber, requestMessage } = req.body;
    const senderId = req.tokenUserId;

    if (!senderEmail || !senderPhoneNumber) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    const announcement = await prisma.announcements.findUnique({
      where: { id: parseInt(announcementId) }
    });

    if (!announcement)
      return res.status(404).json({ message: "Announcement not found" });

    if (announcement.userId === senderId) {
      return res.status(403).json({ message: "You cannot request your own book" });
    }

    // ✅ Check ila user deja b3ath request
    const existing = await prisma.purchaseRequests.findFirst({
      where: {
        senderId,
        announcementId: parseInt(announcementId)
      }
    });

    if (existing) {
      return res.status(409).json({ message: "Request already sent" });
    }

    const newRequest = await prisma.purchaseRequests.create({
      data: {
        senderId,
        sellerId: announcement.userId,
        announcementId: parseInt(announcementId),
        senderEmail,
        senderPhoneNumber,
        requestMessage,
        state: "pending"
      }
    });

    res.status(201).json({ message: "Request sent", purchaseRequest: newRequest });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}



// READ : Seller sees requests for his announcement
export async function getAnnouncementPurchaseRequests(req, res) {
    try {
        const { announcementId } = req.params;
        const sellerId = req.tokenUserId; // daba b JWT token

        const announcement = await prisma.announcements.findUnique({
            where: { id: parseInt(announcementId) }
        });

        if (!announcement)
            return res.status(404).json({ message: "Announcement not found" });

        if (announcement.userId !== sellerId)
            return res.status(403).json({ message: "Not allowed" });

        const requests = await prisma.purchaseRequests.findMany({
            where: { announcementId: parseInt(announcementId) },
            include: {
                sender: {
                    select: {
                        id: true,
                        fullName: true,
                        email: true,
                        phoneNumber: true
                    }
                }
            }
        });

        // Mask sensitive info if not accepted
const safeRequests = requests.map(r => ({
  ...r,
  senderEmail:
    r.state === "accepted" ? r.senderEmail : hashString(r.senderEmail),
  senderPhoneNumber:
    r.state === "accepted" ? r.senderPhoneNumber : hashString(r.senderPhoneNumber)
}));

        res.json(safeRequests);


    } catch (err) {
        res.status(500).json({ message: err.message });
    }
}

// READ : Buyer sees the requests he sent

export async function getUserPurchaseRequests(req, res) {
    try {
        const senderId = req.tokenUserId;

        const requests = await prisma.purchaseRequests.findMany({
            where: { senderId }
        });

        res.json(requests);

    } catch (err) {
        res.status(500).json({ message: err.message });
    }
}




// UPDATE : Seller accepts request

export async function acceptPurchaseRequest(req, res) {
    try {
        const { requestId } = req.params;
        const sellerId = req.tokenUserId;

        const request = await prisma.purchaseRequests.findUnique({
            where: { id: parseInt(requestId) },
            include: { announcement: true }
        });

        if (!request)
            return res.status(404).json({ message: "Request not found" });

        if (request.sellerId !== sellerId)
            return res.status(403).json({ message: "Not allowed" });

        const updated = await prisma.purchaseRequests.update({
            where: { id: parseInt(requestId) },
            data: { state: "accepted" }
        });

        res.json(updated);

    } catch (err) {
        res.status(500).json({ message: err.message });
    }
}




// UPDATE state

export async function refusePurchaseRequest(req, res) {
    try {
        const { requestId } = req.params;
        const sellerId = req.tokenUserId;

        const request = await prisma.purchaseRequests.findUnique({
            where: { id: parseInt(requestId) },
            include: { announcement: true }
        });

        if (!request)
            return res.status(404).json({ message: "Request not found" });

        if (request.sellerId !== sellerId)
            return res.status(403).json({ message: "Not allowed" });

        const updated = await prisma.purchaseRequests.update({
            where: { id: parseInt(requestId) },
            data: { state: "refused" }
        });

        res.json(updated);

    } catch (err) {
        res.status(500).json({ message: err.message });
    }
}




// DELETE : Buyer cancels his request

export async function cancelPurchaseRequest(req, res) {
    try {
        const { requestId } = req.params;
        const senderId = req.tokenUserId;

        const request = await prisma.purchaseRequests.findUnique({
            where: { id: parseInt(requestId) }
        });

        if (!request)
            return res.status(404).json({ message: "Request not found" });

        if (request.senderId !== senderId)
            return res.status(403).json({ message: "Not allowed" });

        await prisma.purchaseRequests.delete({
            where: { id: parseInt(requestId) }
        });

        res.json({ message: "Request cancelled" });

    } catch (err) {
        res.status(500).json({ message: err.message });
    }
}


// DELETE : Seller deletes a refused request

export async function deleteRefusedPurchaseRequest(req, res) {
    try {
        const { requestId } = req.params;
        const sellerId = req.tokenUserId;

        const request = await prisma.purchaseRequests.findUnique({
            where: { id: parseInt(requestId) }
        });

        if (!request)
            return res.status(404).json({ message: "Request not found" });

        // check seller ownership
        if (request.sellerId !== sellerId)
            return res.status(403).json({ message: "Not allowed" });

        // only refused requests can be deleted
        if (request.state !== "refused")
            return res.status(400).json({
                message: "Only refused requests can be deleted"
            });

        await prisma.purchaseRequests.delete({
            where: { id: parseInt(requestId) }
        });

        res.json({ message: "Refused request deleted successfully" });

    } catch (err) {
        res.status(500).json({ message: err.message });
    }
}



