import React from "react";
import { ActionBtn } from "./buttons";
function FileViewer({ imgSrc, name }) {
  return (
    <div className="h-80 w-full sm:w-1/2 sm:m-5 rounded-2xl bg-lavender/10 px-5 py-3 ">
      <img
        src={imgSrc}
        className="h-[80%] w-full my-2 sm:mx-3 rounded-t-2xl border-2 border-accent/5"
        alt={name}
      />
      <ActionBtn text={"Download and Save"} onClick={""} input={""} />
    </div>
  );
}

export default FileViewer;
