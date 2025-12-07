import React, { useState } from "react";
import toast, { Toaster } from "react-hot-toast";
import { IoEyeOutline } from "react-icons/io5";
import { FaRegEyeSlash } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
const Login = ({ close, openSignup, setIsLoggedIn, openForgot }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [show, setShow] = useState(false);
  const navigate = useNavigate()


const handleLogin = () => {
  if (!email.trim() || !password.trim()) {
    setError("Please fill all fields!");
    return;
  }

  const storedUsers = localStorage.getItem("users");
  let users = [];

  if (storedUsers) {
    try {
      const parsed = JSON.parse(storedUsers);
      if (Array.isArray(parsed)) {
        users = parsed;
      }
    } catch (error) {
      users = [];
    }
  }

  const existingUser = users.find(
    (u) => u.email === email.trim() && u.password === password.trim()
  );

  if (!existingUser) {
    setError("Invalid email or password!");
    toast.error("User doesn't exist")
    return;
  }
  

  setError("");
 setLoading(true);
setIsLoggedIn(true);
localStorage.setItem("loggedIn", "true");

setTimeout(() => {
  setLoading(false);
  close();
}, 2000);
toast.success(`LoggedIn, ${existingUser.name}!`, { duration: 2000 });
};




  return (
    <div onClick={()=>close(true)} className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <form
      onClick={(e) => e.stopPropagation()}
        onSubmit={(e) => {
          e.preventDefault();
          handleLogin();
        }}
        className="bg-white p-6 rounded-xl shadow-xl w-80"
      >
        <h3 className="text-xl font-semibold mb-4 text-center text-gray-900">Sign In</h3>

        <input
          type="email"
          placeholder="Email"
          className="w-full p-2 mb-3 border border-gray-400 outline-none rounded-lg text-gray-900"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <div className="relative">
          <input
            type={show ? "text" : "password"}
            placeholder="Password"
            className="flex items-center w-full p-2 mb-4 border border-gray-400 outline-none rounded-lg text-gray-900"
            value={password}
            onChange={(e) => {
              const val = e.target.value;
              if (val.startsWith(" ")) return;
              setPassword(val);
            }}
          />

          <span
            onClick={() => setShow(!show)}
            className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-gray-500"
          >
            {show ? <IoEyeOutline size={18} /> : <FaRegEyeSlash size={18} />}
          </span>
        </div>
        <div className="flex items-center justify-between">
          <p className="text-red-500 text-sm">{error}</p>
          <button onClick={()=>{openForgot(), close()}} className="text-sm text-blue-600 underline mb-1.5 cursor-pointer">Forgot password?</button>
        </div>

        <button
          disabled={loading}
          type="submit"
      
          className={`w-full bg-orange-600 text-white py-2 rounded-lg mb-3
            transition-all duration-300
            ${loading ? "opacity-60 cursor-not-allowed" : "hover:opacity-90"}
          `}
        >
          {loading ? "Logging in..." : "Login"}
        </button>

        <p className="text-center text-sm text-gray-900">
          Don't have an account?{" "}
          <span
            onClick={openSignup}
            className="text-blue-600 cursor-pointer underline"
          >
            Sign Up
          </span>
        </p>
      </form>
    </div>
  );
};

export default Login;
