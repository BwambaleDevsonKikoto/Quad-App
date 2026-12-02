import { Routes, Route } from "react-router-dom";
import NotFound from "./components/pages/notFound";
import Home from "./components/pages/home";
import Login from "./components/pages/login";
import SignUp from "./components/pages/signup";
import ForgotPassword from "./components/pages/forgotPassword";
import Dashboard from "./components/pages/dashboard";
import EmailSent from "./components/pages/emailSent";
import Explore from "./components/dashboardUi/explore";
import Profile from "./components/dashboardUi/profile";
import Settings from "./components/dashboardUi/settings";
import Menu from "./components/dashboardUi/menu";
function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<SignUp />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/email-sent-success" element={<EmailSent />} />
      <Route path="/dashboard" element={<Dashboard />}>
        <Route index element={<Menu />} />
        <Route path="explore" element={<Explore />} />
        <Route path="profile" element={<Profile />} />
        <Route path="settings" element={<Settings />} />
      </Route>
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default App;
