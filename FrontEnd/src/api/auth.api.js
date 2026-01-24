import axios from "axios";

export const signUp = (data) =>
  axios.post("/api/auth/signup", {
    fullName: data.fullName,
    email: data.email,
    password: data.password,
  });

export const login = (data) =>
  axios.post("/api/auth/login", {
    email: data.email,
    password: data.password,
  });

export const logout = () => axios.post("/logout");

export const getCurrentUser = () => axios.get("/me");

export const verifyEmailOtp = (email, otp) =>
  axios.post("/api/auth/confirmEmail", { email, otp });
