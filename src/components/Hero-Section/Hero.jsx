import React, { useState } from "react";
import { FaCircleArrowRight } from "react-icons/fa6";
import { heroData } from "../../assets/data/ProductData";
import ShoeCard from "../ShoeCard";
import img from "../../assets/images/hero-shoe.png";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const Hero = () => {
  const [bigShoeImg, setBigShoeImg] = useState(img);

  return (
    <div className="relative w-full">
      <div className="flex flex-col md:flex-row justify-between relative h-screen items-center mx-auto max-w-5xl">
        <div className="flex flex-col gap-5 z-10 mt-28 p-4">
          <span className="text-orange-600">Our Summer Collections</span>

          <p className="text-6xl font-bold leading-18">
            The New Arrival <br />
            <span className="text-orange-600">Nike</span> Shoes
          </p>

          <p className="text-gray-500 md:text-sm md:leading-6 leading-6">
            Discover Stylish Nike arrivals, quality <br />
            comfort, and innovation for your active life
          </p>

          <Link
            to={"/shop"}
            className="bg-orange-600 py-2 text-white rounded-full w-38 flex items-center justify-center gap-3 mt-7"
          >
            Shop Now
            <FaCircleArrowRight />
          </Link>

          <div className="flex items-center gap-8 leading-2.5 md:mt-4 mt-9 mx-auto md:mx-0">
            <div>
              <span className="text-3xl font-semibold">1k+</span> <br />
              <span className="text-gray-500 text-xs">Brands</span>
            </div>
            <div>
              <span className="text-3xl font-semibold">500+</span> <br />
              <span className="text-gray-500 text-xs">Shops</span>
            </div>
            <div>
              <span className="text-3xl font-semibold">250k+</span> <br />
              <span className="text-gray-500 text-xs">Customers</span>
            </div>
          </div>
        </div>

        <div
          className="relative flex-1 flex justify-center items-center bg-cover bg-center 
             min-h-[300px] sm:min-h-[400px] md:min-h-[500px] lg:min-h-screen w-full"
          style={{ backgroundImage: "url('collection-background.svg')" }}
        >
          <img
            src={bigShoeImg}
            alt=""
            className="z-10 object-contain 
               w-[250px] sm:w-[320px] md:w-[420px] lg:w-[480px] mb-8"
          />

          
          <div
            className="flex gap-4 sm:gap-6 
               absolute -bottom-6 sm:-bottom-8 
               left-1/2 -translate-x-1/2"
          >
            {heroData.map((shoe) => (
              <motion.div
                key={shoe.id}
                initial={{ opacity: 0, y: 40, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: false, amount: 0.2 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
              >
                <ShoeCard
                  imgURL={shoe.thumbnail}
                  changeBigShoeImage={() => setBigShoeImg(shoe.thumbnail)}
                  bigShoeImg={bigShoeImg}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
