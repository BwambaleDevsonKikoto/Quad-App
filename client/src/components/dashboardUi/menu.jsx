import React, { useState } from "react";
import { BiImage } from "react-icons/bi";
import QrcodeTab from "./qrcodeTab";
import ImagesTab from "./imagesTab";
import BarcodeTab from "./barcodeTab";
import { ActionBtnImgIcon } from "../sharedUi/buttons";
function Menu() {
  // qr-code || barcode || images
  const [currentTab, setCurrentTab] = useState("qr-code");
  const handleCurrentTab = (tab) => setCurrentTab(tab);
  return (
    <div className="ms-10 sm:w-full">
      <h3 className="text-2xl">
        <BiImage size={25} className="inline mx-1 align-middle text-accent" />
        <span>Tools</span>
      </h3>
      <div className="overflow-x-auto scrollbar-none w-full flex justify-start items-center">
        <ActionBtnImgIcon
          imgSrc="/tools/qr-code.svg"
          onClick={handleCurrentTab}
          text="Qrcode"
          styles={`${currentTab === "qr-code" ? "bg-charcoal-700" : ""}`}
          input="qr-code"
        />
        <ActionBtnImgIcon
          imgSrc="/tools/barcode.svg"
          onClick={handleCurrentTab}
          text="Barcode"
          styles={`${currentTab === "barcode" ? "bg-charcoal-700" : ""}`}
          input="barcode"
        />
        <ActionBtnImgIcon
          imgSrc="/tools/image.svg"
          onClick={handleCurrentTab}
          text="Images"
          styles={`${currentTab === "images" ? "bg-charcoal-700" : ""}`}
          input="images"
        />
      </div>
      {currentTab === "qr-code" && <QrcodeTab />}
      {currentTab === "barcode" && <BarcodeTab />}
      {currentTab === "images" && <ImagesTab />}
    </div>
  );
}

export default Menu;
