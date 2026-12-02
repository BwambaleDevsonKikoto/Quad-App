import React from "react";

function GridCenter({ children }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-4 my-2 ">
      <div className="border-2 border-lavender px-4 py-2 rounded-2xl sm:col-start-2 sm:col-span-2 ">
        {children}
      </div>
    </div>
  );
}

export default GridCenter;
