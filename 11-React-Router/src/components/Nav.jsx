import React from "react";
import { Link } from "react-router-dom";

function Nav() {
  return (
    <nav className="bg-[#2a9d8f] flex justify-between items-center p-4 w-full px-4 py-2 ">
      <div className="text-xl px-2 font-semibold">
        <Link to="/">Navbar</Link>
      </div>
      <div className="flex gap-4 font-sm font-semibold">
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
        <Link to="/product">Product</Link>
      </div>
    </nav>
  );
}
export default Nav;
