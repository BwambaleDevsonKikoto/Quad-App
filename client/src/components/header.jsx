import { NavLinkBtn } from "./sharedUi/buttons";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import Navbar from "./sharedUi/navbar";
function Header() {
  return (
    <header className="mt-12">
      <Navbar />
      <section className="intro-quad grid grid-cols-1 sm:grid-cols-5 ">
        <div className="p-6 flex justify-center items-center w-full  col-span-6">
          <motion.img
            initial={{ opacity: 0, scale: 0.85 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            src="/quad-logo-stacked.svg"
            className="size-40 sm:size-40 "
            alt="quad-logo"
          />
        </div>
        <div className=" col-span-6 sm:col-start-2 sm:col-span-3">
          <p className="text-2xl text-center my-3">
            Lorem ipsum dolor sit, amet consectetur adipisicing elit. Placeat
            consequuntur quaerat fuga autem tempore ab natus obcaecati culpa
            aperiam! Odit saepe, voluptas quas perferendis officiis perspiciatis
            nulla! Delectus, et itaque reprehenderit quam culpa, facere quo
          </p>
          <a
            href="#features"
            className=" border-0  ms-auto me-auto block w-[50%] text-center bg-accent px-6 py-2 text-lg text-primary rounded-3xl"
          >
            Explore
          </a>
        </div>
      </section>
    </header>
  );
}
export default Header;
