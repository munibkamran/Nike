import React from "react";
import img from '../../assets/images/shoe8.svg'
import arrowIcon from '../../assets/icons/arrow-right.svg'
const SQualitySection = () => {
 
  return (
    <div className="max-w-5xl mx-auto p-4 md:mt-24 mt-9">
     <div className="flex md:flex-row flex-col justify-between p-2 items-center gap-6">
       
      <div className="flex flex-col">
        <p className="text-4xl font-semibold leading-12">
          We Provide You
          <span className="text-orange-600 md:inline-block ml-2">Super</span>
          <br />
          <span className="text-orange-600">Quality</span> Shoes
        </p>
        <p className="text-gray-400 text-sm md:max-w-md mt-4 max-w-lg leading-5 ">Ensuring premium comfort and style, our meticulously crafted footwear
          is designed to elevate your experience, providing you with unmatched
          quality, innovation, and a touch of elegance.</p>
          <p className="md:max-w-sm text-gray-400 mt-6 text-sm max-w-[260px]">Our dedication to detail and excellence ensures your satisfaction</p>
          <button className="bg-orange-600 max-w-[130px] mt-9 py-2.5 cursor-pointer text-white text-sm rounded-full flex items-center justify-center gap-3">Shop now<img src={arrowIcon} alt="" /></button>
      </div>
 
      <div className="">
        <img src={img} alt="" height={300} width={400}/>
      </div>
     </div>
    </div>
  );
};

export default SQualitySection;
