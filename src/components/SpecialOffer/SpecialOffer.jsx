import React from "react";
import bannerImg from "../../assets/images/offer.svg";
const SpecialOffer = () => {
  return (
    <div className="max-w-5xl mx-auto p-4 mt-11">
      <div className="flex md:flex-row flex-col-reverse justify-between p-2 md:gap-3 gap-8 items-center">
        <div className="flex-1">
          <img src={bannerImg} alt="" height={300} width={400}/>
        </div>
        <div className="flex-1 flex flex-col gap-4 justify-center">
          <h3 className="text-orange-600 text-4xl font-semibold">
            Special<span className="text-black"> Offer</span>
          </h3>
          <p className="text-gray-400 text-sm max-w-sm leading-5">
            Embark on a shopping journey that redefines your experience with
            unbeatable deals. From premier selections to incredible savings, we
            offer unparalleled value that sets us apart.
          </p>
          <p className="text-gray-400 text-sm max-w-sm leading-5">
            Navigate a realm of possibilities designed to fulfill your unique
            desires, surpassing the loftiest expectations. Your journey with us
            is nothing short of exceptional.
          </p>
          <div className="flex md:flex-row flex-col gap-3 mt-4">
            <button className="md:rounded-full rounded-lg px-5 bg-orange-600 text-white text-sm py-2">View details</button><button className="py-2 px-5 text-sm text-gray-400 md:rounded-full rounded-lg border border-gray-400">Learn more</button>
        </div>
        </div>
      </div>
    </div>
  );
};

export default SpecialOffer;
