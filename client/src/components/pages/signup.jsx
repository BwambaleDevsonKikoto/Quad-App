import React, { useState } from "react";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

import PageWrapper from "../sharedUi/pageWrapper";
import { Input, InputSubmit } from "../sharedUi/inputs";
import Form from "../sharedUi/form";
import { Link } from "react-router-dom";
import { httpSignup } from "../../api/requests";
import { useDispatch } from "react-redux";
import { handleLogin } from "../../utils/navigation";

function Signup() {
  const dispatch = useDispatch();
  const [errorMessage, setErrorMessage] = useState("");
  const handleErrors = (error) => setErrorMessage(error);
  const navigate = useNavigate();
  const handleSubmit = async (e) => {
    try {
      e.preventDefault();
      const userName = e.target[1].value;
      const email = e.target[2].value;
      const password = e.target[3].value;
      const passwordConfirm = e.target[4].value;
      const { data } = await httpSignup({
        userName,
        email,
        password,
        passwordConfirm,
      });

      toast.success(`Signed up successfull. Logging in automatically`, {
        autoClose: 1900,
      });
      setErrorMessage("");
      setTimeout(() => handleLogin(navigate, dispatch, data.user), 2000);
    } catch (error) {
      toast.error("Signup failed!");
      handleErrors(error.response.data?.message);
    }
  };
  return (
    <PageWrapper
      title="Signup for Quad"
      description="Get started by simply signing up in a few simple steps."
    >
      <Form handleSubmit={handleSubmit} legendText={"Signup"}>
        <Input type="name" name="name" labelText={"Enter your name"} />
        <Input type="email" name="email" labelText={"Enter your email"} />
        <Input
          type="password"
          name="password"
          labelText={"Enter your password"}
        />
        <Input
          type="password"
          name="passwordConfirm"
          labelText={"Enter your confirmation password"}
        />
        <InputSubmit errorMessage={errorMessage} />
      </Form>
      <div className="grid grid-cols-1 sm:grid-cols-4 my-2 ">
        <div className="border-2 border-lavender px-4 py-2 rounded-2xl sm:col-start-2 sm:col-span-2 ">
          <p className="text-2xl  ">Already have an account? </p>
          <Link to="/login" className="text-accent text-2xl">
            login here
          </Link>
          <p className="text-2xl ">Forgot your password? </p>
          <Link to="/forgot-password" className="text-accent text-2xl ">
            click here to reset
          </Link>
        </div>
      </div>
    </PageWrapper>
  );
}

export default Signup;
