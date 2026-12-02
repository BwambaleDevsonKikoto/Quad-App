import React from "react";
import {
  BiUser,
  BiEnvelope,
  BiUserCircle,
  BiSolidPencil,
} from "react-icons/bi";
import UserInfoPic from "./userInfoPic";
import { Input, InputSubmit } from "../sharedUi/inputs";
import { ActionBtn } from "../sharedUi/buttons";
function Profile() {
  const user = {
    photo: "",
    name: "Devson Bwambale",
    email: "devsonweb@gmail.com",
    role: "",
  };
  return (
    <div>
      <h2 className="text-xl">
        {" "}
        <BiUser size={25} className="inline text-accent" />{" "}
        <span>My account</span>
      </h2>
      <UserInfoPic user={user} />
      <div className="account__info">
        <h3 className="text-2xl">
          <BiUserCircle size={25} className="inline text-accent" />{" "}
          <span className="text-lg font-mono">Name: {user.name}</span>
        </h3>
        <h3 className="text-2xl">
          <BiEnvelope size={25} className="inline text-accent" />{" "}
          <span className="text-lg font-mono">Email: {user.email}</span>
        </h3>
      </div>
      <div className="account__actions ">
        <h3 className="text-2xl my-4">
          <BiSolidPencil size={25} className="inline text-accent" />{" "}
          <span>Update password</span>
        </h3>
        <form className=" w-full sm:w-1/3 p-3">
          <Input
            labelText={"Current password"}
            type={"email"}
            name={"currentPassword"}
          />
          <Input
            labelText={"New password"}
            type={"email"}
            name={"newPasswod"}
          />
          <Input
            labelText={"Confirm password"}
            type={"email"}
            name={"Confirm password"}
          />
          <InputSubmit />
        </form>
      </div>
      <div className="danger-zone border-t-2 border-red-600">
        <h3 className="text-2xl text-red-600">Danger zone</h3>
        <p className="text-xl">
          This action is destructive and is irreversible.
        </p>
        <ActionBtn
          styles={"bg-red-600 rounded-md p-1 my-3"}
          text={"Delete account"}
        />
      </div>
    </div>
  );
}

export default Profile;
