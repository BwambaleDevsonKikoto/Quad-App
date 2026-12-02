import React, { useState } from "react";
import { ActionBtn } from "../sharedUi/buttons";
import { Input, InputSubmit } from "../sharedUi/inputs";

function UserInfoPic({ user }) {
  const [imgUrl, setImgUrl] = useState("");
  return (
    <>
      {user.photo ? (
        <div className="flex justify-center items-start flex-col my-2">
          <img
            src="/photo.jpg"
            className="mb-2 ms-10 rounded-full size-10 md:size-20 p-1 border-2  boarder-lavender"
            alt={`${user.name} profile photo`}
          />
          <ActionBtn text={"Change photo"} styles={" p-1 "} />
        </div>
      ) : (
        <div className="relative w-1/3">
          <form>
            {imgUrl ? (
              <img src={imgUrl} alt="photo" />
            ) : (
              <Input
                type={"file"}
                name={"photo"}
                labelText={"Upload a profile photo"}
              />
            )}

            <InputSubmit value={"Upload"} />
          </form>
        </div>
      )}
    </>
  );
}

export default UserInfoPic;
