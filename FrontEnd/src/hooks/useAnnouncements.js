import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  fetchAllAnnouncements,
  fetchAnnouncementDetails,
  fetchBookByISBN,
  addAnnouncement,
  editAnnouncement,
  deleteAnnouncement,
  fetchUserAnnouncements,
} from "../api/announcementsApi";

export const useAllAnnouncements = (search) => {
  return useQuery({
    queryKey: ["allAnnouncements",search],
    queryFn: ()=>fetchAllAnnouncements(search),
  });
};

export const useAnnouncementDetails = (announcementId) => {
  return useQuery({
    queryKey: ["announcementDetails", announcementId],
    queryFn: () => fetchAnnouncementDetails(announcementId),
    enabled: !!announcementId, // only fetch if id exists
  });
};

export const useGetBookByISBN = (isbn) => { 
    return useQuery({
      queryKey: ["getBookByISBN",isbn],
      queryFn: () => fetchBookByISBN(isbn),
      enabled: !!isbn,
    });
}

export const useAddAnnouncement = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: addAnnouncement,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["allAnnouncements"] });
      alert("Announcement added successfully!");
    },
    onError: (error) => {
      alert(error.response?.data?.message || "Something went wrong");
    },
  });
};

export const useEditAnnouncement = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: editAnnouncement,
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ["allAnnouncements"] });
      queryClient.invalidateQueries({
        queryKey: ["announcementDetails", variables.announcementId],
      });
      alert("Announcement updated successfully!");
    },
    onError: (error) => {
      alert(error.response?.data?.message || "Something went wrong");
    },
  });
};

export const useDeleteAnnouncement = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deleteAnnouncement,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["allAnnouncements"] });
      alert("Announcement deleted successfully!");
    },
    onError: (error) => {
      alert(error.response?.data?.message || "Something went wrong");
    },
  });
};

export const useUserAnnouncements = (userId) => {
  return useQuery({
    queryKey: ["userAnnouncements", userId], // cache separately for each user
    queryFn: () => fetchUserAnnouncements(userId),
    enabled: !!userId, // only fetch if userId exists
  });
};
