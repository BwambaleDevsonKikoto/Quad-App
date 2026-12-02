import React from "react";
import { NavLinkBtn } from "../sharedUi/buttons";
import { Link } from "react-router-dom";
function Navbar({
  isLogedIn,
  user = { photo: "", name: "Quad name place holder" },
}) {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border border-lavender bg-primary flex justify-between items-center w-full px-5 py-3 h-12">
      <div className="nav-brand h-12 w-20 sm:w-40">
        <Link to="/" className="w-full h-full">
          <img
            src="/quad-logo.svg"
            className="w-full h-full"
            alt="quad logo "
          />
        </Link>
      </div>
      {isLogedIn ? (
        <Link
          to="/dashboard/profile"
          className="size-10 rounded-full border-3 border-accent"
        >
          <img
            src={user.photo ? user.photo : "/photo.jpg"}
            className="w-full h-full rounded-full "
            alt={user.name}
          />
        </Link>
      ) : (
        <div className="flex justify-end items-center">
          <NavLinkBtn to="/login" text={"Login"} />
          <NavLinkBtn to="/signup" text={"Signup"} />
        </div>
      )}
    </nav>
  );
}

export default Navbar;
