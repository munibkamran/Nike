import React, { useState } from "react";
import Home from "./components/Home";
import BottomBar from "./components/BottomBar/BottomBar";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Footer from "./components/Footer/Footer";
import Navbar from "./components/Header/Navbar";
import Shop from "./components/Shop/Shop";
import Cart from "./components/Cart/Cart";
import OurStock from "./components/OurStock/OurStock";
import Contact from "./components/Contact/Contact";
import Details from "./components/Product_Detail/Details";
import Login from "./components/auth/Login";
import SignUp from "./components/auth/SignUp";
import toast, { Toaster } from "react-hot-toast";
import Wishlist from "./components/Wishlist.jsx/WishList";
import ForgotPassw from "./components/auth/forgot-passw/ForgotPassw";
import ResetPassw from "./components/auth/Resetpassw/ResetPassw";
import Checkout from "./components/Checkout/Checkout";
import OrderSuccess from "./components/OrderSuccess/OrderSuccess";
import ScrollToTop from "./components/ScrollToTop";
import AnimatedIcon from "./components/Animated/AnimatedIcon";
import { AnimatePresence } from "framer-motion";


const App = () => {
  const [showLogin, setShowLogin] = useState(false);
  const [showSignUp, setShowSignUp] = useState(false);
  const [showForgot, setShowForgot] = useState(false)
  const [showReset, setShowReset] = useState(false)

const [isLoggedIn, setIsLoggedIn] = useState(
  localStorage.getItem("loggedIn") === "true"
);

const handleLogout = () => {
  localStorage.removeItem("loggedIn");
  setIsLoggedIn(false);
  toast.success("Logged out successfully!");
};

  return (
    <>
      <Toaster/>
      <Router>
        <ScrollToTop/>
        <Navbar setShowLogin={setShowLogin} isLoggedIn={isLoggedIn}  handleLogout={handleLogout}/>
        <AnimatePresence mode="wait">
          <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop isLoggedIn={isLoggedIn} openLogin={() => setShowLogin(true)}/>} />
          <Route path="/cart" element={<Cart isLoggedIn={isLoggedIn} openLogin={()=> setShowLogin(true)}/>} />
          <Route path="/wishlist" element={<Wishlist isLoggedIn={isLoggedIn} openLogin={()=> setShowLogin(true)}/>}/>
          <Route path="/ourstock" element={<OurStock isLoggedIn={isLoggedIn}  openLogin={() => setShowLogin(true)} />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/checkout" element={<Checkout/>}/>
          <Route path="/order-success" element={<OrderSuccess/>}/>
          <Route path="/detail/:id" element={<Details isLoggedIn={isLoggedIn} openLogin={() => setShowLogin(true)}/>} />
        </Routes>
        </AnimatePresence>
        {showLogin && (
          <Login
            close={() => setShowLogin(false)}
            openSignup={() => {
              setShowLogin(false);
              setShowSignUp(true);
            }}
            openForgot={()=> setShowForgot(true)}
            setIsLoggedIn={setIsLoggedIn}
          />
        )}

        {showSignUp && (
          <SignUp
            close={() => setShowSignUp(false)}
            openLogin={() => {
              setShowSignUp(false);
              setShowLogin(true);
            }}
          />
        )}

        {
          showForgot && (
            <ForgotPassw
            close={()=> setShowForgot(false)}
            openForgot={()=> {
              setShowForgot(false)
              setShowReset(true)
            }}
             openReset={()=> {
              setShowForgot(false)
              setShowReset(true)
            }}
            />
          )
        }

         {
          showReset && (
            <ResetPassw
            close={()=> setShowReset(false)}
            openLogin={()=>setShowLogin(true)}
            />
          )
        }

        <AnimatedIcon/>
        <BottomBar isLoggedIn={isLoggedIn}/>
        <Footer />
      </Router>
    </>
  );
};

export default App;
