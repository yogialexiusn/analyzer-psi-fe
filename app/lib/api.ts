import axios from "axios";

const api = axios.create({
    baseURL: "http://localhost:8080",
    headers: {
        "Content-Type": "application/json",
    },
});

// attach access token if available
api.interceptors.request.use((config) => {
    const token = localStorage.getItem("access_token");
    if (token) config.headers["Authorization"] = `Bearer ${token}`;
    return config;
});

// handle 401 -> try refresh token
api.interceptors.response.use(
    (response) => response,
    async (error) => {
        const originalRequest = error.config;
        if (
            error.response?.status === 401 &&
            !originalRequest._retry &&
            localStorage.getItem("refresh_token")
        ) {
            originalRequest._retry = true;
            const refreshToken = localStorage.getItem("refresh_token");
            const res = await axios.post("http://localhost:8009/api/auth/refresh", {
                refresh_token: refreshToken,
            });
            const newToken = res.data.access_token;
            localStorage.setItem("access_token", newToken);
            originalRequest.headers["Authorization"] = `Bearer ${newToken}`;
            return axios(originalRequest);
        }
        return Promise.reject(error);
    }
);

export default api;
