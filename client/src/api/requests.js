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
export const httpCreateQr = async ({ text, format = "png" }) => {
  return await api.post(
    `/qrcodes/create?format=${format}`,
    { text },
    { responseType: "blob" },
  );
};
export const httpCreateBarcode = async ({text,format="png"}) => await api.post(`/barcodes/create?format=${format}`,{text},
  { responseType: "blob" },
);
export const httpScanQr = async (formData, uploadTrack) => await api.post("/qrcodes/read", formData, {
  onUploadProgress: (e) => {
    if(e.total)uploadTrack?.(Math.round((e.loaded*100)/e.total))
}});

export const httpResize = async (formData,uploadTrack,width=50,height=50) => await api.post(`/images/resize?width=${width}&height=${height}`, formData,{responseType:"blob",
  timeout:60_000}, {
  onUploadProgress: (e) => {
    if(e.total)uploadTrack?.(Math.round((e.loaded*100)/e.total))
}});
export const httpEnhance = async (formData, uploadTrack) => await api.post("/images/enhance", formData, {
  responseType: "blob",
  timeout: 60_000
}, {
  onUploadProgress: (e) => {
    if(e.total)uploadTrack?.(Math.round((e.loaded*100)/e.total))
}});
export const httpConvert = async (formData,uploadTrack,format="png") => await api.post(`/images/convert?toFormat=${format}`, formData,{responseType:"blob",
  timeout:60_000}, {
  onUploadProgress: (e) => {
    if(e.total)uploadTrack?.(Math.round((e.loaded*100)/e.total))
}});
