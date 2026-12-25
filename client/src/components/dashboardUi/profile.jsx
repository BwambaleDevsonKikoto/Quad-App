import { useState } from "react";
import { toast } from "react-toastify";
import {
  BiUser,
  BiEnvelope,
  BiUserCircle,
  BiSolidPencil,
} from "react-icons/bi";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { httpUpdatePassword, httpDeleteMyAccount } from "../../api/requests";
import UserInfoPic from "./userInfoPic";
import { Input, InputSubmit } from "../sharedUi/inputs";
import { ActionBtn } from "../sharedUi/buttons";
import { logout } from "../../redux/reducers/user";

function Modal({ handleDeleteAcc, handleClose }) {
  return (
    <>
      <div
        onClick={handleClose}
        className="cursor-pointer fixed top-0 bottom-0 left-0 right-0 z-60 blur-md bg-charcoal-600/30"
      ></div>
      <div className="modal rounded-3xl bg-primary shadow-2xl shadow-charcoal-400 h-50 w-80 z-100 fixed top-[50%] left-[50%] transform-[translate(-50%,-50%)]">
        <p className="px-4 py-2 text-2xl text-center text-charcoal-900">
          Are you sure you want to permanently delete your account?
        </p>
        <div className="w-full flex justify-center items-center px-3 py-2">
          <ActionBtn
            onClick={handleDeleteAcc}
            styles={
              "bg-red-600 ms-1 rounded-3xl p-1 my-3 hover:bg-red-700 hover:brightness-125"
            }
            text={"Delete my account"}
          />
          <ActionBtn
            onClick={handleClose}
            styles={"rounded-3xl px-3 py-1 my-3 hover:brightness-125"}
            text={" Cancel"}
          />
        </div>
      </div>
    </>
  );
}
function Profile() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [errorMessage, setErrorMessage] = useState("");
  const handleErrors = (error) => setErrorMessage(error);
  const [isOpen, setIsOpen] = useState(false);
  const handleClose = () => {
    setIsOpen(false);
  };
  const handelOpen = () => setIsOpen(true);
  const handleDeleteAcc = async () => {
    try {
      toast.success("Acount deleted.Signing out", { autoClose: 1500 });
      setTimeout(() => dispatch(logout()), 2000);
      await httpDeleteMyAccount();
    } catch (error) {
      toast.error(
        `Acount deletion failed \n ${error.message || error.response?.message} `,
      );
    } finally {
      handleClose();
    }
  };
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
      {isOpen && (
        <Modal handleClose={handleClose} handleDeleteAcc={handleDeleteAcc} />
      )}
      <h2 className="text-xl">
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
      <div className=" grid grid-cols-1 md:grid-cols-3 danger-zone border-t-2 px-4 py-3 border-red-600">
        <div className="col-span-2">
          <h5 className="text-2xl text-red-600 ">Danger zone</h5>
          <p className="text-xl">
            This action is destructive and irreversible.
          </p>
        </div>

        <ActionBtn
          styles={
            "bg-red-600 rounded-md p-1 my-3 hover:bg-red-700 hover:brightness-125"
          }
          text={"Delete account"}
          onClick={handelOpen}
        />
      </div>
    </div>
  );
}

export default Profile;
