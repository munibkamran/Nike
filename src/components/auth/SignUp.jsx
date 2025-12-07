import React, { useState } from "react";
import toast, { Toaster } from "react-hot-toast";
import { IoEyeOutline } from "react-icons/io5";
import { FaRegEyeSlash } from "react-icons/fa";
const SignUp = ({ close, openLogin }) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [show, setShow] = useState(false);

  const handleSignUp = () => {
    if (!name.trim() || !email.trim() || !password.trim()) {
      setError("Please fill all fields!");
      return;
    }

    const simpleStrongPassword = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/;

    if (!simpleStrongPassword.test(password.trim())) {
      setError(
        "Password must be at least 8 characters and include at least 1 letter and 1 number!"
      );
      return;
    }

    setError("");

    let existingUsers = [];

    try {
      const data = JSON.parse(localStorage.getItem("users")); // <-- FIXED
      if (Array.isArray(data)) {
        existingUsers = data;
      }
    } catch (e) {
      existingUsers = [];
    }

    const newUser = {
      name: name.trim(),
      email: email.trim(),
      password: password.trim(),
    };

    existingUsers.push(newUser);

    localStorage.setItem("users", JSON.stringify(existingUsers)); // <-- FIXED



    setName("");
    setEmail("");
    setPassword("");
    setLoading(true);

    setTimeout(() => {
      toast.success("Account Created Successfully!");
    }, 800); // <-- Toast delay

    setTimeout(() => {
      openLogin();
      setLoading(false);
    }, 1700); // <-- Go to login after toast
  };

  return (
    <>
      <div onClick={()=>close(true)} className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
        <form
        onClick={(e) => e.stopPropagation()}
          onSubmit={(e) => {
            e.preventDefault();
            handleSignUp();
          }}
          className="bg-white p-6 rounded-xl shadow-xl w-80"
        >
          <h3 className="text-xl font-semibold mb-4 text-center text-gray-900">Sign Up</h3>

          <input
            type="text"
            placeholder="Full Name"
            className="w-full p-2 mb-3 border border-gray-400 outline-none rounded-lg text-gray-900"
            value={name}
            onChange={(e) => {
              const val = e.target.value;
              if (val.startsWith(" ")) return;
              setName(val);
            }}
          />

          <input
            type="email"
            placeholder="Email"
            className="w-full p-2 mb-3 border border-gray-400 outline-none rounded-lg text-gray-900"
            value={email}
            onChange={(e) => {
              const val = e.target.value;
              if (val.startsWith(" ")) return;
              setEmail(val);
            }}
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

          <p className="text-red-500 text-sm text-center">{error}</p>

          <button
            disabled={loading}
            // onClick={handleSignUp}
            className={`w-full bg-orange-600 text-white py-2 rounded-lg mb-3
    transition-all duration-300
    ${loading ? "opacity-60 cursor-not-allowed" : "hover:opacity-90"}
  `}
          >
            {loading ? "Creating Account..." : "Create Account"}
          </button>

          <p className="text-center text-sm text-gray-900">
            Already have an account?{" "}
            <span
              onClick={openLogin}
              className="text-blue-600 cursor-pointer underline"
            >
              Sign in
            </span>
          </p>
        </form>
      </div>
    </>
  );
};

export default SignUp;
