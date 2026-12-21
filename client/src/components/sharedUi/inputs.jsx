import { useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";
export function Input({ type, name, labelText, styles }) {
  const [isVisible, setIsVisible] = useState(false);
  const handlePassVisibilty = (state) => {
    setIsVisible(state);
  };
  const isPass = type === "password";
  return (
    <div className="relative">
      {isPass &&
        (!isVisible ? (
          <FaEyeSlash
            onClick={() => handlePassVisibilty(true)}
            className="absolute  top-10 right-5 text-charcoal-500 cursor-pointer"
            size={20}
          />
        ) : (
          <FaEye
            onClick={() => handlePassVisibilty(false)}
            className="absolute  top-10 right-5 text-charcoal-500 cursor-pointer"
            size={20}
          />
        ))}
      <label htmlFor={name} className="block text-xl">
        {labelText}
      </label>
      <input
        type={isPass ? (!isVisible ? "password" : "text") : type}
        name={name}
        id={name}
        className={`rounded-br-2xl rounded-tl-2xl w-full cursor-pointer  bg-primary text-lg h-10 mt-1 mb-2 py-2 px-4  outline-1 outline-accent/50 ${styles}`}
      />
    </div>
  );
}

export function InputSubmit({ value, errorMessage }) {
  const [isDisabled, setIsDisable] = useState(false);
  const handleDisabled = () => {
    setIsDisable(true);
    setTimeout(() => setIsDisable(false), 3000);
  };
  return (
    <div className="my-2">
      <p className="text-red-700 p-1 my-2">{errorMessage}</p>
      <input
        onClick={handleDisabled}
        type="submit"
        value={isDisabled ? `${value ? value : "Submit"}ing...` : "Submit"}
        className="rounded-4xl text-primary w-full cursor-pointer  bg-accent text-lg h-10 mt-1 mb-2 py-2 px-4  outline-1 outline-accent/50"
      />
    </div>
  );
}

export function InputText({ name }) {
  return (
    <textarea
      name={name}
      id={name}
      className="rounded-br-2xl rounded-tl-2xl  bg-primary text-charcoal-50 h-12 mb-2 outline-1 outline-accent/50"
    ></textarea>
  );
}

export default InputText;
