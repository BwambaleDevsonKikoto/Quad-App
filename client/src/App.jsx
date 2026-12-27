import { Routes, Route } from "react-router-dom";
import { lazy, Suspense, useEffect } from "react";

import NotFound from "./components/pages/notFound";
import Home from "./components/pages/home";
import Login from "./components/pages/login";
import SignUp from "./components/pages/signup";
import ForgotPassword from "./components/pages/forgotPassword";
import ResetPassword from "./components/pages/resetPassword";
import PageLoader from "./components/sharedUi/loader";

const Dashboard = lazy(() => import("./components/pages/dashboard"));
const UsersPage = lazy(() => import("./components/admin/usersPage"));

import EmailSent from "./components/pages/emailSent";
import Explore from "./components/dashboardUi/explore";
import Profile from "./components/dashboardUi/profile";
import Settings from "./components/dashboardUi/settings";
import Menu from "./components/dashboardUi/menu";
import ProtectedRoute from "./components/auth/protectedRoute";
import AdminProtectedRoute from "./components/auth/adminProtectedRoute";
import { useDispatch, useSelector } from "react-redux";
import { changeTheme } from "./redux/reducers/theme";
function App() {
  const { currentTheme } = useSelector((state) => state.theme);
  const dispatch = useDispatch();
  useEffect(() => {
    const body = document.querySelector("body");
    const isDarkMode = window.matchMedia("(prefers-color-scheme:dark)");

    switch (currentTheme) {
      case "light":
        body.classList.remove("dark");
        break;
      case "dark":
        body.classList.add("dark");

        break;
      default:
        if (isDarkMode.matches) {
          dispatch(changeTheme("dark"));
        } else {
          dispatch(changeTheme("light"));
        }
        break;
    }
    const handleAutoTheme = (e) => {
      if (e.matches) {
        dispatch(changeTheme("dark"));
      } else {
        dispatch(changeTheme("light"));
      }
    };

    // OS-monitoring
    isDarkMode.addEventListener("change", handleAutoTheme);
    return () => {
      isDarkMode.removeEventListener("change", handleAutoTheme);
    };
  }, [currentTheme]);
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<SignUp />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/email-sent-success" element={<EmailSent />} />
      <Route path="/reset-password/:resetToken" element={<ResetPassword />} />
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Suspense fallback={<PageLoader />}>
              <Dashboard />
            </Suspense>
          </ProtectedRoute>
        }
      >
        <Route index element={<Menu />} />
        <Route path="explore" element={<Explore />} />
        <Route path="profile" element={<Profile />} />
        <Route path="settings" element={<Settings />} />
        <Route
          path="users"
          element={
            <AdminProtectedRoute>
              <UsersPage />
            </AdminProtectedRoute>
          }
        />
      </Route>
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default App;
