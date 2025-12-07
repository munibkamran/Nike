import React from 'react'
import { reviews } from '../../assets/data/ProductData'
import { TiStar } from "react-icons/ti";
const OurCustomer = () => {
  return (
    <div className='mx-auto mt-18'>
      <div className='py-8' style={{ backgroundColor: "var(--bg-color)" }}>
          <span className='text-4xl block text-center font-semibold leading-11'>What Our <h3 className='md:inline-block text-orange-600'>Customer's</h3> Say?</span>
          <p className='mt-2 md:max-w-md max-w-[250px] text-center text-gray-400 mx-auto text-sm'>Hear genuine stories from our satisfied customers about their
        exceptional experiences with us.</p>

        <div className='flex md:flex-row flex-col justify-around p-4 items-center gap-14'>
        {
            reviews.map((data, index) => (
                <div key={index} className='flex flex-col md:gap-2 gap-4 items-center '>
                     <img src={data.imgURL} alt="" className='rounded-full object-cover w-[120px] h-[120px]'/>
                     <p className='text-sm text-gray-400 md:max-w-xs text-center max-w-[250px]'>{data.feedback}</p>
                     <div className='flex items-center text-gray-400'><TiStar size={19} className='text-orange-600'/>{data.rating}</div>
                     <span className='font-semibold'>{data.customerName}</span>   
                </div>
            ))
        }

        </div>
      </div>
    </div>
  )
}

export default OurCustomer
