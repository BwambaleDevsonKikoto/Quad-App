import React from "react";
import { useNavigate } from "react-router-dom";
import { ActionBtn } from "../sharedUi/buttons";
import Footer from "../footer";
function NotFound() {
  const navigate = useNavigate();
  return (
    <>
      <div className="w-full min-h-screen flex justify-center items-center flex-col">
        <img
          className="h-1/2 w-1/3"
          src="/states/not-found-404.svg"
          alt="Not found image"
        />
        <p className="text-lg">
          This page might have been moved or does not exist anymore.
        </p>
        <ActionBtn
          text={"Go Back"}
          onClick={navigate}
          input={-1}
          styles={"my-3"}
        />
      </div>
      <Footer />
    </>
  );
}

export default NotFound;
