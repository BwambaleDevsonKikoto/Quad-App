import React from "react";
import PageWrapper from "../sharedUi/pageWrapper";
import { Input, InputSubmit } from "../sharedUi/inputs";
import Form from "../sharedUi/form";
function ForgotPassword() {
  return (
    <PageWrapper
      title="Reset your password"
      description="An email message with a reset password link will sent to your email shortly."
    >
      <div className="my-16">
        <Form legendText={""}>
          <Input type="email" name="emal" labelText={"Enter your email"} />
          <InputSubmit value={"Send reset email"} />
        </Form>
      </div>
    </PageWrapper>
  );
}

export default ForgotPassword;
