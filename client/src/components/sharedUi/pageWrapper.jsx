import React from "react";
import Footer from "../footer";
import { ActionBtn } from "./buttons";
import { useNavigate } from "react-router-dom";
function PageWrapper({ children, title, description, isBack = true }) {
  const navigate = useNavigate();
  return (
    <>
      <div className="sm:px-16 sm:py-20 py-16 w-full relative">
        <div className="w-full p-5">
          <img
            src="/quad-mark.svg"
            className="size-20 ms-auto me-auto"
            alt="Quad mask logo"
          />
        </div>
        <h1 className="text-4xl px-3 text-center text-accent my-3">{title}</h1>
        <p className="text-xl mb-2 text-center">{description}</p>
        <div className="p-3 rounded-2xl bg-lavender/20">{children}</div>

        {isBack && (
          <ActionBtn
            onClick={navigate}
            input={-1}
            text={"Go back"}
            styles="absolute top-10 left-10 hover:scale-100"
          />
        )}
        {isBack && (
          <ActionBtn
            onClick={navigate}
            input={"/"}
            text={"Home"}
            styles="absolute top-10 right-10 hover:scale-100"
          />
        )}
      </div>
      <Footer />
    </>
  );
}

export default PageWrapper;
