import React from "react";
import { BiCog } from "react-icons/bi";
function Settings() {
  return (
    <div className="p-1">
      <h3 className="text-2xl">
        <BiCog size={27} className="inline mx-1 align-middle text-accent" />
        <span>Settings</span>
      </h3>
      <div className=" ms-10 settings-theme">
        <h4 className="text-2xl mb-3">
          <span>
            Appearence: <span className="text-accent">Theme</span>{" "}
          </span>
          <input
            type="checkbox"
            className="inline outline-2 outline-lavender ms-5 cursor-pointer size-5"
          />
        </h4>
        <p className="text-xl">
          Toggle between light and dark theme, default is system.
        </p>
      </div>
      <div className=" ms-10 settings-wake-lock">
        <h4 className="text-2xl mb-3">
          <span>
            Wake lock: <span className="text-accent">Keep awake</span>
          </span>
          <input
            type="checkbox"
            className="inline outline-2 outline-lavender ms-5 cursor-pointer size-5"
          />
        </h4>
        <p className="text-xl">
          Keep device on when you are on this website, device will not sleep if
          turned on.
        </p>
      </div>
    </div>
  );
}

export default Settings;
