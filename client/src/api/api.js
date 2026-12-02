import axios from "axios";
const api = axios.create({
  baseURL: meta.VITE.BASE_URL,
  headers: {
    Accept: "application/json",
    // Authorization: `Bearer `,
  },
});

function handleRes(response) {
  return response;
}
function handleReq(request) {
  return request;
}
function handleEror(error) {
  return Promise.reject(error);
}
api.interceptors.request.use(handleReq, handleEror);

api.interceptors.response.use(handleRes, handleEror);

export default api;
