import { useState } from "react";
import { ActionBtn } from "../sharedUi/buttons";
import FileUploader from "../sharedUi/fileUploader";
import { httpChangeProfilePhoto } from "../../api/requests";
function UserInfoPic({ user }) {
  const [isToUpload, setIsToUpload] = useState(false);
  const handleHttpRes = (data) => {
    console.log(data);
  };
  return (
    <>
      {user.photo ? (
        <div className="flex justify-center items-start flex-col my-2">
          <img
            src={user.photo}
            className="mb-2 ms-10 rounded-full size-10 md:size-20 p-1 border-2  boarder-lavender"
            alt={`${user.name} profile photo`}
          />
          <ActionBtn
            onClick={() => setIsToUpload(true)}
            text={"Change profile photo"}
            styles={" p-1 "}
          />
        </div>
      ) : (
        <>
          {isToUpload && (
            <div className="w-full sm:w-1/3">
              <FileUploader
                formImgName={"photo"}
                handleHttpReq={httpChangeProfilePhoto}
                handleHttpRes={handleHttpRes}
                inputValueText={"Upload profile photo"}
              />
            </div>
          )}
          {!isToUpload && (
            <div className="flex justify-center items-start flex-col my-2">
              <img
                src="/nav/user-check.svg"
                className="mb-2 ms-10 rounded-full size-10 md:size-20 p-1 border-2  boarder-lavender"
                alt={`${user.name} profile photo`}
              />
              <ActionBtn
                onClick={() => setIsToUpload(true)}
                text={"Uplaod profile photo"}
                styles={" p-1 "}
              />
            </div>
          )}
        </>
      )}
    </>
  );
}

export default UserInfoPic;
