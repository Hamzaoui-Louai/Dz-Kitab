import React from "react";
import logo from "../../assets/logo.png";
const Navbar = () => {
  return (
    <div className="fixed flex top-0 left-0 w-full  z-50 bg-transparent text-black items-center text-3xl font-bold gap-6 px-16 pt-1 mb-10">
      <img src={logo} className="w-16" />
      <h1>DZ-KITAB</h1>
    </div>
  );
};
export default Navbar;
