import React, { useState } from "react";
import { InputSubmit, Input } from "./inputs";
import { toast } from "react-toastify";
import { useDispatch } from "react-redux";
import { logout } from "../../redux/reducers/user"
function Generator({ format, httpAction, createdType, handleGeneratedFile }) {
  const dispatch = useDispatch()
  const [errorMessage, setErrorMessage] = useState("");
  const handleErrors = (error) => setErrorMessage(error);

  const handleSubmit = async (e) => {
    try {
      e.preventDefault();
      const textValue = e.target[0].value;
      const response = await httpAction({ text: textValue, format });
      console.log(response)
      handleGeneratedFile(response.data);

      toast.success(`${createdType} generated`, {
        autoClose: 750,
      });
      // Clean up
      handleErrors("");
    } catch (error) {
      console.log(error)
        toast.error(`${createdType} generation failed`,{autoClose:2000})
      if (error?.response?.status === 401) {
         setTimeout(() => { dispatch(logout())},2500)
      } else {
      error.response
        ? handleErrors(error?.response.data?.message)
        : handleErrors(error.message);
      }

    }
  };
  return (
    <form onSubmit={handleSubmit} className="mx-5">
      <Input
        type="text"
        styles="rounded-lg"
        labelText={"Type  text or paste link here"}
      />
      <InputSubmit
        errorMessage={errorMessage}
        value={`Generate ${createdType}`}
      />
    </form>
  );
}

export default Generator;
