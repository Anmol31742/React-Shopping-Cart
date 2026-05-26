import React from "react";
import { Link } from "react-router-dom";
import { Home, ShoppingCart } from "lucide-react";

import { useCart } from "../context/CartContext";

const Navbar = () => {
  const {cartCount} = useCart()
  return (
    <>
      <header className="sticky top-0 z-50 bg-gray-950/90 backdrop-blur-md text-white border-b  border-orange-900">
        <div className="container mx-auto p-4 flex justify-between items-center ">
          <Link to={"/"}>
            <div className="flex items-center space-x-3 cursor-pointer">
              <Home className="w-8 h-8  text-orange-400 drag-shadow-lg" />
              <h1 className=" text-3xl md:4xl font-extrabold tracking-widest uppercase">
                MY<span className="text-orange-400">STORE</span>
              </h1>
            </div>
          </Link>
          <nav className="flex items-center space-x-6">
            <Link to={"/cart"} className="relative p-3 bg-orange-500/10 rounded-xl hover:bg-orange-500/20 transition duration-200 border border-orange-400/50"
            >
              <ShoppingCart/>
              {cartCount > 0 && <span className="absolute top-0 right-0 px-2 py-2 text-xs font-bold bg-red-600 
              rounded-full min-w-5 h-5 inline-flex items-center justify-center transform translate-x-1/2 -translate-y-1/2"
              >{cartCount}</span>}
            </Link>
          </nav>
        </div>
      </header>
    </>
  );
};

export default Navbar;
