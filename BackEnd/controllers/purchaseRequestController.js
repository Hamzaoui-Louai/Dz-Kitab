import prisma from "../prisma/prismaClient.js";




// CREATE 



export async function addPurchaseRequest(req, res) {
    try {
        const { announcementId, senderEmail, senderPhoneNumber, requestMessage } = req.body;
        const senderId = req.user.id;

        if (!announcementId || !senderEmail || !senderPhoneNumber) {
            return res.status(400).json({ message: "Missing required fields" });
        }

        
        const announcement = await prisma.announcements.findUnique({
            where: { id: announcementId }
        });

        if (!announcement)
            return res.status(404).json({ message: "Announcement not found" });

        // Prevent user from requesting his own announcement
        if (announcement.userId === senderId) {
            return res.status(403).json({ message: "You cannot request your own book" });
        }

        // Create purchase request
        const newRequest = await prisma.purchaseRequests.create({
            data: {
                senderId,
                sellerId: announcement.userId,
                announcementId,
                senderEmail,
                senderPhoneNumber,
                requestMessage,
                state: "pending"
            }
        });

        res.status(201).json({ message: "Request sent", purchaseRequest: newRequest });

    } catch (err) {
        res.status(500).json({ message: "Server error", error: err.message });
    }
}




// READ : Seller sees requests for his announcement

export async function getAnnouncementPurchaseRequests(req, res) {
    try {
        const { announcementId } = req.params;
        const sellerId = req.user.id;

        
        const announcement = await prisma.announcements.findUnique({
            where: { id: parseInt(announcementId) }
        });

        if (!announcement)
            return res.status(404).json({ message: "Announcement not found" });

        if (announcement.userId !== sellerId)
            return res.status(403).json({ message: "Not allowed" });

        const requests = await prisma.purchaseRequests.findMany({
            where: { announcementId: parseInt(announcementId) }
        });

        res.json(requests);

    } catch (err) {
        res.status(500).json({ message: err.message });
    }
}




// READ : Buyer sees the requests he sent

export async function getUserPurchaseRequests(req, res) {
    try {
        const senderId = req.user.id;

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
        const sellerId = req.user.id;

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
        const sellerId = req.user.id;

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
        const senderId = req.user.id;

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
        const sellerId = req.user.id;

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
