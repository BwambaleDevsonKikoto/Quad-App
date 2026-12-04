import React, { useState } from "react";
import { InputSubmit, Input } from "./inputs";
import { toast } from "react-toastify";

function Generator({ format, httpAction, createdType, handleGeneratedText }) {
  const [errorMessage, setErrorMessage] = useState("");
  const handleErrors = (error) => setErrorMessage(error);

  const handleSubmit = async (e) => {
    try {
      e.preventDefault();
      const textValue = e.target[1].value;
      const fileData = await httpAction({ text: textValue, format });

      handleGeneratedText(fileData);

      toast.success(`${createdType} generated`, {
        autoClose: 750,
      });
      handleErrors("");
    } catch (error) {
      toast.error(`${createdType} generation failed`);
      handleErrors(error.response.data?.message);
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
