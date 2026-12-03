import React from "react";
import { NavLinkBtn } from "../sharedUi/buttons";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
function Navbar() {
  const { user, isLoggedin } = useSelector((state) => state.account);
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border border-lavender bg-primary flex justify-between items-center w-full px-5 py-3 h-14">
      <div className="nav-brand h-12 w-20 sm:w-40">
        <Link to="/" className="w-full h-full">
          <img
            src="/quad-logo.svg"
            className="w-full h-full"
            alt="quad logo "
          />
        </Link>
      </div>
      {isLoggedin ? (
        <Link
          to="/dashboard/profile"
          className="size-12 hover:bg-charcoal-300 rounded-full border border-accent"
        >
          <img
            src={user.photo ? user.photo : "/photo.jpg"}
            className="w-full h-full rounded-full border-2 border-lavender"
            alt={user.userName}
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
