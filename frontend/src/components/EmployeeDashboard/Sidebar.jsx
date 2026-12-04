
import React from "react";
import { NavLink } from "react-router-dom";

import {
  FaTachometerAlt,
  FaUser,
  FaCalendarAlt,
  FaMoneyBillWave,
  FaCogs,
  FaClipboardList,
  FaRobot,
} from "react-icons/fa";

const Sidebar = () => {

  const menuClass = ({ isActive }) =>
    `flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-300 ${
      isActive
        ? "bg-teal-500"
        : "hover:bg-teal-600"
    }`;

  return (
    <div className="fixed left-0 top-0 w-64 h-screen bg-gray-800 text-white border-r border-gray-300">

      {/* Header */}
      <div className="h-16 bg-teal-500 flex items-center justify-center">
        <h2 className="text-xl font-bold">
          Employee Portal
        </h2>
      </div>

      {/* Sidebar Menu */}
      <div className="mt-5 px-3 space-y-2">

        {/* Dashboard */}
        <NavLink
          to="/employee-dashboard"
          end
          className={menuClass}
        >
          <FaTachometerAlt size={18} />
          <span className="font-medium">Dashboard</span>
        </NavLink>

        {/* AI Assistant */}
        <NavLink
          to="/employee-dashboard/ai-assistant"
          className={menuClass}
        >
          <FaRobot size={18} />
          <span className="font-medium">AI Assistant</span>
        </NavLink>

        {/* My Profile */}
        <NavLink
          to="/employee-dashboard/profile"
          className={menuClass}
        >
          <FaUser size={18} />
          <span className="font-medium">My Profile</span>
        </NavLink>

        {/* Apply Leave */}
        <NavLink
          to="/employee-dashboard/apply-leave"
          className={menuClass}
        >
          <FaCalendarAlt size={18} />
          <span className="font-medium">Apply Leave</span>
        </NavLink>

        {/* My Leaves */}
        <NavLink
          to="/employee-dashboard/my-leaves"
          className={menuClass}
        >
          <FaClipboardList size={18} />
          <span className="font-medium">My Leaves</span>
        </NavLink>

        {/* My Salary */}
        <NavLink
          to="/employee-dashboard/salary"
          className={menuClass}
        >
          <FaMoneyBillWave size={18} />
          <span className="font-medium">My Salary</span>
        </NavLink>

        {/* Settings */}
        <NavLink
          to="/employee-dashboard/settings"
          className={menuClass}
        >
          <FaCogs size={18} />
          <span className="font-medium">Settings</span>
        </NavLink>

      </div>
    </div>
  );
};

export default Sidebar;
