import React, { useState } from "react";
import toast from "react-hot-toast";
import { IoEyeOutline } from "react-icons/io5";
import { FaRegEyeSlash } from "react-icons/fa";
const ResetPassw = ({ close, openLogin }) => {
  const [pass, setPass] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [show, setShow] = useState(false);
  const email = localStorage.getItem("resetEmail");

  const handleReset = () => {
    setError("");

    if (pass.trim() === "" || confirm.trim() === "") {
      setError("Password Required!");
      return;
    }

    if (pass !== confirm) {
      setError("Passwords do not match!");
      return;
    }

    const users = JSON.parse(localStorage.getItem("users")) || [];
    const updated = users.map((u) =>
      u.email === email ? { ...u, password: pass } : u
    );

    localStorage.setItem("users", JSON.stringify(updated));
    localStorage.removeItem("resetEmail");

    toast.success("Password Changed!");

    setTimeout(() => {
      close();
      openLogin();
    }, 700);
  };

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      close();
    }
  };

  return (
    <div
      onClick={handleBackdropClick}
      className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
    >
      <form
        onClick={(e) => e.stopPropagation()}
        onSubmit={(e) => e.preventDefault()}
        className="bg-white p-6 rounded-xl shadow-xl w-80"
      >
  
<div className="relative mb-3">
  <input
    onChange={(e) => setPass(e.target.value)}
    value={pass}
    type={show ? "text" : "password"}
    placeholder="Password"
    className="w-full p-2 border border-gray-400 rounded-lg outline-none"
  />
  <span
    onClick={() => setShow(!show)}
    className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-gray-500"
  >
    {show ? <IoEyeOutline size={18} /> : <FaRegEyeSlash size={18} />}
  </span>
</div>


<div className="relative mb-3">
  <input
    onChange={(e) => setConfirm(e.target.value)}
    value={confirm}
    type={show ? "text" : "password"}
    placeholder="Confirm Password"
    className="w-full p-2 border border-gray-400 rounded-lg outline-none"
  />
  <span
    onClick={() => setShow(!show)}
    className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-gray-500"
  >
    {show ? <IoEyeOutline size={18} /> : <FaRegEyeSlash size={18} />}
  </span>
</div>

        {error && <p className="text-orange-400 text-sm mb-2">{error}</p>}

        <button
          type="button"
          onClick={handleReset}
          className="w-full bg-orange-600 text-white py-2 rounded-lg mb-3"
        >
          Reset Password
        </button>
      </form>
    </div>
  );
};

export default ResetPassw;
