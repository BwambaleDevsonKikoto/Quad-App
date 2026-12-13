const bwipjs = require('bwip-js');
const sharp = require("sharp");

function bwipjsOpts(symbology,dataToDecode) {
  return {
    bcid: symbology,
    text: dataToDecode,
  scale: 3, // 3x scaling
   height: 12, //millimetres
  includetext: true,
    textxalign: 'center',
    padding: 15,
  }
}
// Create svg qrCode
async function sendBarcodeSvg(res, dataToDecode, barcodeFormat,symbology= 'code128') {
  res.setHeader("Content-Type", barcodeFormat)
  const svgBuffer = await bwipjs.toSVG(bwipjsOpts(symbology, dataToDecode))
      return res.status(201).end(svgBuffer)
}
// Create Png barCode
async function sendPngBarCode(res, dataToDecode, barcodeFormat, symbology = 'code128') {
  res.setHeader("Content-Type", barcodeFormat)
  const pngBufferBts = await bwipjs.toBuffer(bwipjsOpts(symbology, dataToDecode));
  return res.status(201).end(pngBufferBts)
};

module.exports = {
  sendPngBarCode,
  sendbarCodeSvg: sendBarcodeSvg,
}
