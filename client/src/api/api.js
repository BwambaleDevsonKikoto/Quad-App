import axios from "axios";

const apiUrl =
  import.meta.env.VITE_ENV === "development"
    ? import.meta.env.VITE_API_DEV_URL
    : import.meta.env.VITE_API_PROD_URL;

const api = axios.create({
  baseURL: apiUrl,
  timeout: 10000,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});

function handleRes(response) {
  console.log(response);
  return response;
}
function handleReq(request) {
  console.log(request);
  return request;
}
function handleError(error) {
  return Promise.reject(error);
}
api.interceptors.request.use(handleReq, handleError);

api.interceptors.response.use(handleRes, handleError);

export default api;
