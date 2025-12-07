import React, { useContext } from "react";
import { TiHome } from "react-icons/ti";
import AnimatedIcon from "../Animated/AnimatedIcon";
import { FaShoppingCart, FaHeart } from "react-icons/fa";
import { HiShoppingBag } from "react-icons/hi2";
import { Link } from "react-router-dom";
import CartContext from "../Context/CartProvider";
import { WishlistContext } from "../Context/WishlistContext";
import { useLocation } from "react-router-dom";
import { motion } from "framer-motion";

const BottomBar = ({ isLoggedIn }) => {
  const { cart } = useContext(CartContext);
  const { wishlist } = useContext(WishlistContext);
  const location = useLocation();

  const activeColor = "text-orange-500 dark:text-orange-400";
  const idleColor = "text-gray-800 dark:text-gray-300";

  const activeText = "text-orange-500 dark:text-orange-400 text-[10px]";
  const idleText = "text-gray-700 dark:text-gray-300 text-[10px]";

  return (
    <motion.div
      initial={{ y: 80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="fixed bottom-1.5 left-1/2 -translate-x-1/2 
      w-[90%] bg-white/30 dark:bg-gray-800/40 backdrop-blur-lg 
      flex justify-around items-center h-16 
      rounded-3xl border  dark:border-gray-700/40
      z-50 shadow-[0_8px_30px_rgba(0,0,0,0.15)] md:hidden"
    >
     
      <Link to="/" className="relative">
        <AnimatedIcon isActive={location.pathname === "/"}>
          <TiHome
            size={26}
            className={location.pathname === "/" ? activeColor : idleColor}
          />
          <span
            className={
              location.pathname === "/" ? activeText : idleText
            }
          >
            Home
          </span>
        </AnimatedIcon>
      </Link>

    
      <Link to="/shop" className="flex flex-col items-center">
        <AnimatedIcon isActive={location.pathname === "/shop"}>
          <FaShoppingCart
            size={23}
            className={location.pathname === "/shop" ? activeColor : idleColor}
          />
        </AnimatedIcon>
        <span
          className={
            location.pathname === "/shop" ? activeText : idleText
          }
        >
          Shop
        </span>
      </Link>

      <Link to="/wishlist" className="flex flex-col items-center relative">
        <AnimatedIcon isActive={location.pathname === "/wishlist"}>
          <FaHeart
            size={23}
            className={
              location.pathname === "/wishlist" ? activeColor : idleColor
            }
          />
        </AnimatedIcon>

        {isLoggedIn && wishlist.length > 0 && (
          <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-4 h-4 rounded-full flex items-center justify-center">
            {wishlist.length}
          </span>
        )}

        <span
          className={
            location.pathname === "/wishlist" ? activeText : idleText
          }
        >
          Wish
        </span>
      </Link>

   
      <Link to="/cart" className="relative flex flex-col items-center">
        <AnimatedIcon isActive={location.pathname === "/cart"}>
          <HiShoppingBag
            size={23}
            className={
              location.pathname === "/cart" ? activeColor : idleColor
            }
          />
        </AnimatedIcon>

        {isLoggedIn && cart.length > 0 && (
          <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-4 h-4 rounded-full flex items-center justify-center">
            {cart.length}
          </span>
        )}

        <span
          className={
            location.pathname === "/cart" ? activeText : idleText
          }
        >
          Cart
        </span>
      </Link>
    </motion.div>
  );
};

export default BottomBar;
