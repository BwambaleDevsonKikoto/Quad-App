import React, { useState } from "react";
import Generator from "../sharedUi/generator";
import FileViewer from "../sharedUi/FileViewer";
import FileUploader from "../sharedUi/fileUploader";
import { ActionBtnImgIconSm } from "../sharedUi/buttons";
import { httpCreateQr, httpScanQr } from "../../api/requests";
function QrcodeTab() {
  // create || scan
  const [currentQrTab, setCurrentQrTab] = useState("create");
  const [qrcodeText, setQrcodeText] = useState(
    "Your scanned qr code info will appear here after scanning",
  );
  const [formatToGenerate, setFormatToGenerate] = useState("png");
  const [file, setFile] = useState("");
  const handleCurrentQrTab = (tab) => {
    setCurrentQrTab(tab);
  };
  const handleGeneratedFile = (data) => {
    setFile(data);
  };
  const handleGenerationFormat = (format) => {
    setFormatToGenerate();
  };
  return (
    <>
      <div className="my-3">
        <ActionBtnImgIconSm
          imgSrc="/tools/qr-code.svg"
          onClick={handleCurrentQrTab}
          text="Create"
          styles={` ${currentQrTab === "create" ? "bg-charcoal-700 text-primary" : ""}`}
          input="create"
        />
        <ActionBtnImgIconSm
          imgSrc="/tools/scan.svg"
          onClick={handleCurrentQrTab}
          text="Scan"
          styles={` ${currentQrTab === "scan" ? "bg-charcoal-700 text-primary" : ""}`}
          input="scan"
        />
      </div>
      <div className="w-full flex flex-col justify-start items-start md:items-center md:justify-start md:flex-row ">
        {currentQrTab === "create" && (
          <>
            <Generator
              format={formatToGenerate}
              httpAction={httpCreateQr}
              createdType={"Qrcode"}
              handleGeneratedText={handleGeneratedFile}
            />
            <FileViewer
              imgSrc={file}
              dummyImgSrc="/tools/qr-code.svg"
              generated={"Qrcode"}
            />
          </>
        )}
        {currentQrTab === "scan" && (
          <>
            <FileUploader />
            <div className="p-5 h-full place-content-center place-items-center">
              <p className="qr-code-text  rounded-2xl bg-accent/25 p-3 border-2 border-lavender">
                {qrcodeText}
              </p>
            </div>
          </>
        )}
      </div>
    </>
  );
}

export default QrcodeTab;
