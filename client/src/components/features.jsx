import React from "react";
import FeaturesSlides from "./sharedUi/featuresSlides";
import { LinkBtn } from "./sharedUi/buttons";
function Features() {
  return (
    <section className="mt-12">
      <section id="features" className="py-16 px-8">
        <h1 className="text-4xl text-center">
          Get your hands on the best quad has to offer wholly.
        </h1>
        <p className="text-xl py-1 px-4 text-center ">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Beatae, sint
          atque temporibus delectus maiores porro perspiciatis at dolores
          tempora et.
        </p>
        <FeaturesSlides />
        <div className=" flex justify-center items-center sm:col-span-4 sm:col-start-2">
          <LinkBtn to="signup" text="Get started now!" />
        </div>
      </section>
    </section>
  );
}

export default Features;
