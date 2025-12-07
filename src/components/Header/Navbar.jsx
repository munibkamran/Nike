import React, { useContext, useEffect, useState } from "react";
import { FaUserCircle } from "react-icons/fa";
import { Link } from "react-router-dom";
import { HiShoppingBag } from "react-icons/hi2";
import Theme from "../../components/Theme/Theme";
import CartContext from "../Context/CartProvider";
import { LuLogIn } from "react-icons/lu";
const Navbar = ({ setShowLogin, isLoggedIn, handleLogout }) => {
  const { cart } = useContext(CartContext);
  const [scrolled, setScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  const [isDark, setIsDark] = useState(false);
  const ThemeControl = () => {
    setIsDark(!isDark);

    document.documentElement.classList.toggle("dark");
    document.body.classList.toggle("dark");
  };
  return (
    <header className="fixed top-0 left-0 w-full p-4 z-60 backdrop-blur-lg">
      <nav className="flex mx-auto max-w-5xl items-center justify-between">
        <Link to={"/"}>
          <span>
            <img src="header-logo.svg" alt="" className="" />
          </span>
        </Link>
        <div className="flex gap-4 items-center">
          <ul className="md:flex gap-8 text-gray-600 text-md hidden items-center">
            <Link to={"/"}>Home</Link>
            <Link to={"/shop"}>Shop</Link>
            <Link to={"/contact"}>Contact</Link>
          </ul>
          <div className="" onClick={ThemeControl}>
            <Theme ThemeControl={ThemeControl} isDark={isDark} />
          </div>
          <div className="hidden md:flex items-center justify-center border border-gray-300 rounded-full h-8.5 w-8.5 relative">
            <Link to="/cart" className="">
              <HiShoppingBag size={23} />
            </Link>

            {cart?.length > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-4 h-4 rounded-full flex items-center justify-center">
                {cart?.length}
              </span>
            )}
          </div>
          <div className="relative flex items-center">
            <button
              onClick={() => setOpenMenu(!openMenu)}
              className="relative focus:outline-none"
            >
              <FaUserCircle className="text-gray-400" size={28} />
              {isLoggedIn && (
                <span className="absolute top-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></span>
              )}
            </button>

            {openMenu && (
              <div className="absolute right-0 mt-10 w-32 bg-white shadow-md rounded-lg border border-gray-200 z-50">
                {isLoggedIn ? (
                  <button
                    onClick={() => {
                      handleLogout();
                      setOpenMenu(false);
                    }}
                    className="w-full text-left px-4 py-2 hover:bg-gray-100 text-black"
                  >
                    Logout
                  </button>
                ) : (
                  <button
                    onClick={() => {
                      setShowLogin(true);
                      setOpenMenu(false);
                    }}
                    className="w-full text-left px-4 py-2 hover:bg-gray-100 text-black"
                  >
                    Login?
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
