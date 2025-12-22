import React from "react";

const Footer = () => {
  return (
    <div>
      {" "}
      <footer className="max-w-6xl mx-auto mt-12 grid grid-cols-3 gap-8 text-sm">
        <div>
          <div className="font-bold text-lg mb-4">DZ-kitab</div>
          <div className="font-semibold text-gray-700 mb-2">Shop</div>
          <ul className="space-y-1 text-gray-600">
            <li>Bookstores</li>
            <li>My purchases</li>
            <li>My announcements</li>
            <li>Best Books</li>
            <li>Collections</li>
            <li>Categories</li>
          </ul>
        </div>

        <div>
          <div className="font-semibold text-gray-700 mb-2">Company</div>
          <ul className="space-y-1 text-gray-600">
            <li>About us</li>
            <li>Trust and Safety</li>
            <li>Blog</li>
            <li>Ambassador</li>
            <li>Merch</li>
          </ul>
        </div>

        <div>
          <div className="font-semibold text-gray-700 mb-2">Help</div>
          <ul className="space-y-1 text-gray-600">
            <li>Help Center</li>
            <li>Contact Us</li>
            <li>FAQ</li>
            <li>Feature Request</li>
          </ul>
        </div>
      </footer>
    </div>
  );
};
export default Footer;
