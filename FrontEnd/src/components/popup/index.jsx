import React from "react";
import { Link } from "react-router-dom";
import { useUserPfp , useUserInfo } from "../../hooks/useUser.js";
import { CgProfile } from "react-icons/cg";

const Popup = () => {
  const { data } = useUserPfp();
  const { data: user } = useUserInfo();
  return (
    <div className="w-[320px] bg-gray-50 rounded-3xl shadow-xl p-6 flex flex-col">
      {/* Header */}
      <div className="flex flex-col items-center gap-3">
        {
          (data)?
          <div className="overflow-hidden rounded-full size-[76px]">
            <img
              src={data?.profilePictureLink}
              className="object-cover w-full h-full"
            />
          </div>
          :
          <CgProfile size={76} className="rounded-full" />
        }
        <h2 className="pb-1 text-xl font-semibold text-teal-700 border-b-2 border-teal-700">
          {user?.fullName}
        </h2>
      </div>

      {/* Profile Section */}
      <div className="mt-6">
        <h3 className="mb-3 text-sm font-bold">PROFILE</h3>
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
        <h3 className="mb-3 text-sm font-bold">ACCOUNT</h3>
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
      <div className="pt-6 mt-auto">
        <button className="w-full py-2 font-semibold text-white transition bg-red-500 rounded-lg hover:bg-red-600">
          LOG OUT
        </button>
      </div>
    </div>
  );
};

export default Popup;
