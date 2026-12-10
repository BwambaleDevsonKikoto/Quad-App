import { BiCopyright } from "react-icons/bi";
function Footer() {
  return (
    <div className="bg-charcoal-800 px-4 mt-5 flex justify-start sm:justify-around items-center flex-col sm:flex-row">
      <img src="/quad-mark.svg" className="size-10 inline" alt="quad mark" />
      <p>
        <span className="size-5">
          <BiCopyright className="text-primary size-5 inline" />
        </span>{" "}
        <span className="text-primary">
           Quad <b>{new Date().getFullYear()} </b> All rights reserved. Built with ❤❤❤
          by <strong>Bwambale Devson Kikoto</strong>
        </span>
      </p>
    </div>
  );
}

export default Footer;
