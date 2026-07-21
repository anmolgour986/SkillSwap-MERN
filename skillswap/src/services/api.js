import axios from "axios";

const API = axios.create({
  baseURL: "https://skillswap-mern.onrender.com/api",
});

export default API;