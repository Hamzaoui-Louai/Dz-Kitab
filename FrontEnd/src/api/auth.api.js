import axios from "axios";

export const signUp = (data) =>
  axios.post("/signup", {
    fullName: data.fullName,
    email: data.email,
    password: data.password,
  });

export const login = (data) =>
  axios.post("/login", {
    email: data.email,
    password: data.password,
  });

export const logout = () => axios.post("/logout");

export const getCurrentUser = () => axios.get("/me");
