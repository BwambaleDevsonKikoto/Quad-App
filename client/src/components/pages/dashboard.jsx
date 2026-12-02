import React from "react";
import Footer from "../footer";
import { Outlet } from "react-router-dom";
import Sidebar from "../dashboardUi/sidebar";
import Navbar from "../sharedUi/navbar";
function Dashboard() {
  return (
    <div className="p-2 mt-12">
      <Navbar isLogedIn={true} />
      <div className="grid grid-cols-1 sm:grid-cols-12">
        <Sidebar />
        <div className="sm:col-start-2 sm:col-span-11 ">
          <h1 className="max-sm:ps-12 text-2xl text-accent">Dashboard</h1>
          <div className="max-sm:ps-12 w-full bg-lavender/10 rounded-2xl ">
            <Outlet />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
