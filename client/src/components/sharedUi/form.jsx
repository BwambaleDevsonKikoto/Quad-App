import React from "react";

function Form({ legendText, children }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-4">
      <form autoComplete="true" className="sm:col-start-2 sm:col-span-2">
        <fieldset className="p-5 border-2 border-accent rounded-2xl">
          <legend className="text-accent text-2xl">{legendText}</legend>
          {children}
        </fieldset>
      </form>{" "}
    </div>
  );
}

export default Form;
