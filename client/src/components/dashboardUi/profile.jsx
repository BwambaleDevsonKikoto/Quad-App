import React, { useState } from "react";
import { toast } from "react-toastify";
import {
  BiUser,
  BiEnvelope,
  BiUserCircle,
  BiSolidPencil,
} from "react-icons/bi";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";

import UserInfoPic from "./userInfoPic";
import { Input, InputSubmit } from "../sharedUi/inputs";
import { ActionBtn } from "../sharedUi/buttons";
import { httpUpdatePassword } from "../../api/requests";
import { logout } from "../../redux/reducers/user";
function Profile() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [errorMessage, setErrorMessage] = useState("");
  const handleErrors = (error) => setErrorMessage(error);
  const handleSubmit = async (e) => {
    try {
      e.preventDefault();
      const currentPassword = e.target[0].value;
      const newPassword = e.target[1].value;
      const newPasswordConfirm = e.target[2].value;

      await httpUpdatePassword({
        currentPassword,
        newPassword,
        newPasswordConfirm,
      });

      toast.success(`Password updated successfully`, {
        autoClose: 1900,
      });
      dispatch(logout());
      setTimeout(() => navigate("/login", { replace: true }), 2000);
    } catch (error) {
      toast.error("Password update failed", { autoClose: 1000 });
      handleErrors(error.response.data?.message);
    }
  };

  const { user } = useSelector((state) => state.account);
  const { userName: name, email } = user;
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
          <span className="text-lg font-geo">Name: {name}</span>
        </h3>
        <h4 className="text-2xl">
          <BiEnvelope size={25} className="inline text-accent" />{" "}
          <span className="text-lg font-geo">Email: {email}</span>
        </h4>
      </div>
      <div className="account__actions ">
        <h4 className="text-2xl my-4">
          <BiSolidPencil size={25} className="inline text-accent" />{" "}
          <span>Update password</span>
        </h4>
        <form onSubmit={handleSubmit} className=" w-full sm:w-1/3 p-3">
          <Input
            labelText={"Current password"}
            type={"password"}
            name={"currentPassword"}
          />
          <Input
            labelText={"New password"}
            type={"password"}
            name={"newPasswod"}
          />
          <Input
            labelText={"Confirm password"}
            type={"password"}
            name={"newPasswordConfirm"}
          />
          <InputSubmit errorMessage={errorMessage} />
        </form>
      </div>
      <div className="danger-zone border-t-2 border-red-600">
        <h5 className="text-2xl text-red-600">Danger zone</h5>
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
