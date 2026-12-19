
import axios from "axios";

const api = axios.create({
    baseURL: "http://localhost:8080",
    withCredentials: true
});

// Set JSON header only for normal JSON requests.
// FormData requests must use the browser-generated multipart boundary.
api.interceptors.request.use((config) => {

    if (!(config.data instanceof FormData)) {
        config.headers["Content-Type"] = "application/json";
    } else {
        delete config.headers["Content-Type"];
    }

    return config;
});

export default api;
