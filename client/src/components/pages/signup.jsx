import React from "react";
import PageWrapper from "../sharedUi/pageWrapper";
import { Input, InputSubmit } from "../sharedUi/inputs";
import Form from "../sharedUi/form";
import { Link } from "react-router-dom";
function Signup() {
  return (
    <PageWrapper
      title="Signup for Quad"
      description="Get started by simply signing up in a few simple steps."
    >
      <Form legendText={"Signup"}>
        <Input type="email" name="email" labelText={"Enter your email"} />
        <Input type="password" name="password" labelText={"Enter your password"} />
        <Input
          type="password"
          name="passwordConfirm"
          labelText={"Enter your confirmation password"}
        />
        <InputSubmit />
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
