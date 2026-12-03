import api from "./api";

export const login = async () => await api.get("/users/login");
export const signup = async () => await api.post("/users/signup");
export const getMyAccount = async () => await api.get();
export const deleteMyAccount = async () => await api.delete();
export const updateMe = async () => await api.post();
export const changeProfilePhoto = async () => await api.post();
export const updateUser = async () => await api.post();
export const createUser = async () => await api.post();
export const forgotPassword = async () => await api.post();
export const resetPassword = async () => await api.get();
export const createQr = async () => await api.post();
export const scanQr = async () => await api.post();
export const createBarcode = async () => await api.get();
export const resize = async () => await api.post();
export const enhance = async () => await api.post();
export const convert = async () => await api.post();
