import React from "react";
import { ActionBtn } from "./buttons";
function FileViewer({ imgSrc, dummyImgSrc, name, generated }) {
  return (
    <div className="h-80 w-full sm:w-1/2 sm:m-5 rounded-2xl bg-lavender/10 px-5 py-3 ">
      <h4>
        Your genereted {generated} {!imgSrc && "will appear here"}
      </h4>

      <img
        src={imgSrc ? imgSrc : dummyImgSrc}
        className=" bg-charcoal-700 h-[80%] w-full my-2 sm:mx-3 rounded-2xl border-3 border-accent"
        alt={name}
      />
      {imgSrc && (
        <ActionBtn text={"Download and Save"} onClick={""} input={""} />
      )}
    </div>
  );
}

export default FileViewer;
