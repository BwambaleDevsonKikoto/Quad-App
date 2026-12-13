import { useEffect, useState } from "react";
import Generator from "../sharedUi/generator";
import FileViewer from "../sharedUi/FileViewer";
import { httpCreateBarcode} from "../../api/requests";
function BarcodeTab() {
  // create
  const [imgSrc, setImgSrc] = useState("");
  const [formatToGenerate, setFormatToGenerate] = useState("svg");

  const handleGenerationFormat = (format) => {
    setFormatToGenerate(format);
  };

  const handleGeneratedFile = (blob) => {
    const blobUrl = URL.createObjectURL(blob);
    setImgSrc(blobUrl);
    console.log("BLOB URL", blobUrl, "Blob", blob);
  };

  useEffect(() => {
    return () => {
      URL.revokeObjectURL(imgSrc);
    };
  }, [imgSrc]);

  return (
    <>
     <div className="w-full flex flex-col justify-start items-start md:items-center md:justify-start md:flex-row ">
        <Generator
          format={formatToGenerate}
          httpAction={httpCreateBarcode}
          createdType={"Barcode"}
          handleGeneratedFile={handleGeneratedFile}
        />
        <FileViewer
          imgSrc={imgSrc}
          dummyImgSrc="/tools/barcode.svg"
          generated={"Barcode"}
          format={formatToGenerate}
        />
       </div>
    </>
  );
}

export default BarcodeTab;
