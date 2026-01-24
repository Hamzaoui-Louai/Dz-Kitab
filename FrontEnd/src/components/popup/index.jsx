import React from "react";
import { Link } from "react-router-dom";

const Popup = () => {
  return (
    <div className="w-[320px] bg-gray-50 rounded-3xl shadow-xl p-6 flex flex-col">
      {/* Header */}
      <div className="flex flex-col items-center gap-3">
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/7/7e/Islam_Slimani_2022.jpg"
          alt="profile"
          className="w-20 h-20 rounded-full object-cover"
        />
        <h2 className="text-xl font-semibold text-teal-700 border-b-2 border-teal-700 pb-1">
          Islem Slimani
        </h2>
      </div>

      {/* Profile Section */}
      <div className="mt-6">
        <h3 className="font-bold text-sm mb-3">PROFILE</h3>
        <div className="flex flex-col text-sm text-gray-700">
          <Link to="/profile" className="cursor-pointer hover:text-teal-600">
            MY ANNOUNCEMENTS
          </Link>
          <Link to="/" className="cursor-pointer hover:text-teal-600">
            MY Purchases
          </Link>
        </div>
      </div>

      <hr className="my-5" />

      {/* Account Section */}
      <div>
        <h3 className="font-bold text-sm mb-3">ACCOUNT</h3>
        <div className="flex flex-col text-sm text-gray-700">
          <Link
            to="/personalInfo"
            className="cursor-pointer hover:text-teal-600"
          >
            Personal Info
          </Link>
          <Link
            to="/email&password"
            className="cursor-pointer hover:text-teal-600"
          >
            Email & password
          </Link>

          <Link className="cursor-pointer hover:text-teal-600">My data</Link>
          <Link
            to="/confidentiality"
            className="cursor-pointer hover:text-teal-600"
          >
            Confidentiality
          </Link>
          <Link to="/security" className="cursor-pointer hover:text-teal-600">
            Security
          </Link>
          <Link to="/helpcenter" className="cursor-pointer hover:text-teal-600">
            Help Center
          </Link>
        </div>
      </div>

      {/* Logout */}
      <div className="mt-auto pt-6">
        <button className="w-full bg-red-500 hover:bg-red-600 text-white font-semibold py-2 rounded-lg transition">
          LOG OUT
        </button>
      </div>
    </div>
  );
};

export default Popup;
