const { uploadFile } = require("@uploadcare/upload-client");
const catchAsync = require("../utils/catchAsync")

module.exports = catchAsync(async (req, res, next) => {
  const result = await uploadFile(req.file.buffer, {
    publicKey: process.env.UPLOADCARE_PUBLIC_KEY,
    fileName: req.file.filename,
    contentType: req.file.mimetype,
    store: "auto",
    // secureSignature / secureExpire here too if signed uploads are enabled
  });
  req.uploadedImgFileResults = result;
  next()
}
)
