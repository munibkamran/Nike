import React from 'react'
import { ourPopData } from '../assets/data/ProductData'
import { TiStar } from "react-icons/ti";

const OurPopular_prdoduct = () => {
  return (
    <div className='mx-auto max-w-5xl p-4 md:mt-22 mt-78 '>
      <span className='text-3xl font-semibold hidden'>Our <span className='text-orange-600'>Popular</span> Products</span>
      <span className='text-3xl font-semibold md:hidden'>Our <span className='text-orange-600'>Popular</span> <br /> Products</span>
    <p className='text-gray-500 text-sm mt-3 hidden md:block'>Experience top notch quality and style with our sought-after <br /> selections. Discover a word of Comfirt design and value. </p>
     <p className='text-gray-400 text-sm leading-6 text-center px-4 mt-5 block md:hidden'>Experience top notch quality and style with our sought-after selections. Discover a word of Comfirt design and value. </p>
    
  
    <div className='flex md:flex-row flex-col justify-between p-2 mt-9'>
       {
        ourPopData.map((item, indx) => (
            <div key={indx} className='rounded flex flex-col items-center gap-3 py-2'>
                  <img src={item.img} alt="" className='md:h-42 w-50 md:w-full object-cover'/>
                  <div className='flex flex-col gap-1'>
                    <div className='flex items-center'><TiStar size={19} className='text-orange-600'/> <span className='text-gray-500'>{item.rating}</span></div>
                     <span>{item.name}</span>
                     <span className='text-orange-600'>${item.price}</span>
                  </div>
            </div>
        ))
       }
    </div>
    </div>
  )
}

export default OurPopular_prdoduct
