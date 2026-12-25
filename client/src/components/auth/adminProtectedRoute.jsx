import { useSelector, useDispatch } from "react-redux";
import { Navigate } from "react-router-dom";
import { toast } from "react-toastify";
function AdminProtectedRoute({ children }) {
  const { user } = useSelector((state) => state.account);
  if (user?.role !== "admin") {
    toast.error("Access denied \n You are not authorised to access this page.");
    return <Navigate to={"/dashboard"} replace />;
  }
  return children;
}

export default AdminProtectedRoute;
