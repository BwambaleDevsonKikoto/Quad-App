import React, { useState } from "react";
import PageWrapper from "../sharedUi/pageWrapper";
import { Input, InputSubmit } from "../sharedUi/inputs";
import Form from "../sharedUi/form";
import { httpForgotPassword } from "../../api/requests";
import { useNavigate } from "react-router-dom";

function ForgotPassword() {
  const [errorMessage, setErrorMessag] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const email = e.target[1].value;
    if (!email) {
      return setErrorMessag("Please provide your email.");
    }
    try {
      await httpForgotPassword({ email });
      navigate("/email-sent-success", { replace: true });
      setErrorMessag("");
    } catch (error) {
      console.log(error);
      setErrorMessag(error.response.data.message);
    }
  };

  return (
    <PageWrapper
      title="Recover your password"
      description="A message with reset password link will be sent to your email shortly."
    >
      <div className="my-16">
        <Form handleSubmit={handleSubmit} legendText={""}>
          <Input type="email" name="emal" labelText={"Enter your email"} />
          <InputSubmit
            errorMessage={[errorMessage]}
            value={"Send reset email"}
          />
        </Form>
      </div>
    </PageWrapper>
  );
}

export default ForgotPassword;
