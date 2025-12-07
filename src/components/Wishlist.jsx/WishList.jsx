import { useContext } from "react";
import { WishlistContext } from "../Context/WishlistContext";
import { FaTrash } from "react-icons/fa";
import { MdKeyboardArrowLeft } from "react-icons/md";
import { Link } from "react-router-dom";
import { FaCartShopping } from "react-icons/fa6";
import CartContext from "../Context/CartProvider";
import { motion } from "framer-motion";

const Wishlist = ({ isLoggedIn, openLogin }) => {
  const { wishlist, removeFromWishlist } = useContext(WishlistContext);
  const { addToCart } = useContext(CartContext);

  return (
    <div className="p-4 mt-14">
      <div className="flex items-center gap-2 text-3xl justify-center mt-4">
        Wishlist <FaCartShopping />
      </div>

      {!isLoggedIn ? (
        <div className="text-center mt-9">
          <p className="text-lg">Please login to view your Wishlist..</p>

          <div className="text-md underline flex items-center justify-center mt-2">
            <MdKeyboardArrowLeft size={22} />
            <button onClick={openLogin}>Go to Login..?</button>
          </div>
        </div>
      ) : wishlist.length === 0 ? (
        <div className="text-center mt-9">
          <p className="text-xl">No item’s in Wishlist..</p>

          <div className="text-md underline flex items-center justify-center mt-2">
            <MdKeyboardArrowLeft size={22} />
            <Link to={"/shop"}>Go to Shopping..?</Link>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 mt-9">
          {wishlist.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.3 }}
              transition={{ duration: 0.3, delay: index * 0.03 }} // jaldi animation ke liye delay kam kiya
              className="flex items-center gap-4 bg-white p-3 rounded-lg shadow"
            >
              <img
                src={item.image}
                alt={item.name}
                className="w-20 h-20 object-cover rounded"
              />

              <div className="flex-1">
                <h2 className="font-semibold">{item.name}</h2>

                <p className="text-gray-600 text-sm">${item.price}</p>

                <p className="line-through text-gray-600 text-sm">
                  ${item.old_price}
                </p>

                <button
                  onClick={() => addToCart(item)}
                  className="mt-2 bg-gray-200 text-gray-600 px-3 py-1 rounded-full text-sm"
                >
                  Add to Bag
                </button>
              </div>

              <button
                onClick={() => removeFromWishlist(item.id)}
                className="text-red-500"
              >
                <FaTrash size={20} />
              </button>
            </motion.div>
          ))}
        </div>
      )}

      <div className="bg-gray-400 h-[1px] mx-auto mt-8 mb-14"></div>
    </div>
  );
};

export default Wishlist;
