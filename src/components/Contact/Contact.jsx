import { Toaster } from "react-hot-toast";
import toast from "react-hot-toast";
import { IoIosSend } from "react-icons/io";
import { useForm, ValidationError } from "@formspree/react";

export default function ContactForm() {
  const [state, handleSubmit] = useForm("xdkqdqwg");

  
  if (state.succeeded) {
    toast.success("Message sent successfully!");
  }

  return (
    <>
      <Toaster position="top-center" reverseOrder={false} />

      <div className="min-h-screen flex items-center justify-center bg-gray-100 p-6">
        <div className="bg-white w-full max-w-2xl p-8 rounded-2xl shadow-lg mt-14">
          <h2 className="text-3xl font-semibold text-center mb-6">
            Contact <span className="text-orange-600">Us</span>
          </h2>

      
          {state.succeeded ? (
            <p className="text-green-600 text-center text-xl font-medium">
              Thanks for contacting us! We will get back to you soon.
            </p>
          ) : (
         
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
         
              <label htmlFor="email" className="font-medium">
                Email Address
              </label>
              <input
                id="email"
                type="email"
                name="email"
                required
                placeholder="Your email"
                className="border border-gray-300 p-3 rounded-lg outline-none focus:ring-2 focus:ring-orange-600"
              />
              <ValidationError
                prefix="Email"
                field="email"
                errors={state.errors}
                className="text-red-500 text-sm"
              />

            
              <label htmlFor="message" className="font-medium">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                required
                placeholder="Write your message..."
                rows="5"
                className="border border-gray-300 p-3 rounded-lg outline-none focus:ring-2 focus:ring-orange-600 resize-none"
              ></textarea>
              <ValidationError
                prefix="Message"
                field="message"
                errors={state.errors}
                className="text-red-500 text-sm"
              />

              <button
                type="submit"
                disabled={state.submitting}
                className={`w-full flex items-center justify-center gap-2 bg-orange-600 text-white py-3 rounded-lg transition-all duration-300
              ${state.submitting ? "opacity-50 cursor-not-allowed" : "hover:bg-orange-700"}`}
              >
                {state.submitting ? "Sending..." : "Send Message"}
                <IoIosSend size={22} />
              </button>
            </form>
          )}
        </div>
      </div>
    </>
  );
}
