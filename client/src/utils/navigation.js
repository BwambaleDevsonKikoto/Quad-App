import { login } from "../redux/reducers/user";
export const handleLogin = (navigate, dispatch, user) => {
  // Perform login logic...
  dispatch(login(user));
  // Navigate to dashboard and overwrite the current history entry
  navigate("/dashboard", { replace: true });
};
