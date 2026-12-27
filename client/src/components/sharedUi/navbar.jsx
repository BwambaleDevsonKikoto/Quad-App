import React from "react";
import { NavLinkBtn } from "../sharedUi/buttons";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { BiSun, BiMoon } from "react-icons/bi";
import { changeTheme } from "../../redux/reducers/theme";
function Theme({ theme }) {
  const dispatch = useDispatch();
  const ICON_SIZE = 35;
  return (
    <>
      {theme === "dark" ? (
        <BiSun
          role="button"
          className="text-primary bg-accent mx-5 p-1 rounded-full cursor-pointer "
          size={ICON_SIZE}
          onClick={() => dispatch(changeTheme("light"))}
        />
      ) : (
        <BiMoon
          role="button"
          className="text-primary bg-accent mx-5 p-1 rounded-full cursor-pointer "
          size={ICON_SIZE}
          onClick={() => dispatch(changeTheme("dark"))}
        />
      )}
    </>
  );
}

function Navbar() {
  const { account, theme } = useSelector((state) => state);
  const { user, isLoggedin } = account;
  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 border-b border-b-lavender  ${theme.currentTheme === "dark" ? "bg-charcoal-600" : "bg-primary"} flex justify-between items-center w-full px-5 py-3 h-14`}
    >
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
        <div className="w-full flex justify-end items-center">
          <Link
            to="/dashboard"
            className=" me-5 flex justify-start items-center px-2 py-1 bg-accent rounded-4xl "
          >
            {" "}
            <img src="/nav/dashboard-white.svg" className="size-8 inline" />
            <span className="font-bold text-primary"> Dashboard</span>
          </Link>
          <Theme theme={theme.currentTheme} />
          <Link
            to="/dashboard/profile"
            className="size-10 hover:bg-charcoal-100 rounded-full"
          >
            <img
              src={user.photo ? user.photo : "/nav/user-check.svg"}
              className="w-full h-full"
              alt={user.userName}
            />
          </Link>
        </div>
      ) : (
        <div className="flex justify-end items-center">
          <NavLinkBtn to="/login" text={"Login"} />
          <NavLinkBtn to="/signup" text={"Signup"} />
          <Theme theme={theme.currentTheme} />
        </div>
      )}
    </nav>
  );
}

export default Navbar;
