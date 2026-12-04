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

// TOOLS
export const httpCreateQr = async ({ text, format = "png" }) =>
  await api.post(`/qrcodes/create?format=${format}`, { text });
export const httpScanQr = async () => await api.post("/qrcodes/read");
export const createBarcode = async () => await api.get("/barcodes/create");
export const resize = async () => await api.post("/images/resize");
export const enhance = async () => await api.post("/images/enhance");
export const convert = async () => await api.post("/images/convert");
