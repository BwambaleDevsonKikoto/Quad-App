import React from "react";
import { InputSubmit, Input } from "./inputs";
function Generator() {
  return (
    <form className="mx-5">
      <Input
        type="text"
        styles="rounded-lg"
        labelText={"Type  text or paste link here"}
      />
      <InputSubmit value="Generate" />
    </form>
  );
}

export default Generator;
