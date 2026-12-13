const express = require("express");

const qrcodesRoute = require("./qrCodeReader.route")
const barCodeRouter=require("./barcode.route")
const imagesRouter = require("./images.route")
const usersRouter=require("./users.route")
const v2Router = express.Router();
const { protectRoute } = require("../../services/auth")

// ROUTES
v2Router.use("/qrcodes",protectRoute, qrcodesRoute);
v2Router.use("/barcodes",protectRoute, barCodeRouter);
v2Router.use("/images", protectRoute,imagesRouter);

v2Router.use("/users", usersRouter);
module.exports = v2Router;
