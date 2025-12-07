import React, { useContext, useState } from "react";
import { AllShopPrd } from "../../assets/data/ProductData";
import { TiStar } from "react-icons/ti";
import { Link } from "react-router-dom";
import CartContext from "../Context/CartProvider";
import { useWishlist } from "../Context/WishlistContext";
import { IoMdCloseCircle } from "react-icons/io";
import toast from "react-hot-toast";
import { FaArrowRight, FaChevronRight, FaRegHeart } from "react-icons/fa";
import { CiSearch } from "react-icons/ci";
import { BsSliders } from "react-icons/bs";
import { motion } from "framer-motion";

const Shop = ({ isLoggedIn, openLogin }) => {
  const { addToCart } = useContext(CartContext);
  const { addToWishlist } = useWishlist();
  const [searchText, setSearchText] = useState("");
  const [showFilter, setShowFilter] = useState(false);
  const [priceRange, setPriceRange] = useState("");
  const [clickedHearts, setClickedHearts] = useState([]);

  const filteredProducts = AllShopPrd.filter((item) =>
    item.name.toLowerCase().includes(searchText.toLowerCase())
  ).filter((item) => {
    if (!priceRange) return true;
    if (priceRange === "0-50") return item.price <= 50;
    if (priceRange === "51-100") return item.price > 50 && item.price <= 100;
    if (priceRange === "101-200") return item.price > 100 && item.price <= 200;
    if (priceRange === "200+") return item.price > 200;
    return true;
  });

  return (
    <div className="mx-auto max-w-5xl p-4 md:mt-22 mt-22">
      <span className="text-5xl font-semibold hidden md:block heading-font text-center">
        Premium <span className="text-orange-600 heading-font">Shoe</span> Collection's.
      </span>

   
      <div className="flex items-center justify-between md:justify-around w-full mt-12 p-2">
        <div className="bg-gray-200 rounded-xl p-2 flex items-center gap-3 w-3/3 md:w-1/2">
          <CiSearch size={22} className="text-gray-600" />
          <input
            onChange={(e) => setSearchText(e.target.value)}
            type="text"
            value={searchText}
            placeholder="Search Products.."
            className="w-full outline-0 text-gray-700 bg-transparent"
          />
        </div>

        <div
          onClick={() => setShowFilter(!showFilter)}
          className="ml-3 bg-gray-200 p-2 rounded-xl active:scale-95 cursor-pointer md:p-3"
        >
          <BsSliders className="text-gray-700" size={22} />
        </div>

      
        {showFilter && (
          <div className="absolute top-16 right-4 bg-white text-black shadow-lg p-4 rounded-3xl w-48 z-50">
            <h4 className="font-semibold mb-2">
              Filter by Price
              <IoMdCloseCircle
                size={22}
                onClick={() => setShowFilter(false)}
                className="absolute right-0 top-3 text-red-500 cursor-pointer"
              />
            </h4>
            <div className="flex flex-col gap-2">
              <button onClick={() => setPriceRange("0-50")} className="hover:bg-gray-100 p-1 rounded">
                $0 - $50
              </button>
              <button onClick={() => setPriceRange("51-100")} className="hover:bg-gray-100 p-1 rounded">
                $51 - $100
              </button>
              <button onClick={() => setPriceRange("101-200")} className="hover:bg-gray-100 p-1 rounded">
                $101 - $200
              </button>
              <button onClick={() => setPriceRange("200+")} className="hover:bg-gray-100 p-1 rounded">
                $200+
              </button>
              <button onClick={() => setPriceRange("")} className="text-red-500 hover:bg-gray-100 p-1 rounded mt-2">
                Clear Filter
              </button>
            </div>
          </div>
        )}
      </div>

     
      <div className="grid grid-cols-2 md:grid-cols-4 p-2 mt-9 gap-8">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((item) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.9, y: 40 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="rounded-2xl shadow-md flex flex-col items-center gap-2 py-2 w-40 md:w-48 mt-6 relative"
            >
              <img src={item.image} className="h-34 w-30 md:h-38 md:w-40 object-contain rounded-2xl" />

           
              <button
                onClick={() => {
                  if (!isLoggedIn) return openLogin();
                  addToWishlist(item);
                  setClickedHearts((prev) => [...prev, item.id]);
                }}
                className="absolute top-2 right-2 bg-white rounded-full p-1 shadow-md hover:scale-110 transition"
              >
                <FaRegHeart color={clickedHearts.includes(item.id) ? "red" : "gray"} />
              </button>

           
              <div className="flex flex-col gap-1 mt-2">
                <div className="flex items-center">
                  <TiStar size={19} className="text-orange-600" />
                  <span className="text-gray-500">{item.rating}</span>
                </div>
                <span>{item.name}</span>
                <div className="flex gap-2">
                  <span className="text-orange-600 md:text-sm text-base">${item.price}</span>
                  <span className="line-through text-gray-500 md:text-sm text-base">${item.old_price}</span>
                </div>
              </div>

          
              <div className="flex gap-2 mt-2">
                <button
                  onClick={() => {
                    if (!isLoggedIn) return openLogin();
                    addToCart(item);
                  }}
                  className="rounded-md bg-orange-600 hover:bg-orange-700 transition-all text-white p-1 md:text-sm text-xs whitespace-nowrap"
                >
                  Add to Bag
                </button>

                <Link
                  to={`/detail/${item.id}`}
                  className="text-gray-500 bg-gray-100 rounded-md md:text-sm text-xs p-1 whitespace-nowrap"
                >
                  View Details
                </Link>
              </div>
            </motion.div>
          ))
        ) : (
          <div className="w-full flex justify-center">
            <p className="text-gray-500 text-sm">Product not found..</p>
          </div>
        )}
      </div>

   
      <div className="md:flex justify-center mt-7 hidden">
        <Link to={"/ourstock"} className="flex items-center gap-1 text-lg underline">
          Next <FaArrowRight />
        </Link>
      </div>

      <Link
        to={"/ourstock"}
        className="fixed bottom-20 md:hidden right-4 bg-orange-600 text-white w-12 h-12 rounded-full flex items-center justify-center shadow-lg cursor-pointer"
      >
        <FaChevronRight />
      </Link>

      <hr className="text-gray-400 mt-16" />
    </div>
  );
};

export default Shop;
