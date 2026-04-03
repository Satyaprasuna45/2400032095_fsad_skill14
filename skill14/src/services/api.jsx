import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:2026", // Replace 2026 with your backend port if different
});

// Register new user
export const registerUser = (data) => API.post("/register", data);

// Login
export const loginUser = (data) => API.post("/login", data);

// Get profile by username
export const getUserProfile = (username) => API.get(`/user/${username}`);

export default API;