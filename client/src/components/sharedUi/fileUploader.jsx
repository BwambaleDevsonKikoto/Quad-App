import { InputSubmit } from "./inputs";
import { useState, useEffect } from "react";
import { toast } from "react-toastify";
export default function FileUploader({
  inputValueText,
  handleHttpRes,
  handleHttpReq,
  formImgName,
}) {
  const fileImageName = formImgName ? formImgName : "image";
  const [uploadPct, setUploadPct] = useState(0);
  const [fileToUpload, setFileToUpload] = useState("");
  const [fileInfo, setFileInfo] = useState({});
  const [errorMessages, setErrorMessages] = useState([]);
  const uploadTrack = (percentage) => {
    setUploadPct(percentage);
  };
  const handleUpload = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    try {
      const file = e.target[0].files[0];
      formData.append(fileImageName, file);
      handleFileToUpload(file);
      const res = await handleHttpReq(formData, uploadTrack);
      handleHttpRes(res.data);
      setErrorMessages([""]);
    } catch (err) {
      toast.error("Upload failed");
      setErrorMessages([err.response?.data?.message || err.message]);
    }
  };
  const handleFileToUpload = (file) => {
    const blobUrl = URL.createObjectURL(file);
    setFileToUpload(blobUrl);
  };
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    handleFileToUpload(file);
    setFileInfo(file);
  };
  useEffect(() => {
    return () => {
      URL.revokeObjectURL(fileToUpload);
    };
  }, [fileToUpload]);
  return (
    <form onSubmit={handleUpload}>
      <div
        className={`size-80  my-4 rounded-3xl input-cont  relative border-3 overflow-hidden   ${fileToUpload ? "border-green-500" : "border-lavender border-dotted"}`}
      >
        <input
          onChange={handleFileChange}
          title="No file chosen, Click or drag and drop to upload"
          type="file"
          className="z-20 absolute top-0 left-0 right-0 bottom-0 h-full w-full opacity-0 cursor-pointer"
        />
        {fileToUpload ? (
          <div className="z-10 absolute top-0 left-0 right-0 bottom-0 h-full w-full cursor-pointer">
            <img
              src={fileToUpload}
              className="w-full h-full"
              alt="upload image"
            />
            <div className="bg-primary  py-4 px-2 text-md absolute left-0 right-0 bottom-0 h-auto w-full">
              <h4 className="text-xl my-2 ">File info:</h4>
              <p>
                Name:{" "}
                <span className="text-accent bg-lavender/20 font-mono p-1 rounded-md text-ellipsis  ">
                  {fileInfo?.name}{" "}
                </span>{" "}
              </p>
              <p>
                Type:{" "}
                <span className="text-accent bg-lavender/20 font-mono p-1 rounded-md">
                  {fileInfo?.type.split("/")[1]}{" "}
                </span>{" "}
              </p>
              <p>
                Size:{" "}
                <span className="text-accent bg-lavender/ font-mono p-1 rounded-md">
                  {Math.round(fileInfo?.size / 1024 / 1024) < 1
                    ? "<1"
                    : Math.round(fileInfo?.size / 1024 / 1024)}{" "}
                  mbs{" "}
                </span>{" "}
              </p>
            </div>
            <div className="absolute shadow-2xl shadow-charcoal-600  top-1 right-1 p-1 rounded-xl bg-accent">
              <p className="text-primary">
                {" "}
                {uploadPct <= 0 ? "Reday to upload" : "Uploaded"}
              </p>
            </div>
            <p className="bg-green-500 shadow-2xl shadow-charcoal-700  text-primary rounded-full py-1 px-2 text-2xl absolute top-[50%] left-[50%] transform-[translate(-50%,-50%)] ">
              {uploadPct}%{" "}
            </p>
          </div>
        ) : (
          <img
            src="/tools/upload.svg"
            className="z-0 absolute top-[50%] left-[50%] transform-[translate(-50%,-50%)] size-10"
            alt="upload icon"
          />
        )}
      </div>
      <InputSubmit errorMessage={errorMessages} value={inputValueText} />
    </form>
  );
}
