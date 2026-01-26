import axios from "axios";

export const fetchUserPfp = async () => {
    const res = await axios.get("/api/user/pfp",{headers:{
        Authorization: `Bearer ${localStorage.getItem('token')}`
    }});
    return res.data;
};

export const fetchUserInfo = async () => {
    const res = await axios.get("/api/user/all",{headers:{
        Authorization: `Bearer ${localStorage.getItem('token')}`
    }});
    return res.data;
};