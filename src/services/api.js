import axios from "axios";

const API = axios.create({
  baseURL: "https://aryanm5046-youtube-playlist-comparator.onrender.com/api"
});

export default API;