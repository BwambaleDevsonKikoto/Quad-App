import React from "react";

function Form({ legendText, children, handleSubmit }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-4">
      <form
        onSubmit={handleSubmit}
        autoComplete="true"
        className="md:col-start-2 md:col-span-2"
      >
        <fieldset className="p-5 border-2 border-accent rounded-2xl">
          <legend className="text-accent text-2xl">{legendText}</legend>
          {children}
        </fieldset>
      </form>{" "}
    </div>
  );
}

export default Form;
