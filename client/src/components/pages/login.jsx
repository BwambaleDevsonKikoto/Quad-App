import React from "react";
import PageWrapper from "../sharedUi/pageWrapper";
import { Input, InputSubmit } from "../sharedUi/inputs";
import Form from "../sharedUi/form";
import { Link } from "react-router-dom";
function Login() {
  return (
    <PageWrapper
      title="Login to Quad"
      description="Login to continue to your dashboard and enjoy  Quad wholey."
    >
      <Form legendText={"Login"}>
        <Input type="email" name="emal" labelText={"Enter your email"} />
        <Input type="password" name="emal" labelText={"Enter your password"} />
        <InputSubmit />
      </Form>
      <div className="grid grid-cols-1 sm:grid-cols-4 my-2 ">
        <div className="border-2 border-lavender px-4 py-2 rounded-2xl sm:col-start-2 sm:col-span-2 ">
          <p className="text-2xl ">Forgot your password? </p>
          <Link to="/forgot-password" className="text-accent text-2xl ">
            click here to reset
          </Link>
          <p className="text-2xl  ">Do not have an account yet? </p>
          <Link to="/signup" className="text-accent text-2xl">
            signup here
          </Link>
        </div>
      </div>
    </PageWrapper>
  );
}

export default Login;
