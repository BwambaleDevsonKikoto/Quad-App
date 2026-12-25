import React, { useEffect } from "react";
import { useSelector } from "react-redux";
import Footer from "../footer";
import { Outlet } from "react-router-dom";
import Sidebar from "../dashboardUi/sidebar";
import Navbar from "../sharedUi/navbar";
import { toast } from "react-toastify";
function Dashboard() {
  const { user } = useSelector((state) => state.account);
  useEffect(() => {
    toast.info(` ${user.userName?.split(" ")[0]}, Welcome to quad!`, {
      autoClose: 3000,
      position: "bottom-right",
      hideProgressBar: true,
    });
  }, []);
  return (
    <div className="p-2 mt-12 ">
      <Navbar isLogedIn={true} />
      <div className="grid grid-cols-1 sm:grid-cols-12 ">
        <Sidebar />
        <div className="sm:col-start-2 sm:col-span-11 scrollbar-none">
          <h1 className="max-sm:ps-12 text-2xl text-accent">Dashboard</h1>

          <div className="max-sm:ps-12 w-full rounded-2xl ">
            <Outlet />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
