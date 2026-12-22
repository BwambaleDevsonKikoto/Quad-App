import { userRegSchema, validateForm } from "./schema";
import { toast } from "react-toastify";
const signup = async ({
  e,
  httpReq,
  handleErrors,
  toastErrMsg = "Signup failed!",
  toastSuccessMsg = `Signed up successfull. Logging in automatically`,
  requiresLogin = false,
  handleLogin = () => {},
  dispatch = () => {},
  navigate,
}) => {
  e.preventDefault();
  let userName = e.target[1].value;
  let email = e.target[2].value;
  let password = e.target[3].value;
  let passwordConfirm = e.target[4].value;
  if (!requiresLogin) {
    userName = e.target[0].value;
    email = e.target[1].value;
    password = e.target[2].value;
    passwordConfirm = e.target[3].value;
  }
  const userData = {
    userName,
    email,
    password,
    passwordConfirm,
  };
  console.log(userData);

  const { errors, value, isValid } = validateForm(userRegSchema, userData);

  if (!isValid) {
    return handleErrors(errors);
  }

  try {
    const { data } = await httpReq(value);
    toast.success(toastSuccessMsg, {
      autoClose: 1900,
    });
    handleErrors([]);
    if (requiresLogin) {
      setTimeout(() => handleLogin(navigate, dispatch, data.user), 2000);
    }
  } catch (error) {
    toast.error(toastErrMsg);
    if (isValid || !requiresLogin) {
      return handleErrors(error.response?.data?.message);
    }

    handleErrors(errors);
  }
};

export default signup;
