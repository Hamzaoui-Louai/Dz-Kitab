import axios from "axios";

export const fetchAllAnnouncements = async (index,search,filters) => {
  const res = await axios.get("/api/announcement/getAllAnnouncements",
    {
      params:
      {
        index:index,
        search:search,
        count:20/*,
        publishDateMin: filters?.publishDateMin,
        publishDateMax: filters?.publishDateMax,
        priceMin: filters?.priceMin,
        priceMax: filters?.priceMax,
        language: filters?.language,
        state: filters?.state*/
      }
    }
  );
  return res.data.announcements;
};

export const fetchAnnouncementDetails = async (announcementId) => {
  const res = await axios.get(
    "/api/announcement/getAnnouncementDetails",{
      params:{
        announcementId:announcementId
      }
    }
  );
  return res.data;
};

export const fetchBookByISBN = async (isbn) => {
  const res = await axios.get(
    "/api/announcement/getBookByISBN",{
      params:{
        isbn:isbn
      }
    }
  );
  return res.data;
}

export const addAnnouncement = async (announcementData) => {
  const formData = new FormData();
  const token = localStorage.getItem("token");

  for (const key in announcementData) {
    if (key === "pictures") {
      announcementData.pictures.forEach((file) =>
        formData.append("announcementPictures", file),
      );
    } else {
      formData.append(key, announcementData[key]);
    }
  }
  for (const [key, value] of formData.entries()) {
    console.log(key, value);
  }

  const res = await axios.post("/api/announcement/addAnnouncement", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
      Authorization: `Bearer ${token}`, // <-- send token here
    },
  });

  return res.data;
};

export const editAnnouncement = async (announcementData) => {
  const formData = new FormData();

  for (const key in announcementData) {
    if (key === "pictures") {
      announcementData.pictures.forEach((file) =>
        formData.append("files", file),
      );
    } else {
      formData.append(key, announcementData[key]);
    }
  }

  const res = await axios.put("/api/announcements/edit", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });

  return res.data;
};

export const deleteAnnouncement = async (announcementId) => {
  const res = await axios.delete(
    `/api/announcements/delete?announcementId=${announcementId}`,
  );
  return res.data;
};
