import React, { useContext } from "react";
import { useParams } from "react-router-dom";
import { AllShopPrd } from "../../assets/data/ProductData";
import { TiStar } from "react-icons/ti";
import CartContext from "../Context/CartProvider";
import toast, { Toaster } from "react-hot-toast";

const Details = ({isLoggedIn, openLogin}) => {
  const { addToCart } = useContext(CartContext);
  const { id } = useParams();

  const product = AllShopPrd.find((item) => item.id === Number(id));

  return (
    <>
      
      <div className="max-w-6xl mx-auto px-4 py-20">
   
        <h1 className="text-2xl md:text-3xl font-semibold text-center">
          {product.name}
        </h1>

   
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-10 items-start">

          <div className="w-full bg-white p-4 rounded-xl shadow-sm flex justify-center">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full max-h-96 object-contain rounded-xl"
            />
          </div>

     
          <div className="flex flex-col gap-4">
            <div>
              <span className="text-3xl font-bold text-gray-900">
                ${product.price}
              </span>
              <span className="text-gray-400 line-through ml-3">
                ${product.old_price}
              </span>
            </div>

            <div className="flex items-center">
              <TiStar size={22} className="text-orange-600" />
              <span className="text-gray-600 ml-1">{product.rating}</span>
            </div>

            <p className=" leading-relaxed text-[15px]">
              Experience next-level comfort and performance with Nike’s latest
              athletic shoes. Built with lightweight materials, responsive
              cushioning, and superior traction, these shoes offer unmatched
              support whether you're running, walking, or hitting the gym. The
              sleek modern design blends sports and lifestyle perfectly.
            </p>

            <button
              onClick={() => {
                 if(!isLoggedIn){
                    openLogin()
                    return
                 }
                 addToCart(product)
                  }}
              className="mt-4 bg-orange-600 text-white px-6 py-3 rounded-lg cursor-pointer text-lg font-medium hover:bg-orange-700 transition"
            >
              Add to Bag
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Details;
