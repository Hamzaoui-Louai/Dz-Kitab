import axios from "axios";

// Create purchase request
export const addPurchaseRequest = async ({ announcementId, senderEmail, senderPhoneNumber, requestMessage }) => {
  const response = await axios.post("/api/purchase-requests", {
    announcementId,
    senderEmail,
    senderPhoneNumber,
    requestMessage,
  });
  return response.data;
};
