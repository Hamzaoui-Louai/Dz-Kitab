import React from "react";
import { NavLink } from "react-router-dom";
const SideBar = () => {
  return (
    <aside
      className="w-64 bg-white rounded-2xl p-6 h-fit
             shadow-[0_10px_30px_rgba(0,0,0,0.08),0_0_20px_rgba(0,0,0,0.3)]"
    >
      <ul className="space-y-4 font-medium">
        <li>
          <NavLink
            to="/personalInfo"
            className={({ isActive }) =>
              `text-gray-700 px-4 py-2 rounded-lg cursor-pointer ${
                isActive ? "bg-[#3B61EB]" : "bg-transparent"
              } ${isActive ? "text-white" : "text-black"}`
            }
          >
            Personal Info
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/email&Password"
            className={({ isActive }) =>
              `text-gray-700 px-4 py-2 rounded-lg cursor-pointer ${
                isActive ? "bg-[#3B61EB]" : "bg-transparent"
              } ${isActive ? "text-white" : "text-black"}`
            }
          >
            Email & Password
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/confidentiality"
            className={({ isActive }) =>
              `text-gray-700 px-4 py-2 rounded-lg cursor-pointer ${
                isActive ? "bg-[#3B61EB]" : "bg-transparent"
              } ${isActive ? "text-white" : "text-black"}`
            }
          >
            Confidentiality
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/security"
            className={({ isActive }) =>
              `text-gray-700 px-4 py-2 rounded-lg cursor-pointer ${
                isActive ? "bg-[#3B61EB]" : "bg-transparent"
              } ${isActive ? "text-white" : "text-black"}`
            }
          >
            Security
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/helpcenter"
            className={({ isActive }) =>
              `text-gray-700 px-4 py-2 rounded-lg cursor-pointer ${
                isActive ? "bg-[#3B61EB]" : "bg-transparent"
              } ${isActive ? "text-white" : "text-black"}`
            }
          >
            Help Center
          </NavLink>
        </li>
      </ul>

      <div className="border-t mt-6 pt-4 text-gray-500 cursor-pointer flex items-center gap-2">
        ⎋ Logout / Switch Account
      </div>
    </aside>
  );
};
export default SideBar;
