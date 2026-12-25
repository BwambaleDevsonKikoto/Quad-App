import React, { useEffect, useState } from "react";
import Generator from "../sharedUi/generator";
import FileViewer from "../sharedUi/FileViewer";
import FileUploader from "../sharedUi/fileUploader";
import { ActionBtnImgIconSm } from "../sharedUi/buttons";
import { httpCreateQr, httpScanQr } from "../../api/requests";
import { handleCopy } from "../../utils/clipboard";
function QrcodeTab() {
  // create || scan
  const [currentQrTab, setCurrentQrTab] = useState("create");
  const [qrcodeText, setQrcodeText] = useState(
    "Your scanned qr code info will appear here after scanning",
  );
  const [imgSrc, setImgSrc] = useState("");
  const [formatToGenerate, setFormatToGenerate] = useState("png");

  const handleGenerationFormat = (format) => {
    setFormatToGenerate(format);
  };

  const handleCurrentQrTab = (tab) => {
    setCurrentQrTab(tab);
  };
  const handleGeneratedFile = (blob) => {
    const blobUrl = URL.createObjectURL(blob);
    setImgSrc(blobUrl);
    console.log("BLOB URL", blobUrl, "Blob", blob);
  };
  const handleQrcodeScannedText = (data) => {
    console.log(data);
    setQrcodeText(data.qrcCodeText);
  };
  useEffect(() => {
    return () => {
      URL.revokeObjectURL(imgSrc);
    };
  }, [handleGeneratedFile, imgSrc]);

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
              handleGeneratedFile={handleGeneratedFile}
            />
            <FileViewer
              imgSrc={imgSrc}
              dummyImgSrc="/tools/qr-code.svg"
              generated={"Qrcode"}
              format={formatToGenerate}
            />
          </>
        )}
        {currentQrTab === "scan" && (
          <>
            <FileUploader
              inputValueText={"Upload and scan"}
              handleHttpReq={httpScanQr}
              handleHttpRes={handleQrcodeScannedText}
            />
            <div className="p-5  size-80 w-auto">
              <h2 className="text-2xl mb-2">Qrcode scanned information</h2>
              <div className="w-full rounded-xl bg-accent/25 p-3 border-2 border-lavender">
                <p className="qr-code-text text-xl w-full">{qrcodeText}</p>
              </div>
              <button
                onClick={() => handleCopy(qrcodeText)}
                className="ms-auto bg-accent  text-primary py-1 px-2  text-xl rounded-3xl my-2 cursor-pointer hover:bg-green-500 duration-100 active:scale-95"
              >
                Copy
              </button>
            </div>
          </>
        )}
      </div>
    </>
  );
}

export default QrcodeTab;
