const multer = require("multer");
const { memoryStorage } = multer;
const mbSize = Number(process.env.MAX_FILE_SIZE_MB) || 10;
const qrCodeUpload = multer({
  storage: memoryStorage(),
  limits: {
    fileSize: mbSize * 1024 * 1024,
    files: 1,
  },
  fileFilter: (req, file, cb) => {
    const ok = ["image/jpeg", "image/png", "image/webp"];
    cb(
      ok.includes(file.mimetype) ? null : new Error("Invalid file type"),
      ok.includes(file.mimetype),
    );
  },
});

const profilePhotoUpload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024, files: 1 },
  fileFilter: (req, file, cb) => {
    const ok = ["image/jpeg", "image/png", "image/webp"];
    cb(
      ok.includes(file.mimetype) ? null : new Error("Invalid file type"),
      ok.includes(file.mimetype),
    );
  },
});

module.exports = {
  isSingleImage: qrCodeUpload.single("image"),
  profilePhoto: profilePhotoUpload.single("photo"),
};
