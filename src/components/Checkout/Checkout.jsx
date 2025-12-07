import React, { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import CartContext from "../Context/CartProvider";

const Checkout = () => {
  const { cart, total, setCart } = useContext(CartContext);
  const navigate = useNavigate();
  const [loading, setloading] = useState(false)

  const [form, setForm] = useState({
    name: "",
    phone: "",
    address: "",
    email: "",
    payment: "COD",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handlePlaceOrder = () => {
    if (cart.length === 0) return alert("Cart is empty!");
    if (!form.name || !form.address || !form.phone || !form.email)
      return alert("Please fill all fields!");

    const order = {
      items: cart,
      user: form,
      total,
      date: new Date().toISOString(),
    };

    const orders = JSON.parse(localStorage.getItem("orders")) || [];
    orders.push(order);
    localStorage.setItem("orders", JSON.stringify(orders));

    setCart([]);
    localStorage.removeItem("cart");
    navigate('/order-success')
  
  };

  return (
    <div className="max-w-3xl mx-auto p-4 mt-12">
      <h2 className="text-2xl font-semibold mb-4">Checkout</h2>
      <div className="flex flex-col gap-4">
        <input
          type="text"
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={handleChange}
          className="border px-3 py-2 rounded outline-none"
        />
        <input
          type="text"
          name="phone"
          placeholder="Phone"
          value={form.phone}
          onChange={handleChange}
          className="border px-3 py-2 rounded outline-none"
        />
        <input
          type="text"
          name="address"
          placeholder="Address"
          value={form.address}
          onChange={handleChange}
          className="border px-3 py-2 rounded outline-none"
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          className="border px-3 py-2 rounded outline-none"
        />
        <select
          name="payment"
          value={form.payment}
          onChange={handleChange}
          className="border px-3 py-2 rounded outline-none"
        >
          <option value="COD">Cash on Delivery</option>
          <option value="Card">Card / UPI</option>
        </select>
      </div>

      <div className="text-right mt-4 font-semibold">
        Total: ${total.toFixed(2)}
      </div>
      <div className="text-right mt-2">
        <button
          onClick={handlePlaceOrder}
           className={`w-full bg-orange-600 text-white py-2 rounded-lg mb-3
            transition-all duration-300
            ${loading ? "opacity-60 cursor-not-allowed" : "hover:opacity-90"}
          `}
        >
          {loading ? "Place Order..." : "Place Order"}
        </button>
      </div>
    </div>
  );
};

export default Checkout;
