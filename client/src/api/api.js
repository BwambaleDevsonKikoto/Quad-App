import axios from "axios";
const apiUrl =
  import.meta.env.VITE_ENV === "development"
    ? import.meta.env.VITE_API_DEV_URL
    : import.meta.env.VITE_API_PROD_URL;

const api = axios.create({
  baseURL: apiUrl,
  timeout: 10000,
  withCredentials: true,
  });

function handleRes(res) {
  console.log(res)
  return res;
}
function handleReq(req) {
  console.log(req)
  return req;
}

function handleError(error) {
  return Promise.reject(error);
}
api.interceptors.response.use(handleRes, handleError);
api.interceptors.request.use(handleReq, handleError);

export default api;
