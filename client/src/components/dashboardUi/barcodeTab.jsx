import React from "react";
import Generator from "../sharedUi/generator";
import FileViewer from "../sharedUi/FileViewer";
function BarcodeTab() {
  return (
    <div className="w-full flex flex-col justify-start items-start md:items-center md:justify-start md:flex-row ">
      <Generator />
      <FileViewer />
    </div>
  );
}

export default BarcodeTab;
