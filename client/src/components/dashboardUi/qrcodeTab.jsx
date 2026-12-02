import React, { useState } from "react";
import Generator from "../sharedUi/generator";
import FileViewer from "../sharedUi/FileViewer";
import FileUploader from "../sharedUi/fileUploader";
import { ActionBtnImgIconSm } from "../sharedUi/buttons";
function QrcodeTab() {
  // create || scan
  const [currentQrTab, setCurrentQrTab] = useState("create");
  const [qrcodeText, setQrcodeText] = useState(
    "Your scanned qr code info will appear here after scanning",
  );
  const handleCurrentQrTab = (tab) => {
    setCurrentQrTab(tab);
  };
  return (
    <>
      <div className="my-3">
        <ActionBtnImgIconSm
          imgSrc="/tools/qr-code.svg"
          onClick={handleCurrentQrTab}
          text="Create"
          styles={` ${currentQrTab === "create" ? "bg-charcoal-700" : ""}`}
          input="create"
        />
        <ActionBtnImgIconSm
          imgSrc="/tools/scan.svg"
          onClick={handleCurrentQrTab}
          text="Scan"
          styles={` ${currentQrTab === "scan" ? "bg-charcoal-700" : ""}`}
          input="scan"
        />
      </div>
      <div className="w-full flex flex-col justify-start items-start md:items-center md:justify-start md:flex-row ">
        {currentQrTab === "create" && (
          <>
            <Generator />
            <FileViewer />
          </>
        )}
        {currentQrTab === "scan" && (
          <>
            <FileUploader />
            <p className="qr-code-text">{qrcodeText}</p>
          </>
        )}
      </div>
    </>
  );
}

export default QrcodeTab;
