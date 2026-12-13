import { useState,useEffect } from "react";
import FileViewer from "../sharedUi/FileViewer";
import FileUploader from "../sharedUi/fileUploader";
import { ActionBtnImgIconSm } from "../sharedUi/buttons";
import {httpConvert,httpEnhance,httpResize} from "../../api/requests"
function ImagesTab() {
  const formats = [
    "heic",
    "heif",
    "avif",
    "jpeg",
    " jpg",
    "jpe",
    "png",
    "webp",
    "gif",
  ];
  const resizeRanges = [
    "x50p",
    "x100p",
    "x150p",
    "x200p",
    "x250",
    "x300p",
    "X360p",
    "x480p",
    "x500p",
    "x720p",
    "x1024p"
  ];
  // resize || enhance || convert
  const [currentImgTab, setCurrentImgTab] = useState("resize");
  const [imgSrc, setImgSrc] = useState("");
  const [formatToConvert, setFormatToConvert] = useState(formats[0]);
  const [dimensions, setDimensions] = useState({ width: 50, height: 50 });
  const [fileFormatToSave,setFileFormatToSave]=useState("")
  const handleResize = (e) => {
    const range = e.target.value.split("p")[0].trim();
    setDimensions({width:range,height:range})
  };
  const handleFormatToConvert = (e) => {
    const format = (e.target.value.trim())
    setFormatToConvert(format)
  }
  const handleCurrentImgTab = (tab) => {
    setCurrentImgTab(tab);
  };
  const handleImageRes = (blob) => {
    setFileFormatToSave(blob.type.split("/")[1])
        const blobUrl = URL.createObjectURL(blob);
    setImgSrc(blobUrl);
  }
  const handleHttpAction = () => {
    if (currentImgTab === "resize") {
      return async (...inputs)=>await httpResize(...inputs,dimensions.width,dimensions.height)
    } else if (currentImgTab === "enhance") {
      return httpEnhance
    } else if (currentImgTab === "convert") {
      return async (...inputs)=>await httpConvert(...inputs,formatToConvert)
    }
    }

  useEffect(() => {
    return () => {
      URL.revokeObjectURL(imgSrc);
    };
  }, [imgSrc]);

  return (
    <>
      <div className="my-3">
        <ActionBtnImgIconSm
          imgSrc="/tools/resize.svg"
          onClick={handleCurrentImgTab}
          text="Resize"
          styles={` ${currentImgTab === "resize" ? "bg-charcoal-700 text-primary" : ""}`}
          input="resize"
        />
        <ActionBtnImgIconSm
          imgSrc="/tools/convert.svg"
          onClick={handleCurrentImgTab}
          text="Convert"
          styles={` ${currentImgTab === "convert" ? "bg-charcoal-700 text-primary" : ""}`}
          input="convert"
        />
        <ActionBtnImgIconSm
          imgSrc="/tools/filters.svg"
          onClick={handleCurrentImgTab}
          text="Enhance"
          styles={` ${currentImgTab === "enhance" ? "bg-charcoal-700 text-primary" : ""}`}
          input="enhance"
        />
      </div>
      <div className="img-opts">
        {currentImgTab === "convert" && (
          <>
            <label className="text-2xl mx-2" htmlFor="imgRange">
              Format
            </label>
            <select value={formatToConvert} onChange={handleFormatToConvert}
              className="bg-lavender/20 cursor-pointer rounded-2xl w-20   text-accent"
              name="format"
              id="imgPhoto"
            >
              {formats.map((format) => (
                <option
                  key={`image-format-${format}-${Math.random()*10}`}
                  className="cursor-pointer hover:bg-accent/50 hover:text-primary"
                  value={format.toLocaleLowerCase()}
                >
                  {format}
                </option>
              ))}
            </select>
          </>
        )}
        {currentImgTab === "resize" && (
          <>
            <label className="text-2xl mx-2" htmlFor="imgRange">
              Size
            </label>
            <select
              value={dimensions.width || dimensions.height}
              onChange={handleResize}
              className="bg-lavender/20 cursor-pointer rounded-2xl w-20   text-accent"
              name="range"
              id="imgRange"
            >
              {resizeRanges.map((range) => (
                <option
                  key={`range-${range}-${Math.random()+10}`}
                  className="cursor-pointer hover:bg-accent/50 hover:text-primary"
                  value={range.split("x")[1]}
                >
                  {range}
                </option>
              ))}
            </select>
          </>
        )}
      </div>
      <div className="w-full flex flex-col justify-start items-start md:items-center md:justify-start md:flex-row ">
        <FileUploader
          handleHttpRes={handleImageRes}
          handleHttpReq={handleHttpAction()}
          inputValueText={`Upload and ${currentImgTab}`}
        />
        <FileViewer
        imgSrc={imgSrc}
        dummyImgSrc="/tools/image.svg"
        generated={"Image"}
        format={fileFormatToSave}
        />
      </div>
    </>
  );
}

export default ImagesTab;
