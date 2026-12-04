import { useState } from "react";
import FileViewer from "../sharedUi/FileViewer";
import FileUploader from "../sharedUi/fileUploader";
import { ActionBtnImgIconSm } from "../sharedUi/buttons";
function ImagesTab() {
  // resize || enhance || convert
  const [currentImgTab, setCurrentImgTab] = useState("resize");
  const handleCurrentImgTab = (tab) => {
    setCurrentImgTab(tab);
  };
  const formats = [
    "heic",
    "heif",
    "avif",
    "jpeg",
    " jpg",
    "jpe",
    "tile",
    "dz",
    "png",
    "raw",
    "tiff",
    "tif",
    "webp",
    "gif",
    "jp2",
    "jpx",
    " j2k",
    "j2c",
    " jxl",
  ];
  const resizeRanges = [
    "x50p",
    "x100",
    "x150p",
    "x200p",
    "x250",
    "x300p",
    "X360p",
    "x480p",
    "x500p",
    "x720p",
    "x1024p",
    "x2048p",
    "x4096p",
    "X5400p",
  ];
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
            <select
              className="bg-lavender/20 cursor-pointer rounded-2xl w-20   text-accent"
              name="format"
              id="imgPhoto"
            >
              {formats.map((format) => (
                <option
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
              className="bg-lavender/20 cursor-pointer rounded-2xl w-20   text-accent"
              name="range"
              id="imgRange"
            >
              {resizeRanges.map((range) => (
                <option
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
        <FileUploader inputValueText={`Upload and ${currentImgTab}`} />
        <FileViewer />
      </div>
    </>
  );
}

export default ImagesTab;
