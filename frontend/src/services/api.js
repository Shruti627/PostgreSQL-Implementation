import axios from "axios";

// Create a default axios instance
const API = axios.create({
  baseURL: "http://localhost:5000/api/auth",
});

export default API;
