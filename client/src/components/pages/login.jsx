import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";
import { useState } from "react";
import PageWrapper from "../sharedUi/pageWrapper";
import { Input, InputSubmit } from "../sharedUi/inputs";
import Form from "../sharedUi/form";
import { handleLogin } from "../../utils/navigation";
import { httpLogin } from "../../api/requests";
import { loginSchema, validateForm } from "../../utils/schema";

function Login() {
  const dispatch = useDispatch();
  const [errorMessage, setErrorMessage] = useState([]);
  const handleErrors = (error) => setErrorMessage([error]);
  const navigate = useNavigate();
  const handleSubmit = async (e) => {
    e.preventDefault();
    const email = e.target[1].value;
    const password = e.target[2].value;
    const userData = {
      email,
      password,
    };
    const { errors, value, isValid } = validateForm(loginSchema, userData);
    if (!isValid) {
      setErrorMessage(errors);
      return;
    }

    try {
      const { data } = await httpLogin(value);
      toast.success(`Logged in successfull. Going to dashboard`, {
        autoClose: 1900,
      });
      setErrorMessage([]);
      setTimeout(() => handleLogin(navigate, dispatch, data.user), 2000);
    } catch (error) {
      toast.error("Logging in failed!");
      handleErrors(error.response?.data?.message || error.message);
    }
  };
  return (
    <PageWrapper
      title="Login to Quad"
      description="Welcome back,login to continue."
    >
      <Form handleSubmit={handleSubmit} legendText={"Login"}>
        <Input type="email" name="email" labelText={"Enter your email"} />
        <Input
          type="password"
          name="password"
          labelText={"Enter your password"}
        />
        <InputSubmit value={"Login"} errorMessage={errorMessage} />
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
