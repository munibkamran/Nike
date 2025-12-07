import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { CheckCircle } from "lucide-react";


export default function OrderSuccess() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50 p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4 }}
        className="bg-white shadow-xl rounded-2xl max-w-lg w-full p-8 text-center"
      >
        <CheckCircle className="w-16 h-16 mx-auto text-green-500 mb-4" />
        <h2 className="text-3xl font-bold mb-3">Order Placed Successfully!</h2>
        <p className="text-gray-600 mb-6">
          Thank you for your purchase. Your order has been placed.
        </p>

        <Link
          to="/"
          className="inline-block bg-blue-600 text-white px-4 py-2 rounded-xl text-lg font-medium hover:bg-blue-700 transition shadow-sm"
        >
          Back to Home
        </Link>
      </motion.div>
    </div>
  );
}
