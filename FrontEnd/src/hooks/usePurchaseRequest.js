import { useMutation } from "@tanstack/react-query";
import { addPurchaseRequest as addPurchaseRequestApi } from "../api/purchaseRequestsApi";


export const usePurchaseRequest = () => {
  return useMutation({
    mutationFn: addPurchaseRequestApi, 
    onSuccess: () => {
      alert("Request sent successfully!");
    },
    onError: (error) => {
      alert(error.response?.data?.message || "Something went wrong");
    },
  });
};
