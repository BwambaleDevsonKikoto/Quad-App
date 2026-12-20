import api from "./api";
// USER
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
export const httpDeleteMyAccount = async () =>
  await api.delete("/users/deleteMe");
export const updateMe = async ({ email, name }) =>
  await api.post("/users/updateMe", { email, name });
export const httpGetMyAccount = async () => await api.get("/users/my-account");

export const changeProfilePhoto = async ({ formData }) =>
  await api.post("/users/change-profile-photo", { formData });

export const forgotPassword = async ({ email }) =>
  await api.post("/users/forgotPassword", { email });

export const resetPassword = async ({
  resetToken,
  password,
  passwordConfirm,
}) =>
  await api.post(`/users/resetPassword/${resetToken}`, {
    password,
    passwordConfirm,
  });

// ADMIN
export const httpGetAllUsers = async () => await api.get("/users");
export const httpDeleteUserById = async ({ userId }) =>
  await api.delete(`/users/${userId}`);
export const httpUpdateUserRoleById = async ({ userId, role = "admin" }) =>
  await api.patch(`/users/${userId}`, { role });
export const httpCreateUser = async ({
  email,
  password,
  passwordConfirm,
  userName,
  role,
}) =>
  await api.post("/users", {
    email,
    password,
    passwordConfirm,
    userName,
    role,
  });
// TOOLS
export const httpCreateQr = async ({ text, format = "png" }) => {
  return await api.post(
    `/qrcodes/create?format=${format}`,
    { text },
    { responseType: "blob" },
  );
};
export const httpCreateBarcode = async ({ text, format = "png" }) =>
  await api.post(
    `/barcodes/create?format=${format}`,
    { text },
    { responseType: "blob" },
  );
export const httpScanQr = async (formData, uploadTrack) =>
  await api.post("/qrcodes/read", formData, {
    onUploadProgress: (e) => {
      if (e.total) uploadTrack?.(Math.round((e.loaded * 100) / e.total));
    },
  });

export const httpResize = async (
  formData,
  uploadTrack,
  width = 50,
  height = 50,
) =>
  await api.post(
    `/images/resize?width=${width}&height=${height}`,
    formData,
    { responseType: "blob", timeout: 60_000 },
    {
      onUploadProgress: (e) => {
        if (e.total) uploadTrack?.(Math.round((e.loaded * 100) / e.total));
      },
    },
  );
export const httpEnhance = async (formData, uploadTrack) =>
  await api.post(
    "/images/enhance",
    formData,
    {
      responseType: "blob",
      timeout: 60_000,
    },
    {
      onUploadProgress: (e) => {
        if (e.total) uploadTrack?.(Math.round((e.loaded * 100) / e.total));
      },
    },
  );
export const httpConvert = async (formData, uploadTrack, format = "png") =>
  await api.post(
    `/images/convert?toFormat=${format}`,
    formData,
    { responseType: "blob", timeout: 60_000 },
    {
      onUploadProgress: (e) => {
        if (e.total) uploadTrack?.(Math.round((e.loaded * 100) / e.total));
      },
    },
  );
