import React, { useEffect, useState } from "react";
import PageWrapper from "../sharedUi/pageWrapper";
import { Input, InputSubmit } from "../sharedUi/inputs";
import Form from "../sharedUi/form";
import { httpResetPassword } from "../../api/requests";
import { passSchema, validateForm } from "../../utils/schema";
import { useNavigate, useParams } from "react-router-dom";
import { handleLogin } from "../../utils/navigation";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";
function ResetPassword() {
  const { resetToken } = useParams();
  const [errorMessages, setErrorMessages] = useState([]);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  useEffect(() => {
    if (!resetToken) {
      toast.error("Reset token was not founnd");
      navigate("/forgot-password", { replace: true });
    }
  }, []);
  const handleSubmit = async (e) => {
    e.preventDefault();
    const password = e.target[1].value;
    const passwordConfirm = e.target[2].value;
    const { errors, isValid, value } = validateForm(passSchema, {
      password,
      passwordConfirm,
    });

    if (!isValid) {
      return setErrorMessages(errors);
    }
    try {
      const { data } = await httpResetPassword({ resetToken, ...value });
      setTimeout(() => handleLogin(navigate, dispatch, data.user));
      setErrorMessages([]);
    } catch (error) {
      toast.error("Password reset failed");
      setErrorMessages([error.response.data.message]);
    }
  };
  return (
    <PageWrapper title="Reset your password" description="">
      <div className="my-16">
        <Form handleSubmit={handleSubmit} legendText={""}>
          <Input
            type="password"
            name="Password"
            labelText={"Enter new password"}
          />
          <Input
            type="password"
            name="PasswordConfirm"
            labelText={"Confirm password"}
          />
          <InputSubmit
            errorMessage={errorMessages}
            value={"Send reset email"}
          />
        </Form>
      </div>
    </PageWrapper>
  );
}

export default ResetPassword;
