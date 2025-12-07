import React, { useContext } from "react";
import { FaCartShopping } from "react-icons/fa6";
import CartContext from "../Context/CartProvider";
import { Link, useNavigate } from "react-router-dom";
import { MdKeyboardArrowLeft, MdDelete } from "react-icons/md";
import { motion } from "framer-motion";

const Cart = ({ isLoggedIn, openLogin }) => {
  const { cart, removeFromCart, updateQty, total } = useContext(CartContext);
  const navigate = useNavigate();

  return (
    <div className="max-w-6xl mx-auto p-4 mt-12 relative">
      <div className="flex items-center gap-2 text-3xl justify-center mt-4">
        Shopping Cart <FaCartShopping />
      </div>

      <div className="mt-9">
        {!isLoggedIn ? (
          <div className="text-center">
            <p className="text-lg">Please login to view your Cart..</p>
            <div className="text-md underline flex items-center justify-center mt-2">
              <MdKeyboardArrowLeft size={22} />
              <button onClick={openLogin}>Go to Login..?</button>
            </div>
          </div>
        ) : cart.length === 0 ? (
          <div className="text-center">
            <p className="text-xl">No item’s in Cart..</p>
            <div className="text-md underline flex items-center justify-center mt-2">
              <MdKeyboardArrowLeft size={22} />
              <Link to={"/shop"}>Go to Shopping..?</Link>
            </div>
          </div>
        ) : (
          <>
       
            <div className="hidden md:block overflow-x-auto max-h-[500px] scrollbar-custom">
              <table className="w-full border border-gray-300 rounded-lg shadow">
                <thead className="bg-gray-800 text-white">
                  <tr>
                    <th className="py-3 px-4 text-left">Product</th>
                    <th className="py-3 px-4 text-left">Price</th>
                    <th className="py-3 px-4 text-left">Quantity</th>
                    <th className="py-3 px-4 text-left">Subtotal</th>
                    <th className="py-3 px-4 text-left">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-300">
                  {cart.map((data) => (
                    <tr key={data.id} className="hover:bg-gray-100 transition">
                      <td className="py-3 px-4">
                        <img
                          src={data.image}
                          alt=""
                          className="h-22 w-22 rounded-lg"
                        />
                      </td>
                      <td className="py-3 px-4">${data.price}</td>
                      <td className="py-3 px-4">
                        <input
                          type="number"
                          value={data.qty}
                          onChange={(e) => {
                            const newQty =
                              e.target.value === ""
                                ? 1
                                : Number(e.target.value);
                            updateQty(data.id, newQty);
                          }}
                          className="w-20 border rounded px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-400"
                        />
                      </td>
                      <td className="py-3 px-4">${data.qty * data.price}</td>
                      <td className="py-3 px-4">
                        <button
                          onClick={() => removeFromCart(data.id)}
                          className="flex items-center justify-center cursor-pointer h-9 w-9 rounded-full hover:bg-red-100 transition"
                        >
                          <MdDelete className="text-red-600" size={24} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

        
         
<div className="md:hidden grid grid-cols-1 gap-4 mt-4">
  {cart.map((data, index) => (
    <motion.div
      key={data.id}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.3 }}
      transition={{ duration: 0.3, delay: index * 0.03 }}
      className="flex items-center gap-4 bg-white p-4 rounded-2xl shadow-md hover:shadow-lg transition"
    >
      {/* Product Image */}
      <img
        src={data.image}
        alt={data.name}
        className="w-24 h-24 object-cover rounded-2xl"
      />

    
      <div className="flex-1 flex flex-col gap-1">
        <h2 className="font-semibold text-gray-800">{data.name}</h2>
        <p className="text-orange-600 font-semibold">${data.price}</p>
        <p className="line-through text-gray-400 text-sm">${data.old_price}</p>
        <div className="flex items-center gap-2 mt-2">
          <input
            type="number"
            value={data.qty}
            onChange={(e) => {
              const newQty = e.target.value === "" ? 1 : Number(e.target.value);
              updateQty(data.id, newQty);
            }}
            className="w-20 border rounded px-2 py-1 focus:outline-none focus:ring-2 focus:ring-orange-400"
          />
     
        </div>
      </div>

   
      <button
        onClick={() => removeFromCart(data.id)}
        className="text-red-500 hover:text-red-600 transition"
      >
        <MdDelete size={24} />
      </button>
    </motion.div>
  ))}
</div>


            <div className="text-end font-semibold text-lg mt-4">
              <span>Total: ${total.toFixed(2)}</span>
            </div>
            <div className="text-end mt-4">
              <button
                onClick={() => navigate("/checkout")}
                className="bg-green-500 text-white md:px-5 md:py-2 px-3 py-1 rounded hover:bg-green-700 transition"
              >
                Checkout
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Cart;
