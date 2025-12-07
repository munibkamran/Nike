import { useState } from "react";
import toast, { Toaster } from "react-hot-toast";

const ForgotPassw = ({ close, openReset }) => {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = () => {
    const users = JSON.parse(localStorage.getItem("users")) || [];
    const cleanEmail = email.trim().toLowerCase();

  
    setError("");

 
    if (!cleanEmail) {
      setError("Email Required..!");
      return false;
    }

    const userExist = users.find(
      (u) => u.email.trim().toLowerCase() === cleanEmail
    );

  
    if (!userExist) {
      toast.error("Email not found!");
      return false;
    }

   
    setLoading(true);
    localStorage.setItem("resetEmail", cleanEmail);

    setTimeout(() => {
      openReset();
      close();
      setLoading(false);
    }, 1900);

    return true;
  };

  return (
    <div
      onClick={() => close(true)}
      className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
    >
      <form
        className="bg-white p-6 rounded-xl shadow-xl w-80"
        onClick={(e) => e.stopPropagation()}
        onSubmit={(e) => e.preventDefault()}
      >
        <h2 className="text-xl font-semibold mb-4 text-center text-gray-900">
          Forgot Password?
        </h2>

        <div className="flex flex-col">
          <input
            className="text-gray-900 w-full p-2 mb-2 border border-gray-400 rounded-lg outline-none"
            value={email}
            type="email"
            placeholder="Enter your email"
            onChange={(e) => {
              setEmail(e.target.value);
              setError("");
            }}
          />

         
          {error && <p className="text-orange-400 text-sm mb-2">{error}</p>}

          <button
            className={`mt-1 w-full bg-orange-600 text-white py-2 rounded-lg
            transition-all duration-300
            ${loading ? "opacity-60 cursor-not-allowed" : "hover:opacity-90"}`}
            type="button"
            onClick={handleSubmit}
          >
            {loading ? "Wait..." : "Next"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default ForgotPassw;
