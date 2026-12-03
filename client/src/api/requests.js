import api from "./api";

export const httpLogin = async ({ email, password }) => {
  const { data } = await api.post("/users/login", { email, password });
  return data;
};

export const httpSignup = async ({
  userName,
  email,
  password,
  passwordConfirm,
}) => {
  const { data } = await api.post("/users/signup", {
    userName,
    email,
    password,
    passwordConfirm,
  });
  return data;
};
// updatePassword
export const httpUpdatePassword = async ({
  currentPassword,
  newPassword,
  newPasswordConfirm,
}) =>
  await api.patch("/users/updatePassword", {
    currentPassword,
    newPassword,
    newPasswordConfirm,
  });
export const updateMe = async () => await api.post();
export const getMyAccount = async () => await api.get();
export const deleteMyAccount = async () => await api.delete();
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
