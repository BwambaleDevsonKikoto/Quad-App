import React from "react";
import FeaturesSlides from "./sharedUi/featuresSlides";
import { LinkBtn } from "./sharedUi/buttons";
import { useSelector } from "react-redux";
function Features() {
  const { isLoggedin } = useSelector((state) => state.account);
  return (
    <section className="mt-12">
      <section id="features" className="py-16 px-8">
        <h1 className="text-4xl text-center">
          Get your hands on the best quad has to offer wholly.
        </h1>
        <p className="text-xl py-1 px-4 text-center ">
          Explore all tools needed for your business labes, designs and posters
          by using qrcodes, barcodes to store extra information such as links
          and product information.
        </p>
        <FeaturesSlides />
        {!isLoggedin && (
          <div className=" flex justify-center items-center sm:col-span-4 sm:col-start-2">
            <LinkBtn to="signup" text="Get started now!" />
          </div>
        )}
      </section>
    </section>
  );
}

export default Features;
