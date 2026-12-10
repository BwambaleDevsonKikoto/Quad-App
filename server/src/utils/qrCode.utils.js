const QRCode = require("qrcode");
const jsQR = require("jsqr");
const sharp = require("sharp");

// Create svg qrCode
async function sendSvg(res, text, ) {
    const svg = QRCode.toString(String(text || "No input was provided please regenerate"), {
    type: "svg",
    margin: 5,
    width: 500,
    errorCorrectionLevel:"H"
  });
  return res.type("image/svg+xml").send(svg);
}
// Create Png qrCode
async function sendPng(res, text,) {
  const png = await QRCode.toBuffer(text||"No input was provided please regenerate", {
       type: "png",
       margin: 2,
       width: 500,
       errorCorrectionLevel: "H",
     });
     return res.type("image/png").send(png);
}
// Readng qrCodes
async function scanQrCode(file) {
  const { data, info } = await sharp(file.buffer, { density: 600 })
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  const qrCodeData =await jsQR(new Uint8ClampedArray(data), info.width, info.height);
  return qrCodeData;
}

module.exports = { sendPng, sendSvg, scanQrCode };
