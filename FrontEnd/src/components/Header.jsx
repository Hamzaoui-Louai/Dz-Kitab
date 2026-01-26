import { Link, useLocation, useNavigate } from "react-router-dom";
import { CiLogout } from "react-icons/ci";
import { CgProfile } from "react-icons/cg";
import { useEffect, useState } from "react";
import Popup from "./popup";
import Modal from "../components/modal";
import { useAnnouncementsStore } from "../stores/useAnnouncementsStore";
import { useUserPfp } from "../hooks/useUser";

export function Header() {
  const location = useLocation();
  const navigate = useNavigate();
  const [isProfileOpen, setIsProfileOpen] = useState(false); // new state

  //pfp
  const { data, isLoading, isError } = useUserPfp();

  //search stuff 
  const [searchBarValue,setSearchBarValue] = useState("");
  const search = useAnnouncementsStore((s) => s.search);
  const setSearch = useAnnouncementsStore((s) => s.setSearch);
  const handleSearchButton = () => {
    if (location != "/announcements")
    {
      navigate("/announcements")
    }
    if(search !== searchBarValue)
    {
      setSearch(searchBarValue)
    }
  } 
  
  const handleLogout = () => {
    localStorage.setItem("token", "");
    navigate("/");
  };

  const isNavInvisible =
    location.pathname !== "/Signup" && location.pathname !== "/login";
  const token = localStorage.getItem("token");
  const isLoggedIn = !!token;

  return (
    <header
      className={`${isNavInvisible ? "shadow-sm" : "fixed bg-transparent"}`}
    >
      <div className="flex items-center justify-between px-4 py-4 mx-auto max-w-7xl">
        <a href="/" className="flex items-center gap-3">
          <img src="/logo1.png" alt="DZ-Kitab logo" className="w-10 h-10" />
          <span className="text-xl font-bold">DZ-kitab</span>
        </a>

        {isNavInvisible && (
          <div className="flex items-center flex-1 max-w-md gap-3 mx-8">
            <div className="relative flex items-center flex-1 bg-gray-100 rounded-full border border-gray-300 focus-within:border-[#3B61EB]">
              <input
                type="text"
                value={searchBarValue}
                onChange={(e)=>{setSearchBarValue(e.target.value)}}
                placeholder="search for books?"
                className="flex-1 px-4 py-2 text-gray-700 placeholder-gray-500 bg-transparent focus:outline-none"
              />
            </div>
            <button 
            onClick={()=>{
              handleSearchButton();
            }}
            className="bg-[#3B61EB] text-white p-3 rounded-full hover:bg-blue-700 transition-colors flex-shrink-0"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </button>
          </div>
        )}

        {isNavInvisible && !isLoggedIn && (
          <div className="flex items-center gap-4">
            <Link
              to="/Signup"
              className="px-6 py-2 text-[#3B61EB] font-semibold hover:bg-blue-50 rounded-lg"
            >
              Sign up
            </Link>
            <Link
              to="/login"
              className="px-6 py-2 bg-[#3B61EB] text-white font-semibold rounded-lg hover:bg-blue-700"
            >
              Log in
            </Link>
          </div>
        )}

        {isLoggedIn && (
          <div className="flex items-center gap-4">
            {/* Profile icon triggers popup */}
            <div
              onClick={() => setIsProfileOpen(true)}
              className="cursor-pointer"
            >
              {
                (data)?
                <div className="overflow-hidden rounded-full size-8">
                  <img
                    src={data?.profilePictureLink}
                    className="object-cover w-full h-full"
                  />
                </div>
                :
                <CgProfile size={30} className="rounded-full" />
              }
            </div>

            <div onClick={handleLogout} className="cursor-pointer">
              <CiLogout size={30} />
            </div>
          </div>
        )}
      </div>

      {/* Modal for profile sidebar */}
      <Modal isOpen={isProfileOpen} onClose={() => setIsProfileOpen(false)}>
        <Popup />
      </Modal>
    </header>
  );
}
